# Dashboard Integration Guide

## Overview

This guide explains how to integrate the new feature components into the main Dashboard component with proper role-based access control.

## Component Locations

All new dashboard components are located in `components/dashboard/`:

```
components/dashboard/
├── SecurityDashboard.tsx        # Security features
├── AdvancedAttendance.tsx       # Attendance management
├── LMSDashboard.tsx             # Learning Management System
├── ParentPortalDashboard.tsx    # Parent portal
├── ReportingDashboard.tsx       # Reporting & analytics
├── CalendarDashboard.tsx        # Calendar & events
└── FinancialDashboard.tsx       # Financial management
```

## Integration into Dashboard.tsx

### Step 1: Import Components

Add imports at the top of `Dashboard.tsx`:

```typescript
import SecurityDashboard from './dashboard/SecurityDashboard';
import AdvancedAttendance from './dashboard/AdvancedAttendance';
import LMSDashboard from './dashboard/LMSDashboard';
import ParentPortalDashboard from './dashboard/ParentPortalDashboard';
import ReportingDashboard from './dashboard/ReportingDashboard';
import CalendarDashboard from './dashboard/CalendarDashboard';
import FinancialDashboard from './dashboard/FinancialDashboard';
```

### Step 2: Add Menu Items

Update the menu structure to include new features:

```typescript
const menuItems = [
  // Existing items...
  
  // New items
  {
    id: 'security',
    label: '🔒 Security',
    roles: ['super_admin', 'admin'],
    component: 'security'
  },
  {
    id: 'advanced-attendance',
    label: '📊 Advanced Attendance',
    roles: ['super_admin', 'admin', 'teacher'],
    component: 'advanced-attendance'
  },
  {
    id: 'lms',
    label: '📚 LMS',
    roles: ['super_admin', 'admin', 'teacher', 'student'],
    component: 'lms'
  },
  {
    id: 'parent-portal',
    label: '👨‍👩‍👧 Parent Portal',
    roles: ['parent'],
    component: 'parent-portal'
  },
  {
    id: 'reporting',
    label: '📊 Reporting',
    roles: ['super_admin', 'admin', 'teacher'],
    component: 'reporting'
  },
  {
    id: 'calendar',
    label: '📅 Calendar',
    roles: ['super_admin', 'admin', 'teacher', 'student', 'parent'],
    component: 'calendar'
  },
  {
    id: 'financial',
    label: '💰 Financial',
    roles: ['super_admin', 'admin', 'parent'],
    component: 'financial'
  },
];
```

### Step 3: Add Component Rendering Logic

Update the rendering logic in Dashboard component:

```typescript
const renderContent = () => {
  switch (activeView) {
    // Existing cases...
    
    case 'security':
      return <SecurityDashboard user={user} onShowToast={showToast} />;
    
    case 'advanced-attendance':
      return <AdvancedAttendance user={user} onShowToast={showToast} />;
    
    case 'lms':
      return <LMSDashboard user={user} onShowToast={showToast} />;
    
    case 'parent-portal':
      return <ParentPortalDashboard user={user} onShowToast={showToast} />;
    
    case 'reporting':
      return <ReportingDashboard user={user} onShowToast={showToast} />;
    
    case 'calendar':
      return <CalendarDashboard user={user} onShowToast={showToast} />;
    
    case 'financial':
      return <FinancialDashboard user={user} onShowToast={showToast} />;
    
    default:
      return <div>Select a menu item</div>;
  }
};
```

### Step 4: Implement Role-Based Access Control

Add permission checking function:

```typescript
const hasAccess = (item: MenuItem): boolean => {
  if (!user) return false;
  
  // Super admin has access to everything
  if (user.role === 'super_admin') return true;
  
  // Check if user's role is in allowed roles for this menu item
  return item.roles.includes(user.role);
};

// Filter menu items based on user role
const filteredMenuItems = menuItems.filter(hasAccess);
```

## Role-Based Feature Access

