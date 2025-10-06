# EduSys - School Management System

A comprehensive, full-featured school management system with role-based access control, built with React, TypeScript, Node.js, Express, and PostgreSQL.

## 🎯 Features Overview

### ✅ Implemented Features

#### Public Features
- **Public Feed**: Landing page with posts (text, images, videos)
- **Universal Login**: Auto-detects user role from ID
- **Ministry of Education Branding**: Customizable logos and themes

#### User Roles (All 6 roles implemented)
- 🔐 Super Admin - Full system control
- 🏫 School Admin - School management
- 📝 Registration Operator - User registration
- 👨‍🏫 Teacher - Grade input & attendance
- 🎓 Student - View grades & submit work
- 👨‍👩‍👧 Parent - Monitor children across schools

### Core System Components
- ✅ Database Schema (17 models with relationships)
- ✅ Authentication System (JWT + 2FA)
- ✅ Role-Based Access Control
- ✅ Audit Logging System
- ⏳ Grading System (models ready, API in progress)
- ⏳ Chat System (models ready, API in progress)
- ⏳ File Management (models ready, API in progress)
- ⏳ Payment Tracking (models ready, API in progress)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Backend Setup:**
```bash
cd backend
npm install

# Configure environment
copy .env.example .env
# Edit .env with your database credentials

# Create database
createdb edusys_db

# Start backend server
npm run dev
```

2. **Frontend Setup:**
```bash
# From project root
npm install
npm run dev
```

3. **Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## 📁 Project Structure

```
edusys---school-management-system/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── models/         # Sequelize database models
│   │   ├── routes/         # API route handlers
│   │   ├── middleware/     # Auth, logging, validation
│   │   ├── database/       # Database configuration
│   │   └── server.ts       # Main server file
│   ├── .env.example        # Environment variables template
│   └── package.json
├── components/             # React components
├── App.tsx                 # Main React application
├── types.ts                # TypeScript type definitions
├── IMPLEMENTATION_GUIDE.md # Detailed implementation docs
└── README.md              # This file
```

## 🔑 Key Features

### 1. Universal Login with Role Detection
Login automatically detects user role - no need to select!
```typescript
POST /api/auth/login
Body: { userId: "SA001", password: "****" }
Response: { token, user: { role: "Super Admin", ... } }
```

### 2. Two-Factor Authentication
Super Admins can enable 2FA using authenticator apps.

### 3. Excel-like Grade Input
Teachers input grades in spreadsheet-style grid with auto-calculation.

### 4. Comprehensive Chat System
Role-based chat with Super Admin oversight and termination powers.

### 5. File Management with Recycle Bin
Upload files with malware scanning, personal recycle bin, storage quotas.

### 6. Global Undo (Super Admin)
Reverse any action using comprehensive audit logs.

### 7. Cross-School Parent Management
Parents view all children across multiple schools from one dashboard.

### 8. One-Click Academic Year Management
Archive year, create templates, reset counters, notify users.

### 9. Automated Financial Notice
System checks payment status when publishing grades.

### 10. Standardized Grading Templates
School-wide grading rules for consistency.

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT + Speakeasy (2FA)
- **Security**: Helmet, CORS, bcrypt, rate limiting
- **Logging**: Winston
- **File Upload**: Multer + ClamAV

### Frontend
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Charts**: Chart.js
- **AI**: Google GenAI

### Database Models
✅ 17 comprehensive models including:
- Users, Schools, Grades, Posts
- Notifications, Files, Chat
- Payments, Audit Logs, Attendance
- Assignments, Branding, Complaints

## 📊 API Endpoints

### Authentication (✅ Complete)
- `POST /api/auth/login` - Universal login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Admin resets password
- `POST /api/auth/setup-2fa` - Setup 2FA
- `POST /api/auth/verify-2fa` - Enable 2FA
- `POST /api/auth/refresh-token` - Refresh token
- `GET /api/auth/validate` - Validate token

### Users (⏳ In Progress)
- GET, POST, PUT, DELETE user operations
- User impersonation (Super Admin)
- Academic history viewing

### Schools (⏳ In Progress)
- CRUD operations
- Academic year management
- Storage tracking

### Grades (⏳ In Progress)
- Bulk grade input
- GPA calculation
- Grade publishing
- Template management

### (More endpoints documented in IMPLEMENTATION_GUIDE.md)

## 🔒 Security Features

1. **Role-Based Access Control (RBAC)**: All endpoints protected
2. **Audit Logging**: Every action logged with context
3. **Malware Scanning**: ClamAV integration
4. **Rate Limiting**: Prevent brute force
5. **Password Security**: Bcrypt hashing
6. **2FA Support**: For Super Admin
7. **JWT Tokens**: Secure authentication
8. **Input Validation**: All inputs sanitized

## 📚 Documentation

- **IMPLEMENTATION_GUIDE.md**: Complete implementation details, all features explained
- **Backend API**: RESTful API with comprehensive endpoints
- **Frontend Components**: Modular, reusable React components

## 🎨 Design

- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Modern glassmorphism header
- ✅ School color themes
- ⏳ Light/Dark mode toggle
- ✅ Modular component-based UI

## 📈 Implementation Progress

**Overall: ~40% Complete**

- ✅ Database Schema (100%)
- ✅ Authentication System (100%)
- ✅ Backend Infrastructure (100%)
- ⏳ API Routes (20% - auth complete, others in progress)
- ⏳ Frontend Components (60% - core UI done)
- ⏳ Integration (30%)
- ⏳ Testing (0%)

## 🚀 Next Steps

To complete the implementation:

1. **Create API Routes**: Follow patterns in `backend/src/routes/auth.routes.ts`
2. **Add Controllers**: Business logic for each route
3. **Frontend Integration**: Connect components to APIs
4. **Real-time Features**: Implement Socket.IO for chat
5. **Testing**: Unit, integration, and E2E tests
6. **Documentation**: API docs with Swagger
7. **Deployment**: Production setup

See **IMPLEMENTATION_GUIDE.md** for detailed instructions!

## 🤝 Contributing

This is a proprietary educational project. For improvements:
1. Check IMPLEMENTATION_GUIDE.md for architecture
2. Follow existing code patterns
3. Maintain TypeScript type safety
4. Add proper error handling
5. Update audit logs for actions

## 📝 License

Proprietary software for educational institutions.

---

**Status**: Core architecture complete, ready for route implementation  
**Next**: Complete remaining API routes and frontend integration  
**Support**: See IMPLEMENTATION_GUIDE.md for detailed help
