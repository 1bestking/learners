# 🧪 COMPREHENSIVE TESTING STRATEGY
## Unit, Integration, E2E Testing Guide

---

## 📋 OVERVIEW

This document outlines the complete testing strategy for all enhanced features across the school management system.

### Testing Pyramid

```
           E2E Tests (5%)
        ─────────────────
      Integration Tests (15%)
    ───────────────────────────
  Unit Tests (80%)
─────────────────────────────────
```

### Test Coverage Goals
- **Unit Tests**: 80%+ code coverage
- **Integration Tests**: All API endpoints
- **E2E Tests**: Critical user workflows
- **Security Tests**: All authentication & authorization

---

## 🛠️ TESTING TOOLS

```json
{
  "dependencies": {
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/user-event": "^14.5.0",
    "jest": "^29.7.0",
    "supertest": "^6.3.3",
    "cypress": "^13.6.0",
    "playwright": "^1.40.0",
    "@faker-js/faker": "^8.3.1",
    "nock": "^13.4.0",
    "socket.io-client": "^4.5.4"
  }
}
```

---

## 📁 TEST STRUCTURE

```
tests/
├── unit/                    # Unit tests
│   ├── services/
│   │   ├── mfa.test.ts
│   │   ├── attendance.test.ts
│   │   ├── lms.test.ts
│   │   ├── payments.test.ts
│   │   └── ...
│   ├── components/
│   │   ├── MFASetup.test.tsx
│   │   ├── AttendanceDashboard.test.tsx
│   │   └── ...
│   └── utils/
│       ├── encryption.test.ts
│       └── validation.test.ts
│
├── integration/             # API integration tests
│   ├── auth.test.ts
│   ├── attendance.test.ts
│   ├── lms.test.ts
│   ├── payments.test.ts
│   └── ...
│
├── e2e/                     # End-to-end tests
│   ├── cypress/
│   │   ├── student-flow.cy.ts
│   │   ├── teacher-flow.cy.ts
│   │   ├── parent-flow.cy.ts
│   │   └── admin-flow.cy.ts
│   └── playwright/
│       └── critical-paths.spec.ts
│
├── fixtures/                # Test data
│   ├── users.json
│   ├── courses.json
│   └── ...
│
└── helpers/                 # Test utilities
    ├── setupTests.ts
    ├── mockData.ts
    └── testUtils.tsx
```

---

## 🔬 UNIT TESTS

### 1. Security Services Tests

```typescript
// tests/unit/services/mfa.test.ts
import { MFAService } from '@/backend/mfaService';

describe('MFAService', () => {
  let mfaService: MFAService;

  beforeEach(() => {
    mfaService = new MFAService();
  });

  describe('setup', () => {
    it('should generate QR code and backup codes', async () => {
      const userId = 'user123';
      const result = await mfaService.setup(userId);

      expect(result.secret).toBeDefined();
      expect(result.qrCode).toContain('data:image/png');
      expect(result.backupCodes).toHaveLength(10);
      expect(result.backupCodes[0]).toMatch(/^[A-Z0-9]{8}$/);
    });

    it('should throw error for existing MFA setup', async () => {
      const userId = 'user123';
      await mfaService.setup(userId);

      await expect(mfaService.setup(userId)).rejects.toThrow(
        'MFA already configured'
      );
    });
  });

  describe('verify', () => {
    it('should verify valid TOTP code', async () => {
      const userId = 'user123';
      const { secret } = await mfaService.setup(userId);
      const code = generateValidTOTP(secret);

      const result = await mfaService.verify(userId, code);
      expect(result.success).toBe(true);
    });

    it('should reject invalid TOTP code', async () => {
      const userId = 'user123';
      await mfaService.setup(userId);

      const result = await mfaService.verify(userId, '000000');
      expect(result.success).toBe(false);
    });

    it('should verify backup code once only', async () => {
      const userId = 'user123';
      const { backupCodes } = await mfaService.setup(userId);
      
      const firstAttempt = await mfaService.verify(userId, backupCodes[0]);
      expect(firstAttempt.success).toBe(true);

      const secondAttempt = await mfaService.verify(userId, backupCodes[0]);
      expect(secondAttempt.success).toBe(false);
    });
  });
});
```

