# 🚀 Quick Start: Testing the Attendance, Grades & Assignment System

This guide will help you quickly test the complete workflow from teacher submission to student/parent viewing.

---

## Prerequisites

1. **Backend running:** `cd backend && npm run dev`
2. **Database connected:** PostgreSQL running with connection configured in `.env`
3. **Test data:** You'll need users with different roles (see below)

---

## 📋 Test Data Setup

### 1. Create Test Users

You'll need:
- ✅ 1 Super Admin or School Admin
- ✅ 1 Teacher
- ✅ 2-3 Students
- ✅ 1 Parent (linked to one student)

### 2. Create a Test Class

```http
POST http://localhost:5000/api/classes
Authorization: Bearer <ADMIN_TOKEN>
Content-Type: application/json

{
  "name": "Grade 10A",
  "gradeLevel": "Grade 10",
  "academicYear": "2024-2025",
  "teacherId": "<TEACHER_ID>",
  "schoolId": "<SCHOOL_ID>"
}
```

**Response:** Note the `classId`

### 3. Enroll Students in Class

```http
POST http://localhost:5000/api/classes/<CLASS_ID>/enroll-bulk
Authorization: Bearer <ADMIN_TOKEN>
Content-Type: application/json

{
  "studentIds": ["<STUDENT1_ID>", "<STUDENT2_ID>", "<STUDENT3_ID>"]
}
```

---

## 🧪 Testing Workflow

### **STEP 1: Teacher Submits Grades** 📝

```http
POST http://localhost:5000/api/grades/submit-class
Authorization: Bearer <TEACHER_TOKEN>
Content-Type: application/json

{
  "classId": "<CLASS_ID>",
  "subject": "Mathematics",
  "term": "Q1",
  "academicYear": "2024-2025",
  "grades": [
    {
      "studentId": "<STUDENT1_ID>",
      "assignmentScore": 85,
      "midtermScore": 90,
      "finalScore": 88
    },
    {
      "studentId": "<STUDENT2_ID>",
      "assignmentScore": 92,
      "midtermScore": 87,
      "finalScore": 89
    },
    {
      "studentId": "<STUDENT3_ID>",
      "assignmentScore": 78,
      "midtermScore": 82,
      "finalScore": 80
    }
  ]
}
```

**✅ Expected Result:**
```json
{
  "success": true,
  "submitted": 3,
  "errors": 0,
  "grades": [...]
}
```

---

### **STEP 2: Teacher Submits Attendance** 📅

```http
POST http://localhost:5000/api/attendance/submit-class
Authorization: Bearer <TEACHER_TOKEN>
Content-Type: application/json

{
  "classId": "<CLASS_ID>",
  "subject": "Mathematics",
  "date": "2025-10-02",
  "attendanceRecords": [
    {
      "studentId": "<STUDENT1_ID>",
      "status": "present",
      "notes": ""
    },
    {
      "studentId": "<STUDENT2_ID>",
      "status": "absent",
      "notes": "Sick"
    },
    {
      "studentId": "<STUDENT3_ID>",
      "status": "tardy",
      "notes": "Late by 10 minutes"
    }
  ]
}
```

**✅ Expected Result:**
```json
{
  "success": true,
  "submitted": 3,
  "errors": 0,
  "records": [...]
}
```

---

### **STEP 3: Teacher Creates Assignment** 📚

```http
POST http://localhost:5000/api/assignments/create
Authorization: Bearer <TEACHER_TOKEN>
Content-Type: application/json

{
  "classId": "<CLASS_ID>",
  "subject": "Mathematics",
  "title": "Quadratic Equations Worksheet",
  "description": "Complete exercises 1-20 from Chapter 5",
  "dueDate": "2025-10-10",
  "maxScore": 100
}
```

**✅ Expected Result:**
```json
{
  "id": "<ASSIGNMENT_ID>",
  "teacherId": "<TEACHER_ID>",
  "classId": "<CLASS_ID>",
  "subject": "Mathematics",
  "title": "Quadratic Equations Worksheet",
  "isPublished": false,
  ...
}
```

---

### **STEP 4: Verify Students CANNOT See Unpublished Data** ❌

```http
GET http://localhost:5000/api/grades/student/my-grades
Authorization: Bearer <STUDENT_TOKEN>
```

**✅ Expected Result:** Empty array `[]` (because nothing is published yet)

```http
GET http://localhost:5000/api/attendance/student/my-attendance
Authorization: Bearer <STUDENT_TOKEN>
```

**✅ Expected Result:** Empty results (no published attendance)

```http
GET http://localhost:5000/api/assignments/student/my-assignments
Authorization: Bearer <STUDENT_TOKEN>
```

