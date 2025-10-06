# 🚀 Quick Start Guide - Real-Time Features

## Overview

This guide will help you get the real-time collaboration and communication features up and running in **5 minutes**.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Two or more browser windows/tabs for testing

---

## Step 1: Environment Setup (30 seconds)

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

The default configuration should work for local development:
```env
VITE_SOCKET_URL=http://localhost:3001
PORT=3001
CLIENT_URL=http://localhost:5173
```

---

## Step 2: Install Dependencies (Already Done! ✅)

Dependencies are already installed:
- ✅ socket.io
- ✅ socket.io-client
- ✅ express
- ✅ cors
- ✅ tsx (TypeScript execution)
- ✅ concurrently (run multiple commands)

---

## Step 3: Start the Application (1 minute)

### Option A: Start Everything at Once (Recommended)

```bash
npm run dev:all
```

This will start both:
- ✅ Vite development server (port 5173)
- ✅ Socket.io server (port 3001)

### Option B: Start Separately

**Terminal 1 - Socket.io Server:**
```bash
npm run server
```

**Terminal 2 - React App:**
```bash
npm run dev
```

---

## Step 4: Test Real-Time Features (3 minutes)

### 1. **Test Connection** 🔌

1. Open your browser to `http://localhost:5173`
2. Open the browser console (F12)
3. Look for: `✅ Connected to real-time server`
4. You should see a success toast notification

### 2. **Test Real-Time Notifications** 📬

**Open two browser windows side-by-side:**

**Window 1:**
1. Login as a teacher/admin
2. Navigate to dashboard

**Window 2:**
1. Login as a student/parent
2. Watch for notifications

**In Window 1**, trigger an action (e.g., publish announcement)
**In Window 2**, you should see the notification appear instantly!

### 3. **Test Collaborative Editor** 📝

**Open two browser windows:**

**Both Windows:**
1. Login (can be same or different users)
2. Navigate to a page with CollaborativeEditor component
3. Start typing in one window
4. Watch the text appear in real-time in the other window!

You should see:
- ✅ Live text updates
- ✅ User avatars showing who's editing
- ✅ Connection status indicator
- ✅ Auto-save functionality

### 4. **Test Real-Time Chat** 💬

**Open two browser windows:**

1. Login as different users in each window
2. Navigate to chat interface
3. Send a message from Window 1
4. See it appear instantly in Window 2
5. Start typing in Window 1
6. See "User is typing..." indicator in Window 2

### 5. **Test Grades/Attendance** 📊

**Teacher Window:**
1. Login as teacher
2. Publish a grade or mark attendance

**Student/Parent Window:**
1. Login as student/parent
2. See the update appear instantly without refresh!

---

## Verification Checklist ✅

After completing the steps, verify:

- [ ] Socket.io server is running on port 3001
- [ ] React app is running on port 5173
- [ ] Browser console shows "Connected to real-time server"
- [ ] Green connection indicator appears in UI
- [ ] Toast notifications appear on connection
- [ ] Opening multiple windows shows live sync
- [ ] Notifications appear instantly across windows
- [ ] Chat messages sync in real-time
- [ ] Collaborative editor shows multiple users
- [ ] No console errors

---

## Common Issues & Solutions 🔧

### Issue 1: Can't Connect to Socket.io Server

**Error:** `Connection failed` or `❌ Disconnected from real-time server`

**Solutions:**
```bash
# 1. Check if server is running
# Look for: "🚀 Socket.io server running on port 3001"

# 2. Check port 3001 is not in use
netstat -ano | findstr :3001  # Windows
lsof -i :3001                 # Mac/Linux

# 3. Restart the server
# Press Ctrl+C to stop, then run:
npm run server
```

### Issue 2: Real-Time Events Not Working

**Symptoms:** No live updates appearing

**Solutions:**
1. Check browser console for errors
2. Verify user is logged in
3. Refresh both browser windows
4. Check server console for event logs

### Issue 3: CORS Errors

**Error:** `CORS policy` errors in console

**Solution:**
- Verify `CLIENT_URL` in `.env` matches your Vite dev server URL
- Default should be: `CLIENT_URL=http://localhost:5173`

---

## Architecture Overview 📐

```
┌─────────────────┐
│  React Client   │ ◄─── WebSocket ───┐
│  (Port 5173)    │                   │
└─────────────────┘                   │
                                      │
┌─────────────────┐                   │
│  React Client   │ ◄─── WebSocket ───┤
│  (Port 5173)    │                   │
└─────────────────┘                   │
                                      ▼
                              ┌──────────────┐
                              │  Socket.io   │
                              │   Server     │
                              │  (Port 3001) │
                              └──────────────┘
```

---

## What's Included? 🎁

### Services
- ✅ `realTimeService.ts` - Socket.io client wrapper
- ✅ `server/index.ts` - Socket.io server

### React Hooks
- ✅ `useRealTimeNotifications()` - Notifications
- ✅ `useRealTimeChat()` - Chat functionality
- ✅ `useRealTimeGrades()` - Grade updates
- ✅ `useRealTimeAttendance()` - Attendance tracking
- ✅ `useConnectionStatus()` - Connection monitoring
- ✅ `useUserPresence()` - Online users

### Components
- ✅ `CollaborativeEditor` - Multi-user document editing
- ✅ Real-time integration in App.tsx
- ✅ Notification system integration

---

## Next Steps 🎯

1. **Integrate with Existing Components**
   - Add `useRealTimeNotifications` to NotificationCenter
   - Add `useRealTimeChat` to ChatInterface
   - Add `useRealTimeGrades` to Grades component
   - Add `useRealTimeAttendance` to Attendance component

2. **Read Full Documentation**
   - See `REALTIME_FEATURES_GUIDE.md` for complete API reference
   - Learn about advanced features and customization

3. **Test with Multiple Users**
   - Open incognito windows for different user sessions
   - Test concurrent operations

4. **Production Deployment**
   - Update environment variables for production
   - Set up HTTPS/WSS for secure connections
   - Configure Redis adapter for scaling

---

## Quick Examples 📝

### Send a Notification
```typescript
import { realTimeService } from './services/realTimeService';

realTimeService.sendNotification({
  notification: {
    id: 'notif-123',
    message: 'New grade posted!',
    timestamp: new Date().toISOString(),
    isRead: false,
  },
  targetUserId: 'student-456' // or targetRole: 'Student'
});
```

### Publish a Grade
```typescript
import { realTimeService } from './services/realTimeService';

realTimeService.publishGrade({
  grade: {
    id: 'grade-789',
    studentId: 'student-123',
    subject: 'Math',
    grade: 95,
    teacherId: 'teacher-456',
    publishedAt: new Date(),
  },
  studentId: 'student-123'
});
```

---

## Support & Resources 📚

- **Full Documentation:** `REALTIME_FEATURES_GUIDE.md`
- **Socket.io Docs:** https://socket.io/docs/
- **React Hooks:** https://react.dev/reference/react

---

## Success! 🎉

If you can see:
- ✅ Live updates across browser windows
- ✅ Instant notifications
- ✅ Real-time chat
- ✅ Collaborative editing

**Congratulations!** Your real-time features are working perfectly!

---

**Need Help?**
- Check `REALTIME_FEATURES_GUIDE.md` for detailed documentation
- Look at example code in `hooks/useRealTime.ts`
- Review server logs for debugging
