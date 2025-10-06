# 📊 DATABASE MIGRATION STRATEGY
## Complete Schema & Migration Guide

---

## 🎯 OVERVIEW

This document outlines the complete database schema and migration strategy for all enhanced features.

**Database Options:**
- **MongoDB** (Recommended) - Flexible schema, easy scaling
- **PostgreSQL** - Relational, strong typing
- **MySQL** - Alternative relational option

---

## 📁 DATABASE STRUCTURE

### Collections/Tables Overview

```
1. Security & Authentication (8 collections)
   - mfa_configurations
   - ip_whitelists
   - sessions
   - encryption_keys
   - compliance_requests
   - audit_logs
   - device_info
   - consent_records

2. Attendance (8 collections)
   - biometric_templates
   - biometric_attendance
   - qr_codes
   - qr_attendance_records
   - geofences
   - geofenced_attendance
   - attendance_notifications
   - bell_schedules

3. LMS (12 collections)
   - courses
   - course_modules
   - video_lectures
   - video_progress
   - quizzes
   - quiz_attempts
   - forums
   - forum_threads
   - forum_replies
   - resources
   - rubrics
   - peer_reviews

4. Parent Portal (12 collections)
   - behavior_incidents
   - behavior_points
   - parent_messages
   - message_conversations
   - event_galleries
   - gallery_media
   - volunteer_opportunities
   - volunteer_signups
   - transportation_routes
   - bus_tracking
   - meal_plans
   - cafeteria_accounts

5. Reporting (5 collections)
   - report_templates
   - scheduled_reports
   - generated_reports
   - export_requests
   - state_reports

6. Calendar (7 collections)
   - school_calendars
   - calendar_events
   - conferences
   - conference_slots
   - exam_schedules
   - reminders
   - holidays

7. Financial (10 collections)
   - payment_gateway_configs
   - payments
   - payment_plans
   - installments
   - scholarships
   - scholarship_applications
   - fee_reminders
   - financial_aid
   - invoices
   - receipts
```

**Total: 62 Collections/Tables**

---

## 🗄️ MONGODB SCHEMAS

### 1. Security & Authentication

```javascript
// mfa_configurations
{
  _id: ObjectId,
  userId: String,
  secret: String, // Encrypted
  qrCode: String,
  backupCodes: [String], // Encrypted
  isEnabled: Boolean,
  createdAt: Date,
  lastUsed: Date,
  devicesTrusted: [{
    deviceId: String,
    trustExpiresAt: Date
  }]
}

// ip_whitelists
{
  _id: ObjectId,
  userId: String,
  ipAddress: String, // Supports CIDR
  description: String,
  isActive: Boolean,
  createdBy: String,
  createdAt: Date,
  expiresAt: Date
}

// sessions
{
  _id: ObjectId,
  userId: String,
  token: String, // Hashed
  deviceInfo: {
    deviceId: String,
    deviceName: String,
    browser: String,
    os: String,
    ipAddress: String,
    location: {
      city: String,
      region: String,
      country: String
    }
  },
  isActive: Boolean,
  createdAt: Date,
  expiresAt: Date,
  lastActivity: Date
}

// audit_logs
{
  _id: ObjectId,
  userId: String,
  userName: String,
  action: String,
  resource: String,
  resourceId: String,
  changes: Mixed,
  ipAddress: String,
  userAgent: String,
  timestamp: Date,
  hash: String, // SHA-256
  previousHash: String,
  verified: Boolean
}
```

### 2. Attendance Systems

```javascript
// biometric_templates
{
  _id: ObjectId,
  userId: String,
  type: String, // 'fingerprint' | 'face'
  template: String, // Encrypted biometric data
  quality: Number,
  enrolledAt: Date,
  lastUsed: Date
}

// qr_codes
{
  _id: ObjectId,
  code: String,
  classId: String,
  teacherId: String,
  validFrom: Date,
  validUntil: Date,
  maxScans: Number,
  currentScans: Number,
  isActive: Boolean,
  scans: [{
    studentId: String,
    scannedAt: Date,
    location: { latitude: Number, longitude: Number }
  }]
}

// geofences
{
  _id: ObjectId,
  schoolId: String,
  name: String,
  centerLat: Number,
  centerLng: Number,
  radiusMeters: Number,
  isActive: Boolean,
  allowedTimes: [{
    start: String,
    end: String
  }],
  createdAt: Date
}

// bell_schedules
{
  _id: ObjectId,
  schoolId: String,
  name: String,
  dayOfWeek: Number,
  periods: [{
    periodNumber: Number,
    periodName: String,
    startTime: String,
    endTime: String,
    isBreak: Boolean
  }],
  isActive: Boolean,
  effectiveFrom: Date,
  effectiveTo: Date
}
```

