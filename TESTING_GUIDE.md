# Testing Guide

## Overview

This document provides comprehensive testing guidelines for all new features in the School Management System.

## Testing Framework

### Recommended Tools:
- **Unit Testing**: Jest
- **Component Testing**: React Testing Library
- **E2E Testing**: Playwright or Cypress
- **API Testing**: Supertest
- **Load Testing**: Artillery or K6

## Installation

```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev @playwright/test
npm install --save-dev supertest
```

## Test Structure

```
tests/
├── unit/
│   ├── components/
│   ├── services/
│   └── utils/
├── integration/
│   ├── api/
│   └── database/
├── e2e/
│   ├── security.spec.ts
│   ├── attendance.spec.ts
│   ├── lms.spec.ts
│   └── ...
└── fixtures/
    └── mockData.ts
```

## Unit Tests

### Component Testing Example:

```typescript
// SecurityDashboard.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SecurityDashboard from '../components/dashboard/SecurityDashboard';

describe('SecurityDashboard', () => {
  const mockUser = {
    id: 'user-1',
    name: 'Test User',
    role: 'admin'
  };

  const mockShowToast = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders security dashboard', () => {
    render(<SecurityDashboard user={mockUser} onShowToast={mockShowToast} />);
    expect(screen.getByText(/Security Dashboard/i)).toBeInTheDocument();
  });

  test('switches between tabs', () => {
    render(<SecurityDashboard user={mockUser} onShowToast={mockShowToast} />);
    
    const ipTab = screen.getByText(/IP Whitelist/i);
    fireEvent.click(ipTab);
    
    expect(screen.getByText(/IP Whitelist Management/i)).toBeInTheDocument();
  });

  test('handles MFA setup', async () => {
    render(<SecurityDashboard user={mockUser} onShowToast={mockShowToast} />);
    
    const enableButton = screen.getByText(/Enable MFA/i);
    fireEvent.click(enableButton);
    
    await waitFor(() => {
      expect(mockShowToast).toHaveBeenCalledWith(
        expect.stringContaining('MFA'),
        'success'
      );
    });
  });
});
```

## API Testing

### Example API Test:

```typescript
// security.api.test.ts
import request from 'supertest';
import app from '../server/index';

describe('Security API', () => {
  let authToken: string;

  beforeAll(async () => {
    // Login and get auth token
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password' });
    authToken = response.body.token;
  });

  describe('POST /api/security/mfa/setup', () => {
    test('should generate MFA setup data', async () => {
      const response = await request(app)
        .post('/api/security/mfa/setup')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ userId: 'user-1' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('qrCode');
      expect(response.body).toHaveProperty('backupCodes');
      expect(response.body.backupCodes).toHaveLength(8);
    });
  });

  describe('POST /api/security/ip-whitelist', () => {
    test('should add IP to whitelist', async () => {
      const response = await request(app)
        .post('/api/security/ip-whitelist')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          ipAddress: '192.168.1.100',
          description: 'Test IP',
          allowedRoles: ['admin']
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('id');
      expect(response.body.ipAddress).toBe('192.168.1.100');
    });

    test('should reject invalid IP address', async () => {
      const response = await request(app)
        .post('/api/security/ip-whitelist')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          ipAddress: 'invalid-ip',
          description: 'Test IP'
        });

      expect(response.status).toBe(400);
    });
  });
});
```

## E2E Testing

### Example E2E Test with Playwright:

```typescript
// attendance.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Attendance Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto('http://localhost:3000');
    await page.fill('[name="email"]', 'teacher@example.com');
    await page.fill('[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    // Navigate to attendance
    await page.click('text=Attendance');
  });

  test('should generate QR code for attendance', async ({ page }) => {
    await page.click('text=QR Code');
    await page.click('button:has-text("Generate QR Code")');
    
    // Fill form
    await page.fill('[name="classId"]', 'class-123');
    await page.fill('[name="validityMinutes"]', '60');
    await page.click('button:has-text("Generate")');
    
    // Verify QR code is displayed
    await expect(page.locator('.qr-display img')).toBeVisible();
    await expect(page.locator('text=QR Code Generated!')).toBeVisible();
  });

  test('should create geofence', async ({ page }) => {
    await page.click('text=Geofencing');
    await page.click('button:has-text("Create Geofence")');
    
    // Fill form
    await page.fill('[name="name"]', 'Main Campus');
    await page.fill('[name="latitude"]', '40.7128');
    await page.fill('[name="longitude"]', '-74.0060');
    await page.fill('[name="radius"]', '500');
    await page.click('button:has-text("Create")');
    
    // Verify geofence is created
    await expect(page.locator('text=Main Campus')).toBeVisible();
  });
});
```

## Integration Testing

### Database Integration Test:

```typescript
// database.test.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.TEST_DATABASE_URL
});

describe('Database Integration', () => {
  beforeAll(async () => {
    // Run migrations
    await pool.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
    // Create test tables
  });

  afterAll(async () => {
    // Clean up
    await pool.end();
  });

  test('should insert and retrieve user session', async () => {
    const sessionData = {
      userId: 'user-1',
      deviceId: 'device-123',
      ipAddress: '192.168.1.100',
      status: 'active'
    };

    // Insert
    const insertResult = await pool.query(
      `INSERT INTO user_sessions (user_id, device_id, ip_address, status)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [sessionData.userId, sessionData.deviceId, sessionData.ipAddress, sessionData.status]
    );

    const sessionId = insertResult.rows[0].id;
    expect(sessionId).toBeTruthy();

    // Retrieve
    const selectResult = await pool.query(
      'SELECT * FROM user_sessions WHERE id = $1',
      [sessionId]
    );

    expect(selectResult.rows[0].user_id).toBe(sessionData.userId);
  });
});
```

## Socket.IO Testing

### Real-time Event Testing:

```typescript
// socket.test.ts
import { io, Socket } from 'socket.io-client';

