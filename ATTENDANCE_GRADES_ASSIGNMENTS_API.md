# Attendance, Grades & Assignment Submission System API Documentation

This document describes the complete workflow for **Attendance**, **Grades**, and **Assignment Submission** between **Teacher → Admin/Super Admin → Student/Parent**.

## Table of Contents
1. [System Overview](#system-overview)
2. [Database Models](#database-models)
3. [Workflow](#workflow)
4. [API Endpoints](#api-endpoints)
5. [Usage Examples](#usage-examples)

---

## System Overview

### Key Principles

1. **Teacher Submits Per Class**
   - Teachers submit attendance, grades, and assignments **per class**
   - Each submission includes all students in that class
   - Teachers can only access classes they are assigned to

2. **Admin Reviews Per Class, Publishes Per Student**
   - Admin/Super Admin receives submissions **organized by class**
   - Can view student lists with ability to click individual students
   - Edits and publishes happen **per student** (or bulk for entire class)

3. **Students/Parents See Only Their Data**
   - Students see only their own grades, attendance, and assignments
   - Parents see data for their linked children
   - Data is only visible after Admin publishes it

---

## Database Models

### Class
```typescript
{
  id: UUID
  schoolId: UUID
  name: string              // e.g., "Grade 10A", "Form 3B"
  gradeLevel: string        // e.g., "Grade 10", "Form 3"
  academicYear: string      // e.g., "2024-2025"
  teacherId: UUID | null    // Class teacher
  isActive: boolean
}
```

### ClassEnrollment
```typescript
{
  id: UUID
  classId: UUID
  studentId: UUID
  enrolledAt: Date
  isActive: boolean
}
```

### Grade
```typescript
{
  id: UUID
  studentId: UUID
  teacherId: UUID
  schoolId: UUID
  classId: UUID             // NEW: Links to class
  subject: string
  academicYear: string
  term: string
  assignmentScore: number | null
  midtermScore: number | null
  finalScore: number | null
  overallScore: number
  letterGrade: string
  gpa: number
  isPublished: boolean      // NEW: Publishing control
  publishedAt: Date | null  // NEW: Publishing timestamp
  publishedBy: UUID | null  // NEW: Who published it
}
```

### Attendance
```typescript
{
  id: UUID
  studentId: UUID
  teacherId: UUID
  schoolId: UUID
  classId: UUID             // NEW: Links to class
  subject: string
  date: Date
  status: 'present' | 'absent' | 'tardy'
  notes: string | null
  isPublished: boolean      // NEW: Publishing control
  publishedAt: Date | null  // NEW: Publishing timestamp
  publishedBy: UUID | null  // NEW: Who published it
}
```

### Assignment
```typescript
{
  id: UUID
  teacherId: UUID
  schoolId: UUID
  classId: UUID             // NEW: Links to class
  subject: string
  title: string
  description: string
  dueDate: Date
  maxScore: number
  isPublished: boolean      // NEW: Publishing control
  publishedAt: Date | null  // NEW: Publishing timestamp
  publishedBy: UUID | null  // NEW: Who published it
}
```

---

## Workflow

### 1. Teacher Workflow

#### Step 1: Get Assigned Classes
```
GET /api/classes/teacher/my-classes
```
Returns all classes the teacher is assigned to, including student lists.

#### Step 2: Submit Grades/Attendance/Assignments
Teacher submits data **per class** in bulk:
- For **Grades**: Submit all students' scores at once for a class/subject/term
- For **Attendance**: Submit all students' attendance for a class/subject/date
- For **Assignments**: Create assignment for entire class

#### Step 3: View Submissions
Teacher can view their submitted data grouped by class.

---

### 2. Admin/Super Admin Workflow

#### Step 1: View All Submissions
```
GET /api/grades/admin/submissions
GET /api/attendance/admin/submissions
```
Returns submissions **organized by class**, showing student lists.

#### Step 2: Review and Edit (Optional)
Admin can click on individual students to:
- View detailed records
- Edit scores/status if needed
- Add notes

```
PUT /api/grades/admin/:gradeId
PUT /api/attendance/admin/:attendanceId
```

#### Step 3: Publish Data
Admin can publish:
- **Per Student**: Publish individual student records
- **Per Class**: Bulk publish for entire class

```
POST /api/grades/admin/:gradeId/publish (single student)
POST /api/grades/admin/publish-class (entire class)
```

**When published:**
- `isPublished` flag set to `true`
- `publishedAt` timestamp recorded
- `publishedBy` set to admin's user ID
- Notifications sent to student and their parent(s)

---

### 3. Student Workflow

Students can only view **published** data:
```
GET /api/grades/student/my-grades
GET /api/attendance/student/my-attendance
```

Returns only records where `isPublished = true` for that student.

---

### 4. Parent Workflow

Parents can view **published** data for their linked children:
```
GET /api/grades/parent/children-grades
GET /api/attendance/parent/children-attendance
```

Returns data grouped by child, only where `isPublished = true`.

---

## API Endpoints

### Class Management

#### Create Class
```http
POST /api/classes
Authorization: Bearer <token>
Role: Super Admin, School Admin

Request Body:
{
  "name": "Grade 10A",
  "gradeLevel": "Grade 10",
  "academicYear": "2024-2025",
  "teacherId": "uuid",
  "schoolId": "uuid" // Super Admin only
}

Response: 201 Created
{
  "id": "uuid",
  "schoolId": "uuid",
  "name": "Grade 10A",
  ...
}
```

#### Get Classes for School
```http
GET /api/classes/school/:schoolId
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "Grade 10A",
    "gradeLevel": "Grade 10",
    "classTeacher": {
      "id": "uuid",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
]
```

#### Get Teacher's Classes
```http
GET /api/classes/teacher/my-classes
Authorization: Bearer <token>
Role: Teacher

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "Grade 10A",
    "enrollments": [
      {
        "student": {
          "id": "uuid",
          "firstName": "Jane",
          "lastName": "Smith"
        }
      }
    ]
  }
]
```

#### Enroll Student in Class
```http
POST /api/classes/:classId/enroll
Authorization: Bearer <token>
Role: Super Admin, School Admin, Registration Operator

Request Body:
{
  "studentId": "uuid"
}

Response: 201 Created
```

#### Bulk Enroll Students
```http
POST /api/classes/:classId/enroll-bulk
Authorization: Bearer <token>

Request Body:
{
  "studentIds": ["uuid1", "uuid2", "uuid3"]
}

Response: 200 OK
{
  "success": true,
  "enrolled": 3,
  "errors": 0
}
```

---

### Grade Management

#### Teacher: Submit Grades for Class
```http
POST /api/grades/submit-class
Authorization: Bearer <token>
Role: Teacher

Request Body:
{
  "classId": "uuid",
  "subject": "Mathematics",
  "term": "Q1",
  "academicYear": "2024-2025",
  "grades": [
    {
      "studentId": "uuid1",
      "assignmentScore": 85,
      "midtermScore": 90,
      "finalScore": 88
    },
    {
      "studentId": "uuid2",
      "assignmentScore": 92,
      "midtermScore": 87,
      "finalScore": 89
    }
  ]
}

Response: 200 OK
{
  "success": true,
  "submitted": 2,
  "errors": 0,
  "grades": [...]
}
```

#### Teacher: Get Grades for Class
```http
GET /api/grades/teacher/class/:classId?subject=Mathematics&term=Q1
Authorization: Bearer <token>
Role: Teacher

Response: 200 OK
[
  {
    "id": "uuid",
    "studentId": "uuid",
    "student": {
      "firstName": "Jane",
      "lastName": "Smith"
    },
    "assignmentScore": 85,
    "midtermScore": 90,
    "overallScore": 87.5,
    "letterGrade": "B",
    "isPublished": false
  }
]
```

#### Teacher: Get All Submissions
```http
GET /api/grades/teacher/submissions?academicYear=2024-2025&term=Q1
Authorization: Bearer <token>
Role: Teacher

Response: 200 OK
[
  {
    "classId": "uuid",
    "className": "Grade 10A",
    "gradeLevel": "Grade 10",
    "grades": [...]
  }
]
```

#### Admin: Get All Submissions for Review
```http
GET /api/grades/admin/submissions?isPublished=false
Authorization: Bearer <token>
Role: Super Admin, School Admin

Response: 200 OK
[
  {
    "classId": "uuid",
    "className": "Grade 10A",
    "subject": "Mathematics",
    "term": "Q1",
    "teacherName": "John Doe",
    "grades": [
      {
        "id": "uuid",
        "student": {
          "firstName": "Jane",
          "lastName": "Smith",
          "email": "jane@example.com"
        },
        "overallScore": 87.5,
        "letterGrade": "B",
        "isPublished": false
      }
    ]
  }
]
```

#### Admin: Edit Single Grade
```http
PUT /api/grades/admin/:gradeId
Authorization: Bearer <token>
Role: Super Admin, School Admin

Request Body:
{
  "assignmentScore": 90,
  "midtermScore": 92,
  "finalScore": 88
}

Response: 200 OK
{
  "id": "uuid",
  "overallScore": 90,
  "letterGrade": "A",
  ...
}
```

#### Admin: Publish Single Grade
```http
POST /api/grades/admin/:gradeId/publish
Authorization: Bearer <token>
Role: Super Admin, School Admin

Response: 200 OK
{
  "message": "Grade published successfully",
  "grade": {
    "id": "uuid",
    "isPublished": true,
    "publishedAt": "2025-10-02T10:00:00Z",
    "publishedBy": "admin-uuid"
  }
}
```

#### Admin: Bulk Publish Grades for Class
```http
POST /api/grades/admin/publish-class
Authorization: Bearer <token>
Role: Super Admin, School Admin

Request Body:
{
  "classId": "uuid",
  "subject": "Mathematics",
  "term": "Q1",
  "academicYear": "2024-2025"
}

Response: 200 OK
{
  "success": true,
  "published": 25,
  "errors": 0
}
```

#### Student: Get Own Grades
```http
GET /api/grades/student/my-grades?academicYear=2024-2025
Authorization: Bearer <token>
Role: Student

Response: 200 OK
[
  {
    "id": "uuid",
    "subject": "Mathematics",
    "term": "Q1",
    "overallScore": 87.5,
    "letterGrade": "B",
    "gpa": 3.0,
    "teacher": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "publishedAt": "2025-10-02T10:00:00Z"
  }
]
```

#### Parent: Get Children's Grades
```http
GET /api/grades/parent/children-grades
Authorization: Bearer <token>
Role: Parent

Response: 200 OK
[
  {
    "studentId": "uuid",
    "studentName": "Jane Smith",
    "grades": [
      {
        "subject": "Mathematics",
        "term": "Q1",
        "overallScore": 87.5,
        "letterGrade": "B"
      }
    ]
  }
]
```

---

### Attendance Management

#### Teacher: Submit Attendance for Class
```http
POST /api/attendance/submit-class
Authorization: Bearer <token>
Role: Teacher

Request Body:
{
  "classId": "uuid",
  "subject": "Mathematics",
  "date": "2025-10-02",
  "attendanceRecords": [
    {
      "studentId": "uuid1",
      "status": "present",
      "notes": ""
    },
    {
      "studentId": "uuid2",
      "status": "absent",
      "notes": "Sick"
    },
    {
      "studentId": "uuid3",
      "status": "tardy",
      "notes": "Late by 10 minutes"
    }
  ]
}

Response: 200 OK
{
  "success": true,
  "submitted": 3,
  "errors": 0
}
```

#### Teacher: Get Attendance for Class
```http
GET /api/attendance/teacher/class/:classId?subject=Mathematics&startDate=2025-10-01&endDate=2025-10-31
Authorization: Bearer <token>
Role: Teacher

Response: 200 OK
[
  {
    "id": "uuid",
    "date": "2025-10-02",
    "status": "present",
    "student": {
      "firstName": "Jane",
      "lastName": "Smith"
    }
  }
]
```

#### Admin: Get All Attendance Submissions
```http
GET /api/attendance/admin/submissions?isPublished=false&startDate=2025-10-01
Authorization: Bearer <token>
Role: Super Admin, School Admin

Response: 200 OK
[
  {
    "classId": "uuid",
    "className": "Grade 10A",
    "date": "2025-10-02",
    "subject": "Mathematics",
    "teacherName": "John Doe",
    "records": [...]
  }
]
```

#### Admin: Edit Attendance Record
```http
PUT /api/attendance/admin/:attendanceId
Authorization: Bearer <token>
Role: Super Admin, School Admin

Request Body:
{
  "status": "present",
  "notes": "Arrived late but marked present"
}

Response: 200 OK
```

#### Admin: Publish Single Attendance
```http
POST /api/attendance/admin/:attendanceId/publish
Authorization: Bearer <token>
Role: Super Admin, School Admin

Response: 200 OK
{
  "message": "Attendance published successfully"
}
```

#### Admin: Bulk Publish Attendance for Class
```http
POST /api/attendance/admin/publish-class
Authorization: Bearer <token>
Role: Super Admin, School Admin

Request Body:
{
  "classId": "uuid",
  "subject": "Mathematics",
  "date": "2025-10-02"
}

Response: 200 OK
{
  "success": true,
  "published": 25,
  "errors": 0
}
```

#### Student: Get Own Attendance
```http
GET /api/attendance/student/my-attendance?startDate=2025-10-01&endDate=2025-10-31
Authorization: Bearer <token>
Role: Student

Response: 200 OK
{
  "records": [...],
  "stats": {
    "total": 20,
    "present": 18,
    "absent": 1,
    "tardy": 1,
    "attendanceRate": "95.00%"
  }
}
```

#### Parent: Get Children's Attendance
```http
GET /api/attendance/parent/children-attendance
Authorization: Bearer <token>
Role: Parent

Response: 200 OK
[
  {
    "studentId": "uuid",
    "studentName": "Jane Smith",
    "records": [...],
    "stats": {
      "total": 20,
      "present": 18,
      "absent": 1,
      "tardy": 1,
      "attendanceRate": "95.00%"
    }
  }
]
```

---

## Usage Examples

### Example 1: Teacher Submits Grades for a Class

```javascript
// 1. Get teacher's classes
const classes = await fetch('/api/classes/teacher/my-classes', {
  headers: { 'Authorization': `Bearer ${token}` }
});

// 2. Select a class and prepare grades
const classId = classes[0].id;
const students = classes[0].enrollments;

const grades = students.map(enrollment => ({
  studentId: enrollment.student.id,
  assignmentScore: 85,
  midtermScore: 90,
  finalScore: 88
}));

// 3. Submit grades for the class
const result = await fetch('/api/grades/submit-class', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    classId,
    subject: 'Mathematics',
    term: 'Q1',
    academicYear: '2024-2025',
    grades
  })
});

console.log(await result.json());
// { success: true, submitted: 25, errors: 0 }
```

### Example 2: Admin Reviews and Publishes Grades

```javascript
// 1. Get unpublished submissions
const submissions = await fetch('/api/grades/admin/submissions?isPublished=false', {
  headers: { 'Authorization': `Bearer ${adminToken}` }
});

// 2. Review and edit if needed
const firstSubmission = submissions[0];
const gradeToEdit = firstSubmission.grades[0];

await fetch(`/api/grades/admin/${gradeToEdit.id}`, {
  method: 'PUT',
  headers: {
    'Authorization': `Bearer ${adminToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    assignmentScore: 92 // Update score
  })
});

// 3. Bulk publish entire class
await fetch('/api/grades/admin/publish-class', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${adminToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    classId: firstSubmission.classId,
    subject: firstSubmission.subject,
    term: firstSubmission.term,
    academicYear: firstSubmission.academicYear
  })
});