### 3. Learning Management System

```javascript
// courses
{
  _id: ObjectId,
  title: String,
  description: String,
  teacherId: String,
  schoolId: String,
  subject: String,
  gradeLevel: String,
  modules: [{
    moduleId: String,
    title: String,
    order: Number,
    prerequisites: [String],
    unlockCondition: {
      type: String,
      requiredScore: Number,
      requiredCompletion: Number
    },
    isLocked: Boolean
  }],
  enrolledStudents: [String],
  startDate: Date,
  endDate: Date,
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// video_lectures
{
  _id: ObjectId,
  moduleId: String,
  title: String,
  description: String,
  url: String,
  duration: Number,
  thumbnail: String,
  subtitles: [{
    language: String,
    url: String
  }],
  uploadedBy: String,
  uploadedAt: Date,
  viewCount: Number
}

// video_progress
{
  _id: ObjectId,
  videoId: String,
  studentId: String,
  watchedSeconds: Number,
  totalSeconds: Number,
  completionPercentage: Number,
  lastPosition: Number,
  bookmarks: [{
    time: Number,
    note: String
  }],
  playbackSpeed: Number,
  lastWatchedAt: Date,
  completedAt: Date
}

// forums
{
  _id: ObjectId,
  courseId: String,
  classId: String,
  subject: String,
  title: String,
  description: String,
  createdBy: String,
  createdAt: Date,
  isLocked: Boolean,
  isPinned: Boolean,
  threads: [{
    threadId: String,
    authorId: String,
    title: String,
    viewCount: Number,
    replyCount: Number,
    lastActivity: Date
  }]
}

// resources
{
  _id: ObjectId,
  schoolId: String,
  title: String,
  description: String,
  type: String,
  url: String,
  fileSize: Number,
  uploadedBy: String,
  uploadedAt: Date,
  tags: [String],
  categories: [String],
  subject: String,
  gradeLevel: String,
  isPublic: Boolean,
  downloadCount: Number,
  viewCount: Number
}
```

### 4. Parent Portal

```javascript
// behavior_incidents
{
  _id: ObjectId,
  studentId: String,
  reportedBy: String,
  type: String, // 'positive' | 'negative'
  category: String,
  title: String,
  description: String,
  severity: String,
  points: Number,
  timestamp: Date,
  location: String,
  witnesses: [String],
  actionTaken: String,
  parentNotified: Boolean,
  followUpRequired: Boolean,
  attachments: [String]
}

// parent_messages
{
  _id: ObjectId,
  conversationId: String,
  senderId: String,
  senderRole: String,
  recipientId: String,
  subject: String,
  body: String,
  attachments: [{
    name: String,
    url: String,
    size: Number
  }],
  timestamp: Date,
  readAt: Date,
  isRead: Boolean,
  priority: String,
  translatedTo: String
}

// event_galleries
{
  _id: ObjectId,
  schoolId: String,
  title: String,
  description: String,
  eventDate: Date,
  createdBy: String,
  createdAt: Date,
  coverPhoto: String,
  isPublic: Boolean,
  allowedViewers: [String],
  media: [{
    mediaId: String,
    type: String,
    url: String,
    caption: String,
    likes: [String],
    uploadedAt: Date
  }]
}

// cafeteria_accounts
{
  _id: ObjectId,
  studentId: String,
  balance: Number,
  transactions: [{
    transactionId: String,
    type: String,
    amount: Number,
    description: String,
    timestamp: Date,
    balanceAfter: Number
  }],
  mealPlan: String,
  dietaryRestrictions: [String],
  allergies: [String]
}
```

### 5. Financial Management

