# 🔐 Impersonation Feature Guide

## Overview

The impersonation feature allows administrators to view the system from another user's perspective. This is useful for:
- **Testing** - Verify how the system looks for different user types
- **Support** - Help troubleshoot user issues
- **Training** - Demonstrate features to staff
- **Auditing** - Review user experiences and permissions

---

## 🎯 Who Can Impersonate?

### Super Admin
- ✅ Can impersonate **any user** in the system
- ✅ Including other School Admins
- ✅ Teachers, Students, Parents
- ✅ Registration Operators
- ❌ Cannot impersonate themselves

### School Admin
- ✅ Can impersonate **Teachers** in their school
- ✅ Can impersonate **Students** in their school
- ✅ Can impersonate **Parents** in their school
- ❌ Cannot impersonate Super Admins
- ❌ Cannot impersonate other School Admins
- ❌ Cannot impersonate users from other schools

---

## 📖 How to Use Impersonation

### Method 1: Click on User's Name
1. Go to **"Manage Users"** page
2. Find the user you want to impersonate
3. **Click on their name** (it will be blue and underlined)
4. Enter a reason for the impersonation
5. Click OK

### Method 2: Click the Eye Icon
1. Go to **"Manage Users"** page
2. Find the user you want to impersonate
3. Click the **purple eye icon** 👁️ in the Actions column
4. Enter a reason for the impersonation
5. Click OK

---

## 🎨 Visual Indicators

### Impersonatable Users
Users you can impersonate are indicated by:
- **Blue clickable name** (underlined on hover)
- **"Viewable" badge** next to their name (purple)
- **Eye icon** 👁️ in the Actions column

### Info Banner
At the top of the Manage Users page, you'll see:
- **Purple banner** explaining your impersonation permissions
- Different messages for Super Admin vs School Admin

### During Impersonation
When you're impersonating someone:
- **Purple banner** at the top of the screen shows:
  - Who you're viewing as
  - Their role
  - How long you've been impersonating
  - "Stop Viewing" button to exit

---

## 🔍 Impersonation Dialog

When you click to impersonate, you'll see:

```
🔐 You are about to view the system as:

Name: [User's Name]
Role: [User's Role]
Email: [User's Email]

Enter the reason for this impersonation (for audit log):
```

**Default reasons:**
- Super Admin: "System oversight"
- School Admin: "School administration"

You can change this to anything you want (e.g., "Troubleshooting grade issue", "Training session", etc.)

---

## 🛡️ Security Features

### Audit Logging
Every impersonation is logged with:
- ✅ Who started the impersonation (admin name & role)
- ✅ Who was impersonated (user name & role)
- ✅ When it started (timestamp)
- ✅ Reason/purpose for impersonation
- ✅ Duration of the session

**View logs in the browser console** (for development)

### Session Tracking
- All impersonation sessions are tracked
- You can only have one active session at a time
- Stopping impersonation returns you to your original account

### Permission Checks
- Backend validation ensures only authorized admins can impersonate
- School admins are restricted to their school's users
- Cannot impersonate users above your permission level

---

## 📋 Example Scenarios

### Scenario 1: Testing Student View
**Super Admin wants to test the student dashboard**

1. Go to Manage Users
2. Click on a student's name (e.g., "John Smith")
3. Enter reason: "Testing student dashboard features"
4. Click OK
5. You now see the system as John Smith
6. Test features, check grades, assignments, etc.
7. Click "Stop Viewing" when done

### Scenario 2: Helping a Teacher
**School Admin needs to help a teacher with attendance**

1. Teacher calls: "I can't submit attendance"
2. School Admin goes to Manage Users
3. Clicks teacher's name (e.g., "Jane Doe")
4. Enter reason: "Troubleshooting attendance submission issue"
5. Click OK
6. Navigate to Attendance as the teacher would
7. Identify the problem
8. Click "Stop Viewing"
9. Fix the issue or provide instructions

### Scenario 3: Parent Experience Review
**Super Admin reviewing parent portal**

1. Go to Manage Users
2. Click eye icon next to a parent (e.g., "Emily Smith")
3. Enter reason: "Reviewing parent portal UX"
4. Click OK
5. See what parents see when they log in
6. Check notifications, student data access, etc.
7. Click "Stop Viewing" to exit

---

## ⚙️ Technical Details

### State Management
- Impersonation session stored in React state
- Original user preserved in session object
- Seamless switching between users

### Navigation
- Automatically navigates to appropriate dashboard
- Maintains current state during impersonation
- Returns to your dashboard when stopping

### Notifications
- Impersonated user's notifications are shown
- When you stop impersonating, your notifications return

---

## 🚨 Important Notes

### DO ✅
- Always provide a clear reason for impersonation
- Stop impersonation when you're done
- Use it for legitimate administrative purposes
- Be aware you're seeing live data

### DON'T ❌
- Don't impersonate users unnecessarily
- Don't make changes while impersonating (unless required)
- Don't share that you can impersonate users with non-admins
- Don't leave impersonation sessions running indefinitely

---

## 🔧 For Developers

### Component Structure
```
App.tsx
  ├── handleImpersonate() - Starts impersonation
  ├── handleStopImpersonation() - Ends impersonation
  └── ImpersonationSession state
      │
Dashboard.tsx
  ├── Receives impersonation props
  └── Shows ImpersonationBanner
      │
ManageUsers.tsx
  ├── handleImpersonateUser() - UI for starting
  ├── Clickable names for impersonatable users
  └── Visual indicators (badges, icons)
```

### Adding Impersonation to New Components

```typescript
interface MyComponentProps {
  user: SystemUser;
  onImpersonate?: (targetUser: SystemUser, purpose?: string) => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ user, onImpersonate }) => {
  const handleImpersonate = (targetUser: SystemUser) => {
    if (onImpersonate) {
      onImpersonate(targetUser, 'Your reason here');
    }
  };
  
  // ... rest of component
};
```

---

## 📊 Permissions Matrix

| Admin Type | Can Impersonate | Cannot Impersonate |
|------------|----------------|-------------------|
| **Super Admin** | • All School Admins<br>• All Teachers<br>• All Students<br>• All Parents<br>• Registration Operators | • Themselves |
| **School Admin** | • Teachers (own school)<br>• Students (own school)<br>• Parents (own school) | • Super Admins<br>• Other School Admins<br>• Users from other schools<br>• Themselves |

---

## 🎓 Best Practices

1. **Be Specific**: Provide detailed reasons for impersonation
2. **Time-Limited**: Don't stay impersonated longer than necessary
3. **Document**: Keep notes of what you found during impersonation
4. **Communicate**: Let users know if you impersonated them (when appropriate)
5. **Training**: Use impersonation for training new admins

---

## 🔮 Future Enhancements

Potential features to add:
- [ ] Impersonation duration limits (auto-expire after X minutes)
- [ ] Email notifications when impersonated
- [ ] Detailed audit log dashboard
- [ ] Impersonation history report
- [ ] Two-factor authentication for impersonation
- [ ] Read-only mode during impersonation

---

**Security Note:** All impersonation activities are logged for audit and compliance purposes. Use this feature responsibly.