### Security Dashboard
**Accessible by**: Super Admin, School Admin

**Features**:
- MFA management
- IP whitelisting
- Session monitoring
- Audit logs
- GDPR/FERPA compliance

### Advanced Attendance
**Accessible by**: Super Admin, School Admin, Teacher

**Features**:
- Biometric enrollment (Admin/Teacher)
- QR code generation (Teacher)
- Geofence configuration (Admin)
- Attendance notifications (All)
- Bell schedule management (Admin)

### LMS Dashboard
**Accessible by**: Super Admin, School Admin, Teacher, Student

**Features**:
- Course management (Admin/Teacher: full access, Student: view only)
- Video lectures (Teacher: upload, Student: watch)
- Quizzes (Teacher: create, Student: take)
- Discussion forums (All: participate)
- Resource library (All: access)

### Parent Portal
**Accessible by**: Parent

**Features**:
- Behavior tracking (view)
- Parent-teacher messaging
- Event galleries
- Volunteer opportunities
- Bus tracking
- Meal plans

### Reporting Dashboard
**Accessible by**: Super Admin, School Admin, Teacher

**Features**:
- Report templates (Admin: create, Teacher: use)
- Scheduled reports (Admin: configure, Teacher: view)
- Data export (All: export their data)
- Compliance reports (Admin only)

### Calendar Dashboard
**Accessible by**: All roles

**Features**:
- School calendar (All: view, Admin: edit)
- Events (Admin: create, All: view)
- Conferences (Parent/Teacher: book, Admin: manage)
- Exam schedules (Teacher: create, Student: view)
- Reminders (All: receive)

### Financial Dashboard
**Accessible by**: Super Admin, School Admin, Parent

**Features**:
- Payments (Parent: make, Admin: process)
- Invoices (Admin: create, Parent: view)
- Payment plans (Admin: configure, Parent: enroll)
- Scholarships (Admin: manage, Parent: apply)
- Financial aid (Admin: process, Parent: apply)

## Complete Integration Example