**✅ Expected Result:** Empty array `[]` (no published assignments)

---

### **STEP 5: Admin Reviews Submissions** 👀

#### Get Unpublished Grades

```http
GET http://localhost:5000/api/grades/admin/submissions?isPublished=false
Authorization: Bearer <ADMIN_TOKEN>
```

**✅ Expected Result:** List of grade submissions organized by class

#### Get Unpublished Attendance

```http
GET http://localhost:5000/api/attendance/admin/submissions?isPublished=false
Authorization: Bearer <ADMIN_TOKEN>
```

**✅ Expected Result:** List of attendance submissions organized by class

#### Get Unpublished Assignments

```http
GET http://localhost:5000/api/assignments/admin/submissions?isPublished=false
Authorization: Bearer <ADMIN_TOKEN>
```

**✅ Expected Result:** List of assignments organized by class

---

### **STEP 6: Admin Edits a Grade (Optional)** ✏️

```http
PUT http://localhost:5000/api/grades/admin/<GRADE_ID>
Authorization: Bearer <ADMIN_TOKEN>
Content-Type: application/json

{
  "assignmentScore": 95,
  "midtermScore": 90,
  "finalScore": 92
}
```

**✅ Expected Result:** Updated grade with recalculated overall score

---

### **STEP 7: Admin Publishes Grades** 🚀

#### Option A: Publish Single Grade (Per Student)

```http
POST http://localhost:5000/api/grades/admin/<GRADE_ID>/publish
Authorization: Bearer <ADMIN_TOKEN>
```

**✅ Expected Result:**
- Grade marked as published
- Notification sent to student
- Notification sent to parent(s)

#### Option B: Bulk Publish Entire Class

```http
POST http://localhost:5000/api/grades/admin/publish-class
Authorization: Bearer <ADMIN_TOKEN>
Content-Type: application/json

{
  "classId": "<CLASS_ID>",
  "subject": "Mathematics",
  "term": "Q1",
  "academicYear": "2024-2025"
}
```

**✅ Expected Result:**
```json
{
  "success": true,
  "published": 3,
  "errors": 0
}
```

---

### **STEP 8: Admin Publishes Attendance** 🚀

```http
POST http://localhost:5000/api/attendance/admin/publish-class
Authorization: Bearer <ADMIN_TOKEN>
Content-Type: application/json

{
  "classId": "<CLASS_ID>",
  "subject": "Mathematics",
  "date": "2025-10-02"
}
```

**✅ Expected Result:**
```json
{
  "success": true,
  "published": 3,
  "errors": 0
}
```

---

### **STEP 9: Admin Publishes Assignment** 🚀

```http
POST http://localhost:5000/api/assignments/admin/<ASSIGNMENT_ID>/publish
Authorization: Bearer <ADMIN_TOKEN>
```

**✅ Expected Result:**
- Assignment marked as published
- Notifications sent to all enrolled students
- Notifications sent to all parents

---

### **STEP 10: Student Views Published Data** ✅

#### View Grades

```http
GET http://localhost:5000/api/grades/student/my-grades
Authorization: Bearer <STUDENT_TOKEN>
```

**✅ Expected Result:** Array of published grades for the student

```json
[
  {
    "id": "...",
    "subject": "Mathematics",
    "term": "Q1",
    "overallScore": 87.67,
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

#### View Attendance

```http
GET http://localhost:5000/api/attendance/student/my-attendance
Authorization: Bearer <STUDENT_TOKEN>
```

**✅ Expected Result:** Attendance records with statistics

```json
{
  "records": [...],
  "stats": {
    "total": 1,
    "present": 1,
    "absent": 0,
    "tardy": 0,
    "attendanceRate": "100.00%"
  }
}
```

#### View Assignments

```http
GET http://localhost:5000/api/assignments/student/my-assignments
Authorization: Bearer <STUDENT_TOKEN>
```

**✅ Expected Result:** List of published assignments

```json
[
  {
    "id": "...",
    "title": "Quadratic Equations Worksheet",
    "subject": "Mathematics",
    "description": "Complete exercises 1-20 from Chapter 5",
    "dueDate": "2025-10-10T00:00:00Z",
    "maxScore": 100,
    "hasSubmitted": false,
    "submission": null,
    "teacher": {
      "firstName": "John",
      "lastName": "Doe"
    }
  }
]
```

---

### **STEP 11: Student Submits Assignment** 📤

```http
POST http://localhost:5000/api/assignments/student/<ASSIGNMENT_ID>/submit
Authorization: Bearer <STUDENT_TOKEN>
Content-Type: application/json