### 2. Attendance Service Tests

```typescript
// tests/unit/services/attendance.test.ts
import { BiometricAttendanceService } from '@/backend/attendanceServices';

describe('BiometricAttendanceService', () => {
  let service: BiometricAttendanceService;

  beforeEach(() => {
    service = new BiometricAttendanceService();
  });

  describe('enrollBiometric', () => {
    it('should enroll fingerprint template', async () => {
      const userId = 'student123';
      const template = 'encrypted-biometric-data';

      const result = await service.enrollBiometric(userId, 'fingerprint', template);

      expect(result.userId).toBe(userId);
      expect(result.type).toBe('fingerprint');
      expect(result.quality).toBeGreaterThanOrEqual(0);
      expect(result.quality).toBeLessThanOrEqual(100);
    });

    it('should reject low-quality biometric', async () => {
      const lowQualityTemplate = 'bad-quality-data';

      await expect(
        service.enrollBiometric('user123', 'fingerprint', lowQualityTemplate)
      ).rejects.toThrow('Biometric quality too low');
    });
  });

  describe('verifyBiometric', () => {
    it('should verify matching biometric', async () => {
      const userId = 'student123';
      const template = 'biometric-data';
      
      await service.enrollBiometric(userId, 'fingerprint', template);
      
      const result = await service.verifyBiometric(userId, template);
      expect(result.match).toBe(true);
      expect(result.confidence).toBeGreaterThan(0.95);
    });
  });
});
```

### 3. Payment Service Tests

```typescript
// tests/unit/services/payments.test.ts
import { PaymentGatewayService } from '@/backend/financialServices';

describe('PaymentGatewayService', () => {
  let service: PaymentGatewayService;

  beforeEach(() => {
    service = new PaymentGatewayService();
  });

  describe('processPayment', () => {
    it('should process successful payment', async () => {
      const paymentData = {
        studentId: 'student123',
        amount: 1000,
        currency: 'USD',
        paymentMethod: 'card',
        cardNumber: '4242424242424242',
      };

      const result = await service.processPayment(paymentData);

      expect(result.status).toBe('succeeded');
      expect(result.transactionId).toBeDefined();
      expect(result.receiptUrl).toBeDefined();
    });

    it('should handle payment failure', async () => {
      const paymentData = {
        studentId: 'student123',
        amount: 1000,
        currency: 'USD',
        paymentMethod: 'card',
        cardNumber: '4000000000000002', // Declined card
      };

      const result = await service.processPayment(paymentData);

      expect(result.status).toBe('failed');
      expect(result.errorMessage).toBeDefined();
    });
  });

  describe('createPaymentPlan', () => {
    it('should create installment plan', async () => {
      const planData = {
        studentId: 'student123',
        totalAmount: 5000,
        numberOfInstallments: 5,
      };

      const result = await service.createPaymentPlan(planData);

      expect(result.installments).toHaveLength(5);
      expect(result.installments[0].amount).toBe(1000);
    });
  });
});
```

### 4. LMS Service Tests

```typescript
// tests/unit/services/lms.test.ts
import { VideoLectureService } from '@/backend/lmsServices';

describe('VideoLectureService', () => {
  let service: VideoLectureService;

  beforeEach(() => {
    service = new VideoLectureService();
  });

  describe('trackProgress', () => {
    it('should update video progress', async () => {
      const progressData = {
        videoId: 'video123',
        studentId: 'student123',
        watchedSeconds: 120,
      };

      const result = await service.trackProgress(progressData);

      expect(result.watchedSeconds).toBe(120);
      expect(result.completionPercentage).toBeGreaterThan(0);
    });

    it('should mark video as completed', async () => {
      const videoId = 'video123';
      const studentId = 'student123';
      
      const result = await service.trackProgress({
        videoId,
        studentId,
        watchedSeconds: 300, // Total video length
      });

      expect(result.completionPercentage).toBe(100);
      expect(result.completedAt).toBeDefined();
    });
  });
});
```

### 5. Component Tests

