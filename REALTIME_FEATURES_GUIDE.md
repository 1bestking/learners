# Real-Time Collaboration & Communication Guide

## 🚀 Overview

This guide documents the real-time features implemented in the School Management System using **Socket.io**. The system provides instant, live updates without page refresh for a seamless user experience.

## ✨ Features Implemented

### 1. **Live Notifications** 📬
- Instant notification delivery without page refresh
- Targeted notifications (specific users, roles, or schools)
- Real-time read status updates
- Toast notifications for immediate user feedback

### 2. **Real-Time Chat** 💬
- Instant message delivery
- Typing indicators
- Room-based chat system
- Support for text and system messages
- User presence indicators

### 3. **Live Grade Updates** 📊
- Real-time grade publication
- Instant student notifications when teachers publish grades
- Grade modification tracking
- Alert system for new grades

### 4. **Attendance Tracking** ✅
- Real-time attendance marking
- Live updates when teachers mark attendance
- Bulk attendance updates
- Student and parent instant notifications

### 5. **Collaborative Document Editing** 📝
- Multi-user simultaneous editing
- Live cursor positions
- User presence indicators
- Auto-save functionality
- Conflict-free editing

---

## 🏗️ Architecture

### Client-Server Communication

```
┌─────────────┐         WebSocket/Socket.io        ┌──────────────┐
│             │◄────────────────────────────────────┤              │
│   Client    │                                     │    Server    │
│  (React)    │────────────────────────────────────►│  (Node.js)   │
│             │         Real-time Events            │              │
└─────────────┘                                     └──────────────┘
```

### Technology Stack

- **Frontend**: React 19, Socket.io-client
- **Backend**: Node.js, Express, Socket.io
- **Communication**: WebSocket with fallback to polling
- **State Management**: React Hooks

---

## 📁 File Structure

```
edusys---school-management-system/
├── server/
│   └── index.ts                    # Socket.io server
├── services/
│   ├── realTimeService.ts          # Client-side Socket.io service
│   └── webSocketService.ts         # Legacy (simulation)
├── hooks/
│   └── useRealTime.ts              # React hooks for real-time features
├── components/
│   ├── CollaborativeEditor.tsx     # Real-time editor component
│   ├── NotificationCenter.tsx      # Notifications (integrate hooks)
│   ├── ChatInterface.tsx           # Chat (integrate hooks)
│   └── dashboard/
│       ├── Grades.tsx              # Grades (integrate hooks)
│       └── Attendance.tsx          # Attendance (integrate hooks)
└── App.tsx                         # Socket.io initialization
```

---

## 🛠️ Setup Instructions

### 1. Install Dependencies

Already installed via npm:
```bash
npm install socket.io socket.io-client express cors
```

### 2. Start the Socket.io Server

Create a start script in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "server": "tsx server/index.ts",
    "dev:all": "concurrently \"npm run dev\" \"npm run server\""
  }
}
```

Install concurrently and tsx for development:
```bash
npm install -D concurrently tsx
```

Start both client and server:
```bash
npm run dev:all
```

Or start separately:
```bash
# Terminal 1 - Server
npm run server

# Terminal 2 - Client
npm run dev
```

### 3. Configure Environment Variables

Create a `.env` file in the root:

```env
VITE_SOCKET_URL=http://localhost:3001
PORT=3001
CLIENT_URL=http://localhost:5173
```

---

## 💻 Usage Examples

### Using Real-Time Notifications

```typescript
import { useRealTimeNotifications } from '../hooks/useRealTime';

function NotificationCenter() {
  const { notifications, markAsRead, sendNotification } = useRealTimeNotifications(user.id);

  const handleSendNotification = () => {
    sendNotification({
      id: `notif-${Date.now()}`,
      message: 'Hello, this is a test notification!',
      timestamp: new Date().toISOString(),
      isRead: false,
      type: 'info',
    }, 'target-user-id');
  };

  return (
    <div>
      {notifications.map(notif => (
        <div key={notif.id} onClick={() => markAsRead(notif.id)}>
          {notif.message}
        </div>
      ))}
    </div>
  );
}
```

### Using Real-Time Chat

```typescript
import { useRealTimeChat } from '../hooks/useRealTime';