```typescript
// Dashboard.tsx
import React, { useState } from 'react';
import { SystemUser, UserRole } from '../types';

// Import all new components
import SecurityDashboard from './dashboard/SecurityDashboard';
import AdvancedAttendance from './dashboard/AdvancedAttendance';
import LMSDashboard from './dashboard/LMSDashboard';
import ParentPortalDashboard from './dashboard/ParentPortalDashboard';
import ReportingDashboard from './dashboard/ReportingDashboard';
import CalendarDashboard from './dashboard/CalendarDashboard';
import FinancialDashboard from './dashboard/FinancialDashboard';

interface MenuItem {
  id: string;
  label: string;
  roles: string[];
  component: string;
}

interface DashboardProps {
  user: SystemUser;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<string>('home');
  const [showToast, setShowToast] = useState<string | null>(null);

  const menuItems: MenuItem[] = [
    { id: 'home', label: '🏠 Home', roles: ['all'], component: 'home' },
    { id: 'security', label: '🔒 Security', roles: ['super_admin', 'admin'], component: 'security' },
    { id: 'advanced-attendance', label: '📊 Attendance', roles: ['super_admin', 'admin', 'teacher'], component: 'advanced-attendance' },
    { id: 'lms', label: '📚 LMS', roles: ['super_admin', 'admin', 'teacher', 'student'], component: 'lms' },
    { id: 'parent-portal', label: '👨‍👩‍👧 Parent Portal', roles: ['parent'], component: 'parent-portal' },
    { id: 'reporting', label: '📊 Reporting', roles: ['super_admin', 'admin', 'teacher'], component: 'reporting' },
    { id: 'calendar', label: '📅 Calendar', roles: ['super_admin', 'admin', 'teacher', 'student', 'parent'], component: 'calendar' },
    { id: 'financial', label: '💰 Financial', roles: ['super_admin', 'admin', 'parent'], component: 'financial' },
  ];

  const hasAccess = (item: MenuItem): boolean => {
    if (!user) return false;
    if (user.role === UserRole.SuperAdmin) return true;
    if (item.roles.includes('all')) return true;
    return item.roles.includes(user.role);
  };

  const filteredMenuItems = menuItems.filter(hasAccess);

  const handleShowToast = (message: string, type?: 'success' | 'error' | 'info') => {
    setShowToast(message);
    setTimeout(() => setShowToast(null), 3000);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'security':
        return <SecurityDashboard user={user} onShowToast={handleShowToast} />;
      case 'advanced-attendance':
        return <AdvancedAttendance user={user} onShowToast={handleShowToast} />;
      case 'lms':
        return <LMSDashboard user={user} onShowToast={handleShowToast} />;
      case 'parent-portal':
        return <ParentPortalDashboard user={user} onShowToast={handleShowToast} />;
      case 'reporting':
        return <ReportingDashboard user={user} onShowToast={handleShowToast} />;
      case 'calendar':
        return <CalendarDashboard user={user} onShowToast={handleShowToast} />;
      case 'financial':
        return <FinancialDashboard user={user} onShowToast={handleShowToast} />;
      default:
        return (
          <div>
            <h2>Welcome, {user.name}!</h2>
            <p>Select a menu item to get started.</p>
          </div>
        );
    }
  };

  return (
    <div className="dashboard">
      <nav className="sidebar">
        <div className="user-info">
          <h3>{user.name}</h3>
          <p>{user.role}</p>
        </div>
        <ul className="menu">
          {filteredMenuItems.map((item) => (
            <li
              key={item.id}
              className={activeView === item.component ? 'active' : ''}
              onClick={() => setActiveView(item.component)}
            >
              {item.label}
            </li>
          ))}
        </ul>
        <button className="logout-btn" onClick={onLogout}>
          🚪 Logout
        </button>
      </nav>
      
      <main className="content">
        {renderContent()}
      </main>

      {showToast && (
        <div className="toast">
          {showToast}
        </div>
      )}

      <style>{`
        .dashboard {
          display: flex;
          height: 100vh;
        }

        .sidebar {
          width: 250px;
          background: #1f2937;
          color: white;
          padding: 20px;
          display: flex;
          flex-direction: column;
        }

        .user-info {
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #374151;
        }

        .user-info h3 {
          margin: 0 0 5px 0;
        }

        .user-info p {
          margin: 0;
          color: #9ca3af;
          font-size: 14px;
        }

        .menu {
          list-style: none;
          padding: 0;
          margin: 0;
          flex: 1;
        }

        .menu li {
          padding: 12px 15px;
          margin-bottom: 5px;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .menu li:hover {
          background: #374151;
        }

        .menu li.active {
          background: #3b82f6;
        }

        .content {
          flex: 1;
          overflow-y: auto;
          background: #f3f4f6;
        }

        .logout-btn {
          width: 100%;
          padding: 12px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
        }

        .logout-btn:hover {
          background: #dc2626;
        }

        .toast {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #1f2937;
          color: white;
          padding: 15px 20px;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          z-index: 1000;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
```

## Testing Integration

Test each component's integration:

```bash
# Check if components load properly
npm run dev:all

# Navigate to each feature in the browser
# Verify role-based access control works
# Test transitions between features
```

## Next Steps

1. **Complete Dashboard Integration**: Add the above code to your Dashboard.tsx
2. **Test Each Feature**: Verify all components render correctly
3. **Implement Backend**: Connect to actual API endpoints
4. **Add Real Data**: Replace mock data with database calls
5. **Deploy**: Follow deployment guide in NEW_FEATURES_GUIDE.md

## Troubleshooting

### Component Not Showing
- Check if user has correct role
- Verify import path is correct
- Check for console errors

### Toast Not Working
- Ensure `onShowToast` is passed correctly
- Check toast state management

### Routing Issues
- Verify `activeView` state is set correctly
- Check menu item IDs match case statements

---

For additional help, see NEW_FEATURES_GUIDE.md or contact the development team.