```typescript
// tests/unit/components/MFASetup.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { MFASetup } from '@/components/security/MFASetup';

describe('MFASetup Component', () => {
  it('should render QR code', async () => {
    render(<MFASetup userId="user123" />);

    const qrCode = await screen.findByAltText('MFA QR Code');
    expect(qrCode).toBeInTheDocument();
  });

  it('should display backup codes', async () => {
    render(<MFASetup userId="user123" />);

    const backupCodes = await screen.findAllByTestId('backup-code');
    expect(backupCodes).toHaveLength(10);
  });

  it('should verify MFA code', async () => {
    const onSuccess = jest.fn();
    render(<MFASetup userId="user123" onSuccess={onSuccess} />);

    const input = screen.getByPlaceholderText('Enter 6-digit code');
    fireEvent.change(input, { target: { value: '123456' } });

    const verifyButton = screen.getByText('Verify');
    fireEvent.click(verifyButton);

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalled();
    });
  });
});
```

---

## 🔗 INTEGRATION TESTS

### API Integration Tests

```typescript
// tests/integration/auth.test.ts
import request from 'supertest';
import { app } from '@/backend/server';

describe('Authentication API', () => {
  describe('POST /api/auth/login', () => {
    it('should login with valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'student@school.com',
          password: 'password123',
        });

      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toBeDefined();
    });

    it('should require MFA when enabled', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'admin@school.com',
          password: 'admin123',
        });

      expect(response.status).toBe(200);
      expect(response.body.requiresMFA).toBe(true);
      expect(response.body.tempToken).toBeDefined();
    });
  });

  describe('POST /api/auth/mfa/verify', () => {
    it('should verify MFA and return full token', async () => {
      // First login
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'admin@school.com',
          password: 'admin123',
        });

      const { tempToken } = loginResponse.body;

      // Then verify MFA
      const verifyResponse = await request(app)
        .post('/api/auth/mfa/verify')
        .send({
          tempToken,
          code: '123456',
        });

      expect(verifyResponse.status).toBe(200);
      expect(verifyResponse.body.token).toBeDefined();
    });
  });
});

// tests/integration/attendance.test.ts
describe('Attendance API', () => {
  let authToken: string;

  beforeAll(async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'teacher@school.com', password: 'teacher123' });
    
    authToken = response.body.token;
  });

  describe('POST /api/attendance/qr/generate', () => {
    it('should generate QR code for class', async () => {
      const response = await request(app)
        .post('/api/attendance/qr/generate')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          classId: 'class123',
          validDuration: 300,
        });

      expect(response.status).toBe(200);
      expect(response.body.qrCode).toBeDefined();
      expect(response.body.code).toBeDefined();
    });
  });

  describe('POST /api/attendance/qr/scan', () => {
    it('should mark attendance on QR scan', async () => {
      const response = await request(app)
        .post('/api/attendance/qr/scan')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          code: 'QR123456',
          studentId: 'student123',
        });

      expect(response.status).toBe(200);
      expect(response.body.attendance).toBeDefined();
      expect(response.body.attendance.status).toBe('present');
    });
  });
});
```

### WebSocket Integration Tests

```typescript
// tests/integration/websocket.test.ts
import io from 'socket.io-client';

describe('WebSocket Events', () => {
  let socket: any;
  let authToken: string;

  beforeAll(async () => {
    // Get auth token
    authToken = await getAuthToken();
  });

  beforeEach((done) => {
    socket = io('http://localhost:5000', {
      auth: { token: authToken },
    });
    socket.on('connect', done);
  });

  afterEach(() => {
    socket.close();
  });

  it('should receive attendance notification', (done) => {
    socket.on('attendance:checkin', (data: any) => {
      expect(data.studentId).toBeDefined();
      expect(data.timestamp).toBeDefined();
      done();
    });

    // Trigger attendance event
    triggerAttendanceCheckin('student123');
  });

  it('should receive payment notification', (done) => {
    socket.on('payment:success', (data: any) => {
      expect(data.paymentId).toBeDefined();
      expect(data.amount).toBeGreaterThan(0);
      done();
    });

    triggerPaymentSuccess('student123', 1000);
  });
});
```

---