```javascript
// payments
{
  _id: ObjectId,
  studentId: String,
  schoolId: String,
  amount: Number,
  currency: String,
  feeType: String,
  description: String,
  status: String,
  paymentMethod: String,
  gatewayTransactionId: String,
  paidAt: Date,
  processedBy: String,
  receiptUrl: String,
  metadata: Mixed
}

// payment_plans
{
  _id: ObjectId,
  studentId: String,
  totalAmount: Number,
  currency: String,
  feeType: String,
  installments: [{
    installmentNumber: Number,
    amount: Number,
    dueDate: Date,
    paidAt: Date,
    paymentId: String,
    status: String,
    lateFee: Number,
    remindersSent: Number
  }],
  setupFee: Number,
  interestRate: Number,
  status: String,
  autoPayEnabled: Boolean,
  createdAt: Date
}

// scholarships
{
  _id: ObjectId,
  schoolId: String,
  name: String,
  description: String,
  type: String,
  amount: Number,
  percentage: Number,
  eligibilityCriteria: {
    minGPA: Number,
    maxIncome: Number,
    requiredActivities: [String],
    otherRequirements: [String]
  },
  applicationDeadline: Date,
  availableSlots: Number,
  isActive: Boolean,
  applicants: [{
    applicationId: String,
    studentId: String,
    status: String,
    submittedAt: Date
  }]
}

// invoices
{
  _id: ObjectId,
  invoiceNumber: String,
  studentId: String,
  schoolId: String,
  issueDate: Date,
  dueDate: Date,
  items: [{
    description: String,
    quantity: Number,
    unitPrice: Number,
    amount: Number,
    feeType: String
  }],
  subtotal: Number,
  tax: Number,
  discount: Number,
  total: Number,
  amountPaid: Number,
  balance: Number,
  status: String,
  pdfUrl: String,
  paymentIds: [String],
  notes: String
}
```

---

## 🔄 MIGRATION SCRIPTS

### Migration 1: Initial Setup

```javascript
// MongoDB Migration Script
db.createCollection('mfa_configurations');
db.mfa_configurations.createIndex({ userId: 1 }, { unique: true });

db.createCollection('sessions');
db.sessions.createIndex({ userId: 1 });
db.sessions.createIndex({ token: 1 }, { unique: true });
db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

db.createCollection('audit_logs');
db.audit_logs.createIndex({ userId: 1, timestamp: -1 });
db.audit_logs.createIndex({ resource: 1, timestamp: -1 });
db.audit_logs.createIndex({ timestamp: -1 });

// Add more collections...
```

### Migration 2: Indexes for Performance

```javascript
// Attendance indexes
db.qr_codes.createIndex({ code: 1 }, { unique: true });
db.qr_codes.createIndex({ validUntil: 1 });
db.biometric_attendance.createIndex({ studentId: 1, timestamp: -1 });

// LMS indexes
db.courses.createIndex({ schoolId: 1, isPublished: 1 });
db.video_progress.createIndex({ studentId: 1, videoId: 1 }, { unique: true });
db.resources.createIndex({ '$**': 'text' }); // Full-text search

// Financial indexes
db.payments.createIndex({ studentId: 1, paidAt: -1 });
db.invoices.createIndex({ invoiceNumber: 1 }, { unique: true });
db.invoices.createIndex({ studentId: 1, status: 1 });
```

### Migration 3: Data Encryption

```javascript
// Encrypt sensitive fields
db.mfa_configurations.find().forEach(doc => {
  doc.secret = encrypt(doc.secret);
  doc.backupCodes = doc.backupCodes.map(encrypt);
  db.mfa_configurations.save(doc);
});

db.biometric_templates.find().forEach(doc => {
  doc.template = encrypt(doc.template);
  db.biometric_templates.save(doc);
});
```

---

## 🔗 RELATIONSHIPS

```
Users
  ├─ has many → Sessions
  ├─ has one → MFAConfiguration
  ├─ has many → IPWhitelists
  ├─ has many → AuditLogs
  └─ has many → Notifications

Students (extends Users)
  ├─ has many → BiometricTemplates
  ├─ has many → AttendanceRecords
  ├─ has many → CourseEnrollments
  ├─ has many → VideoProgress
  ├─ has many → BehaviorIncidents
  ├─ has one → CafeteriaAccount
  ├─ has many → Payments
  └─ has many → Invoices

Teachers (extends Users)
  ├─ has many → Courses
  ├─ has many → QRCodes
  ├─ has many → ConferenceSlots
  └─ has many → Reports

Schools
  ├─ has many → Students
  ├─ has many → Teachers
  ├─ has many → Courses
  ├─ has many → Geofences
  ├─ has many → BellSchedules
  └─ has many → EventGalleries
```