describe('Socket.IO Events', () => {
  let clientSocket: Socket;

  beforeAll((done) => {
    clientSocket = io('http://localhost:3001');
    clientSocket.on('connect', done);
  });

  afterAll(() => {
    clientSocket.close();
  });

  test('should receive security alert', (done) => {
    clientSocket.emit('join:role', 'admin');
    
    clientSocket.on('security:alert:new', (data) => {
      expect(data).toHaveProperty('alertType');
      expect(data).toHaveProperty('severity');
      done();
    });

    clientSocket.emit('security:alert', {
      alertType: 'suspicious_login',
      severity: 'high',
      message: 'Test alert'
    });
  });

  test('should receive attendance notification', (done) => {
    const studentId = 'student-123';
    clientSocket.emit('join:role', 'parent');
    
    clientSocket.on('attendance:notification:received', (data) => {
      expect(data.studentId).toBe(studentId);
      expect(data.type).toBe('absence');
      done();
    });

    clientSocket.emit('attendance:notification:send', {
      studentId,
      type: 'absence'
    });
  });
});
```

## Performance Testing

### Load Test Example (Artillery):

```yaml
# load-test.yml
config:
  target: 'http://localhost:3001'
  phases:
    - duration: 60
      arrivalRate: 10
      name: Warm up
    - duration: 120
      arrivalRate: 50
      name: Sustained load
scenarios:
  - name: Login and access attendance
    flow:
      - post:
          url: '/api/auth/login'
          json:
            email: 'test@example.com'
            password: 'password'
          capture:
            json: '$.token'
            as: token
      - get:
          url: '/api/attendance/biometric'
          headers:
            Authorization: 'Bearer {{ token }}'
```

Run with:
```bash
artillery run load-test.yml
```

## Test Coverage

### Generate Coverage Report:

```bash
# Run tests with coverage
npm test -- --coverage

# Coverage thresholds in package.json
{
  "jest": {
    "coverageThreshold": {
      "global": {
        "branches": 80,
        "functions": 80,
        "lines": 80,
        "statements": 80
      }
    }
  }
}
```

## Mock Data

### Create test fixtures:

```typescript
// fixtures/mockData.ts
export const mockUsers = {
  admin: {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin'
  },
  teacher: {
    id: 'teacher-1',
    name: 'Teacher User',
    email: 'teacher@example.com',
    role: 'teacher'
  },
  student: {
    id: 'student-1',
    name: 'Student User',
    email: 'student@example.com',
    role: 'student'
  }
};

export const mockAttendanceRecords = [
  {
    id: '1',
    studentId: 'student-1',
    timestamp: new Date(),
    status: 'present',
    biometricType: 'fingerprint',
    matchConfidence: 98.5
  }
];

export const mockCourses = [
  {
    id: 'course-1',
    title: 'Mathematics 101',
    teacherId: 'teacher-1',
    enrolledStudents: ['student-1'],
    isPublished: true
  }
];
```

## Continuous Integration

### GitHub Actions Example:

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
      
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run unit tests
        run: npm test
      
      - name: Run E2E tests
        run: npm run test:e2e
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

## Test Checklist

### Before Each Release:

- [ ] All unit tests pass
- [ ] All integration tests pass
- [ ] All E2E tests pass
- [ ] Code coverage > 80%
- [ ] Performance benchmarks met
- [ ] Security scan passed
- [ ] Accessibility tests passed
- [ ] Cross-browser testing completed
- [ ] Mobile responsiveness verified
- [ ] Load testing completed
- [ ] Documentation updated

## Common Test Scenarios

### Security:
- [ ] MFA setup and verification
- [ ] IP whitelist enforcement
- [ ] Session expiration
- [ ] Unauthorized access attempts
- [ ] Password strength validation
- [ ] Data encryption verification

### Attendance:
- [ ] Biometric enrollment
- [ ] QR code generation and scanning
- [ ] Geofence boundary checking
- [ ] Notification delivery
- [ ] Attendance report accuracy

### LMS:
- [ ] Course creation and publishing
- [ ] Video progress tracking
- [ ] Quiz auto-grading
- [ ] Forum thread creation
- [ ] Resource upload and download

### Financial:
- [ ] Payment processing
- [ ] Invoice generation
- [ ] Refund handling
- [ ] Scholarship application
- [ ] Payment plan creation

## Debugging Tests

### Enable verbose output:

```bash
# Jest
npm test -- --verbose

# Playwright
npx playwright test --debug
```

### View test results:

```bash
# Generate HTML report
npm test -- --coverage --coverageReporters=html

# Open report
open coverage/index.html
```

## Best Practices

1. **Write tests first** (TDD approach)
2. **Keep tests isolated** (no dependencies between tests)
3. **Use meaningful test names** (describe what is being tested)
4. **Mock external dependencies** (APIs, databases, third-party services)
5. **Test edge cases** (not just happy paths)
6. **Clean up after tests** (remove test data)
7. **Run tests in CI/CD pipeline**
8. **Maintain test documentation**
9. **Review test coverage regularly**
10. **Update tests when features change**

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)

---

For questions or issues with testing, contact the QA team or open an issue on GitHub.