## 🎭 END-TO-END TESTS

### Cypress Tests

```typescript
// tests/e2e/cypress/student-flow.cy.ts
describe('Student User Flow', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.login('student@school.com', 'password123');
  });

  it('should complete full attendance check-in flow', () => {
    cy.visit('/attendance/checkin');
    
    // Scan QR code
    cy.get('[data-testid="qr-scanner"]').should('be.visible');
    cy.scanQRCode('QR123456');
    
    // Verify success message
    cy.contains('Attendance marked successfully').should('be.visible');
    
    // Check attendance history
    cy.visit('/attendance/history');
    cy.get('[data-testid="attendance-record"]').first().should('contain', 'Present');
  });

  it('should watch video lecture and track progress', () => {
    cy.visit('/courses/course123/videos');
    
    // Click on video
    cy.get('[data-testid="video-lecture"]').first().click();
    
    // Play video
    cy.get('video').should('be.visible');
    cy.get('[data-testid="play-button"]').click();
    
    // Wait for progress update
    cy.wait(5000);
    
    // Verify progress saved
    cy.visit('/courses/course123');
    cy.get('[data-testid="video-progress"]').should('contain', '%');
  });

  it('should make payment successfully', () => {
    cy.visit('/payments');
    
    // Select fee to pay
    cy.get('[data-testid="fee-item"]').first().click();
    cy.get('[data-testid="pay-now-button"]').click();
    
    // Enter card details
    cy.get('[data-testid="card-number"]').type('4242424242424242');
    cy.get('[data-testid="card-expiry"]').type('1225');
    cy.get('[data-testid="card-cvc"]').type('123');
    
    // Submit payment
    cy.get('[data-testid="submit-payment"]').click();
    
    // Verify success
    cy.contains('Payment successful').should('be.visible');
    cy.get('[data-testid="receipt-link"]').should('be.visible');
  });
});

// tests/e2e/cypress/teacher-flow.cy.ts
describe('Teacher User Flow', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.login('teacher@school.com', 'teacher123');
  });

  it('should generate QR code for attendance', () => {
    cy.visit('/attendance/manage');
    
    // Select class
    cy.get('[data-testid="class-select"]').select('Math 101');
    
    // Generate QR code
    cy.get('[data-testid="generate-qr"]').click();
    
    // Verify QR code displayed
    cy.get('[data-testid="qr-code"]').should('be.visible');
    
    // Check expiry timer
    cy.get('[data-testid="qr-expiry"]').should('contain', 'min');
  });

  it('should create and publish quiz', () => {
    cy.visit('/courses/course123/quizzes/new');
    
    // Fill quiz details
    cy.get('[data-testid="quiz-title"]').type('Midterm Exam');
    cy.get('[data-testid="quiz-duration"]').type('60');
    
    // Add questions
    cy.get('[data-testid="add-question"]').click();
    cy.get('[data-testid="question-text"]').type('What is 2 + 2?');
    cy.get('[data-testid="option-1"]').type('4');
    cy.get('[data-testid="option-1-correct"]').check();
    
    // Publish quiz
    cy.get('[data-testid="publish-quiz"]').click();
    
    // Verify published
    cy.contains('Quiz published successfully').should('be.visible');
  });
});
```

### Playwright Tests

```typescript
// tests/e2e/playwright/critical-paths.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Critical User Paths', () => {
  test('Complete registration to first class flow', async ({ page }) => {
    // Register new student
    await page.goto('/register');
    await page.fill('[name="name"]', 'John Doe');
    await page.fill('[name="email"]', 'john@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    // Verify email (mock)
    await page.goto('/verify-email?token=mock-token');
    
    // Complete profile
    await page.goto('/profile/setup');
    await page.fill('[name="gradeLevel"]', '10');
    await page.click('button[type="submit"]');
    
    // Enroll in course
    await page.goto('/courses');
    await page.click('text=Mathematics');
    await page.click('button:has-text("Enroll")');
    
    // Verify enrollment
    await expect(page.locator('text=Enrolled')).toBeVisible();
  });

  test('Parent monitoring child activity', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'parent@example.com');
    await page.fill('[name="password"]', 'parent123');
    await page.click('button[type="submit"]');
    
    // View child dashboard
    await page.goto('/parent/children');
    await page.click('text=John Doe');
    
    // Check attendance
    await page.click('text=Attendance');
    await expect(page.locator('[data-testid="attendance-rate"]')).toContainText('%');
    
    // Check grades
    await page.click('text=Grades');
    await expect(page.locator('[data-testid="gpa"]')).toBeVisible();
    
    // Check behavior
    await page.click('text=Behavior');
    await expect(page.locator('[data-testid="behavior-points"]')).toBeVisible();
  });
});
```