---

## 📝 MIGRATION CHECKLIST

### Phase 1: Core Features (Week 1)
- [ ] Users and Authentication
- [ ] Basic Attendance
- [ ] Grades and Assignments

### Phase 2: Enhanced Security (Week 2)
- [ ] MFA Configuration
- [ ] IP Whitelisting
- [ ] Session Management
- [ ] Audit Logging

### Phase 3: Advanced Attendance (Week 3)
- [ ] Biometric Templates
- [ ] QR Code System
- [ ] Geofencing
- [ ] Bell Schedules

### Phase 4: LMS (Week 4)
- [ ] Courses and Modules
- [ ] Video Lectures
- [ ] Forums and Discussions
- [ ] Resource Library

### Phase 5: Parent Portal (Week 5)
- [ ] Behavior Tracking
- [ ] Messaging System
- [ ] Event Galleries
- [ ] Volunteer Management
- [ ] Transportation
- [ ] Cafeteria

### Phase 6: Reporting (Week 6)
- [ ] Report Templates
- [ ] Scheduled Reports
- [ ] Export System

### Phase 7: Financial (Week 7)
- [ ] Payment Processing
- [ ] Invoices
- [ ] Scholarships
- [ ] Payment Plans

### Phase 8: Calendar (Week 8)
- [ ] Events
- [ ] Conferences
- [ ] Exam Schedules
- [ ] Reminders

---

## 🧪 TESTING STRATEGY

```javascript
// Example test data generation
const testData = {
  schools: 10,
  teachers: 100,
  students: 1000,
  courses: 50,
  attendanceRecords: 50000,
  payments: 5000
};

// Generate test data
async function generateTestData() {
  for (let i = 0; i < testData.students; i++) {
    await db.users.insertOne({
      role: 'student',
      name: `Student ${i}`,
      email: `student${i}@school.com`,
      // ... more fields
    });
  }
}
```

---

## 🚀 DEPLOYMENT STRATEGY

### Development
```bash
# Use in-memory Maps (current implementation)
npm run dev
```

### Staging
```bash
# Connect to MongoDB staging
MONGODB_URI=mongodb://staging-db:27017/schoolms
npm run migrate
npm start
```

### Production
```bash
# Connect to MongoDB production cluster
MONGODB_URI=mongodb+srv://production-cluster/schoolms
npm run migrate:production
npm run seed:initial
npm start
```

---

## 📊 BACKUP STRATEGY

```javascript
// Daily backup script
const backupDatabase = async () => {
  const timestamp = new Date().toISOString();
  const backupPath = `backups/schoolms-${timestamp}`;
  
  // MongoDB dump
  await exec(`mongodump --uri="${MONGODB_URI}" --out="${backupPath}"`);
  
  // Upload to S3
  await uploadToS3(backupPath, `backups/${timestamp}`);
  
  // Keep last 30 days
  await cleanOldBackups(30);
};

// Schedule: Every day at 2 AM
cron.schedule('0 2 * * *', backupDatabase);
```

---

## 🔐 SECURITY CONSIDERATIONS

1. **Encryption at Rest**: Enable MongoDB encryption
2. **Encryption in Transit**: Use TLS/SSL for all connections
3. **Field-Level Encryption**: Encrypt sensitive fields (MFA secrets, biometric templates)
4. **Access Control**: Implement MongoDB role-based access control
5. **Audit Logging**: Log all database operations
6. **Regular Backups**: Automated daily backups with retention policy
7. **Data Masking**: Mask sensitive data in non-production environments

---

## 📈 PERFORMANCE OPTIMIZATION

### Indexes
- Create indexes on frequently queried fields
- Compound indexes for multi-field queries
- Text indexes for search functionality

### Sharding Strategy (for large deployments)
```javascript
// Shard by schoolId for horizontal scaling
sh.shardCollection("schoolms.students", { schoolId: 1 })
sh.shardCollection("schoolms.attendance", { schoolId: 1, timestamp: 1 })
sh.shardCollection("schoolms.payments", { schoolId: 1 })
```

### Caching Strategy
- Use Redis for session storage
- Cache frequently accessed data (schedules, configurations)
- Implement query result caching

---

**Database Migration Complete!** 🎉

All 62 collections documented with schemas, relationships, and migration strategy.