// Now all students and parents receive notifications
// and can view their grades
```

### Example 3: Student Views Published Grades

```javascript
// Student logs in and views grades
const myGrades = await fetch('/api/grades/student/my-grades', {
  headers: { 'Authorization': `Bearer ${studentToken}` }
});

console.log(await myGrades.json());
// [
//   {
//     subject: "Mathematics",
//     term: "Q1",
//     overallScore: 87.5,
//     letterGrade: "B",
//     gpa: 3.0,
//     publishedAt: "2025-10-02T10:00:00Z"
//   }
// ]
```

### Example 4: Parent Views Children's Data

```javascript
// Parent logs in and views all children's grades
const childrenGrades = await fetch('/api/grades/parent/children-grades', {
  headers: { 'Authorization': `Bearer ${parentToken}` }
});

// Parent can also filter by specific child
const specificChild = await fetch('/api/grades/parent/children-grades?studentId=uuid', {
  headers: { 'Authorization': `Bearer ${parentToken}` }
});
```

---

## Security & Access Control

### Role-Based Permissions

| Action | Super Admin | School Admin | Teacher | Student | Parent |
|--------|-------------|--------------|---------|---------|--------|
| Create Class | ✓ | ✓ (own school) | ✗ | ✗ | ✗ |
| Enroll Students | ✓ | ✓ (own school) | ✗ | ✗ | ✗ |
| Submit Grades/Attendance | ✗ | ✗ | ✓ (assigned classes) | ✗ | ✗ |
| Review Submissions | ✓ | ✓ (own school) | ✗ | ✗ | ✗ |
| Edit Grades/Attendance | ✓ | ✓ (own school) | ✗ | ✗ | ✗ |
| Publish Data | ✓ | ✓ (own school) | ✗ | ✗ | ✗ |
| View Published Grades | ✓ | ✓ (own school) | ✓ (submitted) | ✓ (own) | ✓ (children) |

### Data Visibility Rules

1. **Teachers** can only:
   - See classes they are assigned to
   - Submit data for those classes
   - View their own submissions

2. **School Admin** can only:
   - Manage classes in their school
   - Review submissions from their school
   - Publish data for their school's students

3. **Students** can only:
   - See their own **published** data
   - Cannot see unpublished submissions

4. **Parents** can only:
   - See **published** data for their linked children
   - Cannot access other students' data

---

## Notifications

When data is published, automatic notifications are sent:

### Grade Published
- **Student**: "Your Mathematics grade for Q1 has been published"
- **Parent**: "Jane Smith's Mathematics grade for Q1 has been published"

### Attendance Published
- **Student**: "Your attendance for Mathematics on 2025-10-02 has been published"
- **Parent**: "Jane Smith's attendance for Mathematics on 2025-10-02 has been published"

---

## Error Handling

All endpoints return standard error responses:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200 OK`: Success
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

---

## Best Practices

1. **Always submit per class**: Don't submit individual students one by one
2. **Bulk operations**: Use bulk publish endpoints when approving entire classes
3. **Filter data**: Use query parameters to filter by date, term, subject, etc.
4. **Check isPublished**: Remember that students/parents can only see published data
5. **Audit logs**: All actions are automatically logged for audit trails
6. **Notifications**: Publishing triggers automatic notifications to students/parents

---

## Support & Questions

For implementation questions or issues, refer to:
- `backend/src/models/index.ts` - Database models
- `backend/src/routes/` - API route implementations
- `IMPLEMENTATION_GUIDE.md` - Overall system documentation