---

## 🔒 SECURITY TESTS

```typescript
// tests/security/auth.test.ts
describe('Security Tests', () => {
  describe('SQL Injection Prevention', () => {
    it('should prevent SQL injection in login', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: "admin' OR '1'='1",
          password: 'anything',
        });

      expect(response.status).toBe(401);
    });
  });

  describe('XSS Prevention', () => {
    it('should sanitize user input', async () => {
      const xssScript = '<script>alert("XSS")</script>';
      
      const response = await request(app)
        .post('/api/profile/update')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          bio: xssScript,
        });

      expect(response.body.bio).not.toContain('<script>');
    });
  });

  describe('Rate Limiting', () => {
    it('should rate limit login attempts', async () => {
      const attempts = Array(10).fill(null);
      
      for (const _ of attempts) {
        await request(app)
          .post('/api/auth/login')
          .send({ email: 'test@test.com', password: 'wrong' });
      }

      const response = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@test.com', password: 'wrong' });

      expect(response.status).toBe(429);
    });
  });
});
```

---

## 📊 PERFORMANCE TESTS

```typescript
// tests/performance/load.test.ts
import { check } from 'k6';
import http from 'k6/http';

export let options = {
  stages: [
    { duration: '1m', target: 100 },  // Ramp up to 100 users
    { duration: '3m', target: 100 },  // Stay at 100 users
    { duration: '1m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% of requests < 500ms
    http_req_failed: ['rate<0.01'],    // < 1% errors
  },
};

export default function() {
  // Test login endpoint
  const loginRes = http.post('http://localhost:5000/api/auth/login', {
    email: 'test@example.com',
    password: 'password123',
  });
  
  check(loginRes, {
    'login status is 200': (r) => r.status === 200,
    'login response < 500ms': (r) => r.timings.duration < 500,
  });

  // Test attendance endpoint
  const token = loginRes.json('token');
  const attendanceRes = http.get(
    'http://localhost:5000/api/attendance/recent',
    { headers: { Authorization: `Bearer ${token}` } }
  );
  
  check(attendanceRes, {
    'attendance status is 200': (r) => r.status === 200,
  });
}
```

---

## 🚀 CONTINUOUS INTEGRATION

### GitHub Actions Workflow

```yaml
# .github/workflows/test.yml
name: Test Suite

on: [push, pull_request]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:unit
      - uses: codecov/codecov-action@v3

  integration-tests:
    runs-on: ubuntu-latest
    services:
      mongodb:
        image: mongo:6
        ports:
          - 27017:27017
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run test:integration

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npm run test:e2e
```

---

## 📈 TEST COVERAGE REPORT

```bash
# Generate coverage report
npm run test:coverage

# View HTML report
open coverage/index.html
```

**Expected Coverage:**
- **Statements**: 85%+
- **Branches**: 80%+
- **Functions**: 85%+
- **Lines**: 85%+

---

## ✅ TESTING CHECKLIST

### Pre-Deployment Checklist

- [ ] All unit tests passing (80%+ coverage)
- [ ] All integration tests passing
- [ ] E2E tests for critical paths passing
- [ ] Security tests passing (no vulnerabilities)
- [ ] Performance tests within thresholds
- [ ] Manual testing completed
- [ ] Accessibility tests passing (WCAG 2.1 AA)
- [ ] Browser compatibility verified
- [ ] Mobile responsiveness tested
- [ ] Database migrations tested
- [ ] Rollback procedures tested

---

**Testing Strategy Complete!** 🎉

All test types documented with examples and CI/CD integration.