{
  "textContent": "My answers to exercises 1-20...",
  "fileUrl": "https://storage.example.com/student1-assignment.pdf"
}
```

**✅ Expected Result:**
```json
{
  "message": "Assignment submitted successfully",
  "submission": {
    "id": "...",
    "assignmentId": "...",
    "studentId": "...",
    "textContent": "My answers to exercises 1-20...",
    "fileUrl": "https://storage.example.com/student1-assignment.pdf",
    "submittedAt": "2025-10-02T11:30:00Z"
  }
}
```

---

### **STEP 12: Parent Views Children's Data** 👨‍👩‍👧

#### View Children's Grades

```http
GET http://localhost:5000/api/grades/parent/children-grades
Authorization: Bearer <PARENT_TOKEN>
```

**✅ Expected Result:** Grades grouped by child

```json
[
  {
    "studentId": "<STUDENT_ID>",
    "studentName": "Jane Smith",
    "grades": [
      {
        "subject": "Mathematics",
        "term": "Q1",
        "overallScore": 87.67,
        "letterGrade": "B"
      }
    ]
  }
]
```

#### View Children's Attendance

```http
GET http://localhost:5000/api/attendance/parent/children-attendance
Authorization: Bearer <PARENT_TOKEN>
```

**✅ Expected Result:** Attendance grouped by child with statistics

#### View Children's Assignments

```http
GET http://localhost:5000/api/assignments/parent/children-assignments
Authorization: Bearer <PARENT_TOKEN>
```

**✅ Expected Result:** Assignments grouped by child with submission status

---

## 🎯 What to Test For

### ✅ **Publishing Control**
1. Students/Parents CANNOT see unpublished data
2. After publishing, data immediately becomes visible
3. Publishing triggers notifications

### ✅ **Role-Based Access**
1. Teachers can only access their assigned classes
2. School Admins can only access their school
3. Students can only see their own data
4. Parents can only see their children's data

### ✅ **Bulk Operations**
1. Teachers can submit multiple students at once
2. Admins can publish entire class at once
3. Error handling for individual failures

### ✅ **Audit Trail**
1. All submissions logged with user, action, timestamp
2. All publishing actions tracked
3. Edit history preserved

### ✅ **Notifications**
1. Check notifications endpoint after publishing
2. Students receive notifications
3. Parents receive notifications

---

## 🔍 Common Test Scenarios

### Scenario 1: Late Submission
- Teacher submits grades after deadline
- Admin reviews and edits
- Admin publishes selected students only
- Other students remain unpublished

### Scenario 2: Attendance Correction
- Teacher submits attendance with error
- Admin catches error and edits
- Admin publishes corrected version
- Student sees updated status

### Scenario 3: Assignment Workflow
- Teacher creates assignment (unpublished)
- Admin reviews and makes adjustments
- Admin publishes to entire class
- Students receive notifications
- Students submit assignments
- Teacher/Admin can view submissions

---

## 🐛 Troubleshooting

### Issue: "Student not enrolled in class"
**Solution:** Make sure student is enrolled via `/api/classes/:classId/enroll`

### Issue: "Access denied to this class"
**Solution:** Teacher must be assigned to the class (set as teacherId)

### Issue: Empty results for student/parent
**Solution:** Make sure data is published (check `isPublished` field)

### Issue: Notifications not appearing
**Solution:** Check `/api/notifications` endpoint to verify they were created

---

## 📊 Testing Checklist

- [ ] Create school, users, and class
- [ ] Enroll students in class
- [ ] Teacher submits grades for class
- [ ] Teacher submits attendance for class
- [ ] Teacher creates assignment
- [ ] Verify students cannot see unpublished data
- [ ] Admin views unpublished submissions
- [ ] Admin edits a record (optional)
- [ ] Admin publishes grades (bulk)
- [ ] Admin publishes attendance (bulk)
- [ ] Admin publishes assignment (single)
- [ ] Verify notifications were created
- [ ] Student views published grades
- [ ] Student views published attendance
- [ ] Student views published assignment
- [ ] Student submits assignment
- [ ] Parent views all children's data

---

## 🎉 Success Criteria

Your implementation is working correctly when:

✅ Teachers can submit per class (bulk)  
✅ Admins can review submissions organized by class  
✅ Admins can edit individual records  
✅ Admins can publish per student OR bulk per class  
✅ Students can ONLY see published data  
✅ Parents can ONLY see their children's published data  
✅ Notifications are sent automatically on publish  
✅ Audit logs track all actions  
✅ Role-based access control works properly  

---

**Happy Testing! 🚀**

If you encounter any issues or need clarification, refer to:
- `ATTENDANCE_GRADES_ASSIGNMENTS_API.md` - Full API documentation
- `IMPLEMENTATION_STATUS.md` - Complete implementation overview