function ChatInterface() {
  const { messages, typingUsers, sendMessage, setTyping } = useRealTimeChat(
    'room-123', 
    user.id, 
    user.name
  );

  const handleSendMessage = (content: string) => {
    sendMessage(content);
  };

  const handleTyping = () => {
    setTyping(true);
    setTimeout(() => setTyping(false), 2000);
  };

  return (
    <div>
      <div>
        {messages.map(msg => (
          <div key={msg.id}>{msg.userName}: {msg.content}</div>
        ))}
      </div>
      {typingUsers.length > 0 && (
        <div>{typingUsers.join(', ')} is typing...</div>
      )}
      <input onChange={handleTyping} />
      <button onClick={() => handleSendMessage('Hello!')}>Send</button>
    </div>
  );
}
```

### Using Real-Time Grades

```typescript
import { useRealTimeGrades } from '../hooks/useRealTime';

function Grades({ studentId }: { studentId: string }) {
  const { grades, newGradeAlert, publishGrade } = useRealTimeGrades(studentId);

  // For teachers: publish a grade
  const handlePublishGrade = () => {
    publishGrade({
      id: `grade-${Date.now()}`,
      studentId: 'student-123',
      studentName: 'John Doe',
      subject: 'Mathematics',
      grade: 95,
      maxGrade: 100,
      teacherId: user.id,
      teacherName: user.name,
      publishedAt: new Date(),
    }, 'student-123');
  };

  return (
    <div>
      {newGradeAlert && (
        <div className="alert">
          New grade: {newGradeAlert.subject} - {newGradeAlert.grade}
        </div>
      )}
      <div>
        {grades.map(grade => (
          <div key={grade.id}>
            {grade.subject}: {grade.grade}/{grade.maxGrade}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Using Real-Time Attendance

```typescript
import { useRealTimeAttendance } from '../hooks/useRealTime';

function Attendance({ classId }: { classId: string }) {
  const { attendanceRecords, latestUpdate, markAttendance } = useRealTimeAttendance(classId);

  const handleMarkAttendance = (studentId: string, status: 'present' | 'absent') => {
    markAttendance(classId, studentId, {
      id: `attendance-${Date.now()}`,
      studentId,
      studentName: 'John Doe',
      date: new Date().toISOString().split('T')[0],
      status,
      classId,
      className: 'Mathematics 101',
      markedBy: user.id,
      timestamp: new Date(),
    });
  };

  return (
    <div>
      {latestUpdate && (
        <div className="alert">
          Latest: {latestUpdate.studentName} - {latestUpdate.status}
        </div>
      )}
      <div>
        {attendanceRecords.map(record => (
          <div key={record.id}>
            {record.studentName}: {record.status}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Using Collaborative Editor

```typescript
import CollaborativeEditor from '../components/CollaborativeEditor';

function DocumentPage() {
  const handleSave = async (content: string) => {
    // Save to backend/database
    await api.saveDocument(documentId, content);
  };

  return (
    <div style={{ height: '100vh' }}>
      <CollaborativeEditor
        documentId="doc-123"
        user={currentUser}
        initialContent="Start typing here..."
        onSave={handleSave}
        readOnly={false}
      />
    </div>
  );
}
```

---

## 🔧 Server API Reference

### Socket.io Events

#### **Client → Server**

| Event | Payload | Description |
|-------|---------|-------------|
| `user:register` | `{ userId, userName, userRole, schoolId? }` | Register user connection |
| `notification:send` | `{ targetUserId?, targetRole?, schoolId?, notification }` | Send notification |
| `notification:read` | `{ notificationId, userId }` | Mark notification as read |
| `chat:join-room` | `roomId: string` | Join chat room |
| `chat:leave-room` | `roomId: string` | Leave chat room |
| `chat:message` | `{ roomId, message }` | Send chat message |
| `chat:typing` | `{ roomId, userId, userName, isTyping }` | Update typing status |
| `grade:publish` | `{ studentId?, classId?, schoolId?, grade }` | Publish grade |
| `attendance:mark` | `{ classId, studentId, attendance }` | Mark attendance |
| `document:join` | `{ documentId, userId, userName }` | Join document session |
| `document:edit` | `{ documentId, userId, userName, changes, content }` | Edit document |
| `announcement:new` | `{ schoolId?, targetRole?, announcement }` | Publish announcement |

#### **Server → Client**

| Event | Payload | Description |
|-------|---------|-------------|
| `user:online` | `{ userId, userName, timestamp }` | User came online |
| `user:offline` | `{ userId, userName, timestamp }` | User went offline |
| `notification:new` | `RealTimeNotification` | New notification |
| `chat:new-message` | `ChatMessage` | New chat message |
| `chat:user-typing` | `{ userId, userName, isTyping }` | User typing status |
| `grade:new` | `GradeUpdate` | New grade published |
| `attendance:updated` | `AttendanceUpdate` | Attendance updated |
| `document:changes` | `DocumentChange` | Document edited |
| `announcement:published` | `Announcement` | New announcement |

---

## 🎯 Best Practices

### 1. **Connection Management**

Always clean up event listeners:
```typescript
useEffect(() => {
  const handler = (data) => { /* ... */ };
  realTimeService.on('event', handler);
  
  return () => {
    realTimeService.off('event', handler);
  };
}, []);
```

### 2. **Error Handling**

Handle connection failures gracefully:
```typescript
const { isConnected, reconnectAttempts } = useConnectionStatus();

if (!isConnected && reconnectAttempts >= 5) {
  showToast('Unable to connect. Please refresh.', 'error');
}
```

### 3. **Performance**

- Use room-based events to reduce unnecessary broadcasts
- Debounce frequent events (e.g., typing indicators)
- Clean up subscriptions when components unmount

### 4. **Security**

- Validate user permissions on the server
- Use authentication tokens for Socket.io connections
- Sanitize all user input before broadcasting

---

## 🧪 Testing

### Manual Testing

1. **Open Multiple Browser Windows**: Test real-time sync across different sessions
2. **Network Throttling**: Test reconnection behavior
3. **Multiple Users**: Simulate concurrent edits/actions

### Testing Checklist

- [ ] Notifications appear instantly
- [ ] Chat messages sync across clients
- [ ] Grades update in real-time for students
- [ ] Attendance updates immediately
- [ ] Collaborative editor shows multiple cursors
- [ ] Connection status indicators work
- [ ] Reconnection after disconnect works
- [ ] No memory leaks (check with React DevTools)

---

## 🐛 Troubleshooting

### Connection Issues

**Problem**: Client can't connect to server

**Solutions**:
- Ensure server is running on correct port (default 3001)
- Check CORS configuration
- Verify `VITE_SOCKET_URL` environment variable
- Check browser console for errors

### Events Not Received

**Problem**: Client not receiving real-time updates

**Solutions**:
- Verify user is registered: `realTimeService.registerUser(...)`
- Check event subscriptions are active
- Ensure server is emitting to correct rooms
- Check user permissions on server side

### Performance Issues

**Problem**: App slows down with many connections

**Solutions**:
- Use room-based events instead of broadcasting to all
- Implement rate limiting on server
- Debounce frequent events
- Clean up old event listeners

---

## 📊 Monitoring

### Server Metrics

Check server health:
```bash
curl http://localhost:3001/health
```

Response:
```json
{
  "status": "ok",
  "activeConnections": 42,
  "documentSessions": 5
}
```

### Client Status

Check connection status:
```typescript
const status = realTimeService.getConnectionStatus();
console.log(status); // { connected: true, reconnectAttempts: 0 }
```

---

## 🚀 Deployment

### Production Considerations

1. **Environment Variables**
   ```env
   # Production
   VITE_SOCKET_URL=https://api.yourschool.com
   PORT=3001
   CLIENT_URL=https://yourschool.com
   ```

2. **Server Scaling**
   - Use Redis adapter for multi-server Socket.io
   - Implement session affinity/sticky sessions
   - Use a load balancer with WebSocket support

3. **Security**
   - Enable HTTPS for WebSocket connections (wss://)
   - Implement authentication middleware
   - Rate limit connections and events
   - Validate all incoming data

4. **Monitoring**
   - Set up logging for all events
   - Monitor connection count and performance
   - Track error rates and disconnections

---

## 📚 Additional Resources

- [Socket.io Documentation](https://socket.io/docs/)
- [React Hooks Guide](https://react.dev/reference/react)
- [WebSocket Protocol](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)

---

## 🤝 Contributing

When adding new real-time features:

1. Define events in both server and client
2. Create corresponding React hooks
3. Add TypeScript interfaces for type safety
4. Document the feature in this guide
5. Add tests for the feature
6. Update the API reference

---

## 📝 License

This implementation is part of the School Management System project.

---

**Last Updated**: January 2025  
**Version**: 1.0.0
