import React, { useState, useEffect, createContext } from 'react';
import './components/charts/chart-config'; // Import chart configuration
import { SystemUser, Announcement, Post, Story, Notification, UserRole, ImpersonationSession } from './types';
import Header from './components/Header';
import Login from './components/Login';
import FacebookStyleFeed from './components/FacebookStyleFeed';
import Dashboard from './components/Dashboard';
import RegistrationOperatorDashboard from './components/dashboard/RegistrationOperatorDashboard';
import ChatInterfaceEnhanced from './components/ChatInterfaceEnhanced';
import { ToastContainer, useToast, ToastType } from './components/Toast';
import { realTimeService, RealTimeNotification } from './services/realTimeService';
import { initializeFacebookSDK } from './utils/facebookSDK';

interface Action {
  id: string;
  type: string;
  description: string;
  timestamp: number;
  undo: () => void;
}

interface UndoContextType {
  addAction: (action: Omit<Action, 'id' | 'timestamp'>) => void;
  undo: () => void;
  canUndo: boolean;
  lastAction: string | null;
}

export const UndoContext = createContext<UndoContextType>({
  addAction: () => {},
  undo: () => {},
  canUndo: false,
  lastAction: null,
});

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

export const ToastContext = createContext<ToastContextType>({
  showToast: () => {},
});

enum View {
  PublicFeed,
  Login,
  Dashboard,
  RegistrationOperatorDashboard,
}

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'Welcome to the New Academic Year!',
    content: 'We are thrilled to welcome all new and returning students to the 2024-2025 academic year. Let\'s make it a year of success and growth!',
    imageUrl: 'https://picsum.photos/seed/school1/800/600',
    author: 'Ministry of Education',
    authorId: 'ministry-001',
    date: 'August 1, 2024',
    category: 'Announcement',
    reactions: [
      { userId: 'user-1', userName: 'Alice', type: 'love', timestamp: new Date() },
      { userId: 'user-2', userName: 'Bob', type: 'like', timestamp: new Date() },
      { userId: 'user-3', userName: 'Charlie', type: 'wow', timestamp: new Date() }
    ],
    comments: [
      {
        id: 'comment-1',
        postId: '1',
        userId: 'user-1',
        userName: 'Alice Johnson',
        content: 'So excited for the new year! 🎉',
        timestamp: new Date(Date.now() - 3600000),
        likes: ['user-2', 'user-3'],
        replies: []
      }
    ],
    shares: 12
  },
  {
    id: '2',
    title: 'Annual Science Fair Winners Announced',
    content: 'Congratulations to our brilliant young scientists who showcased amazing projects at this year\'s National Science Fair. The future is bright!',
    imageUrl: 'https://picsum.photos/seed/science2/800/600',
    author: 'Admin Office',
    authorId: 'admin-001',
    date: 'July 28, 2024',
    category: 'Event',
    reactions: [
      { userId: 'user-1', userName: 'Alice', type: 'wow', timestamp: new Date() },
      { userId: 'user-4', userName: 'David', type: 'like', timestamp: new Date() }
    ],
    comments: [],
    shares: 8
  },
];

const MOCK_STORIES: Story[] = [
  {
    id: 'story-1',
    userId: 'user-1',
    userName: 'Alice Johnson',
    mediaUrl: 'https://picsum.photos/400/700?random=1',
    mediaType: 'image',
    caption: 'Beautiful day at school! 🌞',
    createdAt: new Date(Date.now() - 3600000),
    expiresAt: new Date(Date.now() + 82800000),
    views: ['user-2', 'user-3'],
    isViewed: false
  },
  {
    id: 'story-2',
    userId: 'user-2',
    userName: 'Bob Smith',
    mediaUrl: 'https://picsum.photos/400/700?random=2',
    mediaType: 'image',
    caption: 'Lab experiment success! 🔬',
    createdAt: new Date(Date.now() - 7200000),
    expiresAt: new Date(Date.now() + 79200000),
    views: ['user-1'],
    isViewed: false
  },
];

const MOCK_NOTIFICATIONS: Notification[] = [
    { id: '1', message: 'New grade posted for Mathematics.', timestamp: '2 hours ago', isRead: false },
    { id: '2', message: 'Parent-Teacher meeting scheduled for tomorrow.', timestamp: '1 day ago', isRead: false },
    { id: '3', message: 'Welcome to EduSys!', timestamp: '3 days ago', isRead: true },
];

function App() {
  const [user, setUser] = useState<SystemUser | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.PublicFeed);
  const [announcements, setAnnouncements] = useState<Announcement[]>(MOCK_POSTS);
  const [stories, setStories] = useState<Story[]>(MOCK_STORIES);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [actionHistory, setActionHistory] = useState<Action[]>([]);
  const [impersonationSession, setImpersonationSession] = useState<ImpersonationSession | null>(null);
  const [isRealTimeConnected, setIsRealTimeConnected] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { toasts, showToast, closeToast } = useToast();
  
  // Initialize Facebook SDK
  useEffect(() => {
    initializeFacebookSDK()
      .then(() => {
        console.log('✅ Facebook SDK initialized');
      })
      .catch(err => {
        console.warn('⚠️ Facebook SDK initialization failed:', err);
      });
  }, []);
  
  // Initialize Socket.io connection on app mount
  useEffect(() => {
    // Connect to Socket.io server
    const serverUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';
    realTimeService.connect(serverUrl);

    // Listen for connection status
    const handleConnectionStatus = (status: { connected: boolean }) => {
      setIsRealTimeConnected(status.connected);
      if (status.connected) {
        showToast('✅ Connected to real-time server', 'success');
      } else {
        showToast('❌ Disconnected from real-time server', 'error');
      }
    };

    // Listen for real-time notifications
    const handleNewNotification = (notification: RealTimeNotification) => {
      const newNotification: Notification = {
        id: notification.id,
        message: notification.message,
        timestamp: notification.timestamp,
        isRead: false,
      };
      setNotifications(prev => [newNotification, ...prev]);
      showToast(notification.message, notification.type || 'info');
    };

    // Listen for announcements
    const handleAnnouncementPublished = (announcement: Announcement) => {
      setAnnouncements(prev => [announcement, ...prev]);
      showToast(`📢 New announcement: ${announcement.title}`, 'info');
    };

    // Subscribe to events
    realTimeService.on('connection:status', handleConnectionStatus);
    realTimeService.on('notification:new', handleNewNotification);
    realTimeService.on('announcement:published', handleAnnouncementPublished);

    // Cleanup on unmount
    return () => {
      realTimeService.off('connection:status', handleConnectionStatus);
      realTimeService.off('notification:new', handleNewNotification);
      realTimeService.off('announcement:published', handleAnnouncementPublished);
      realTimeService.disconnect();
    };
  }, [showToast]);

  // Register user when logged in
  useEffect(() => {
    if (user && isRealTimeConnected) {
      realTimeService.registerUser({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        schoolId: user.schoolId,
      });
      console.log('User registered with real-time server:', user.name);
    }
  }, [user, isRealTimeConnected]);

  const handleLogin = (loggedInUser: SystemUser) => {
    setUser(loggedInUser);
    setNotifications(MOCK_NOTIFICATIONS);
    
    // Register user with real-time service
    if (isRealTimeConnected) {
      realTimeService.registerUser({
        userId: loggedInUser.id,
        userName: loggedInUser.name,
        userRole: loggedInUser.role,
        schoolId: loggedInUser.schoolId,
      });
    }
    
    if (loggedInUser.role === UserRole.RegistrationOperator) {
      setCurrentView(View.RegistrationOperatorDashboard);
    } else {
      setCurrentView(View.Dashboard);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setImpersonationSession(null);
    setCurrentView(View.PublicFeed);
  };

  // Impersonation handlers
  const handleImpersonate = (targetUser: SystemUser, purpose?: string) => {
    // Allow Super Admin to impersonate anyone, School Admin to impersonate Teachers/Students/Parents
    if (user && (user.role === UserRole.SuperAdmin || user.role === UserRole.SchoolAdmin)) {
      const session: ImpersonationSession = {
        originalUser: user,
        impersonatedUser: targetUser,
        startedAt: new Date().toISOString(),
        purpose
      };
      setImpersonationSession(session);
      setUser(targetUser);
      setNotifications(MOCK_NOTIFICATIONS); // Reset notifications for impersonated user
      
      // Navigate to appropriate dashboard based on impersonated user's role
      if (targetUser.role === UserRole.RegistrationOperator) {
        setCurrentView(View.RegistrationOperatorDashboard);
      } else {
        setCurrentView(View.Dashboard);
      }

      // Log impersonation for audit
      console.log('Impersonation started:', {
        admin: session.originalUser.name,
        adminRole: session.originalUser.role,
        impersonatedUser: targetUser.name,
        impersonatedRole: targetUser.role,
        purpose,
        timestamp: session.startedAt
      });
    }
  };

  const handleStopImpersonation = () => {
    if (impersonationSession) {
      console.log('Impersonation ended:', {
        superAdmin: impersonationSession.originalUser.name,
        impersonatedUser: impersonationSession.impersonatedUser.name,
        duration: new Date().getTime() - new Date(impersonationSession.startedAt).getTime()
      });
      
      setUser(impersonationSession.originalUser);
      setImpersonationSession(null);
      setNotifications(MOCK_NOTIFICATIONS);
      setCurrentView(View.Dashboard);
    }
  };
  
  const handleAddAnnouncement = (announcement: Announcement) => {
    setAnnouncements([announcement, ...announcements]);
  };

  const handleUpdateAnnouncement = (updated: Announcement) => {
    setAnnouncements(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };
  
  // Story handlers
  const handleAddStory = (file: File, caption?: string) => {
    // Create a temporary URL for the uploaded file
    const mediaUrl = URL.createObjectURL(file);
    const mediaType = file.type.startsWith('image/') ? 'image' : 'video';
    
    const newStory: Story = {
      id: `story-${Date.now()}`,
      userId: user?.id || 'anonymous',
      userName: user?.name || 'Anonymous',
      mediaUrl,
      mediaType,
      caption,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 86400000), // 24 hours
      views: [],
      isViewed: false
    };
    
    setStories(prev => [newStory, ...prev]);
    showToast('Story added! It will expire in 24 hours.', 'success');
  };
  
  const handleSetNotifications = (newNotifications: Notification[]) => {
      setNotifications(newNotifications);
  };
  
  // Global Undo System
  const addAction = (action: Omit<Action, 'id' | 'timestamp'>) => {
    const newAction: Action = {
      ...action,
      id: `action-${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
    };
    setActionHistory(prev => [...prev.slice(-19), newAction]); // Keep last 20 actions
    
    // Show toast notification
    const undoNotification: Notification = {
      id: `undo-${newAction.id}`,
      message: `${action.description} - Undo available`,
      timestamp: 'Just now',
      isRead: false,
    };
    setNotifications(prev => [undoNotification, ...prev]);
    
    // Auto-remove undo notification after 10 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== undoNotification.id));
    }, 10000);
  };
  
  const performUndo = () => {
    if (actionHistory.length > 0) {
      const lastAction = actionHistory[actionHistory.length - 1];
      lastAction.undo();
      setActionHistory(prev => prev.slice(0, -1));
      
      const successNotification: Notification = {
        id: `undo-success-${Date.now()}`,
        message: `Undid: ${lastAction.description}`,
        timestamp: 'Just now',
        isRead: false,
      };
      setNotifications(prev => [successNotification, ...prev]);
    }
  };
  
  const undoContext: UndoContextType = {
    addAction,
    undo: performUndo,
    canUndo: actionHistory.length > 0,
    lastAction: actionHistory.length > 0 ? actionHistory[actionHistory.length - 1].description : null,
  };

  const showLogin = () => {
    setCurrentView(View.Login);
  };
  
  const showHome = () => {
    if (!user) {
      setCurrentView(View.PublicFeed);
    }
  }

  const renderView = () => {
    switch (currentView) {
      case View.Login:
        return <Login onLogin={handleLogin} />;
      case View.RegistrationOperatorDashboard:
        if (user && user.role === UserRole.RegistrationOperator) {
            return <RegistrationOperatorDashboard user={user} onLogout={handleLogout} />;
        }
        setCurrentView(View.Login);
        return <Login onLogin={handleLogin} />;
      case View.Dashboard:
        if (user) {
          return <Dashboard 
                    user={user} 
                    onLogout={handleLogout} 
                    onAddAnnouncement={handleAddAnnouncement}
                    onUpdateAnnouncement={handleUpdateAnnouncement}
                    onDeleteAnnouncement={handleDeleteAnnouncement}
                    onAddStory={handleAddStory}
                    announcements={announcements}
                    stories={stories}
                    notifications={notifications}
                    onSetNotifications={handleSetNotifications}
                    impersonationSession={impersonationSession}
                    onStopImpersonation={handleStopImpersonation}
                    onImpersonate={handleImpersonate}
                 />;
        }
        setCurrentView(View.Login);
        return <Login onLogin={handleLogin} />;
      case View.PublicFeed:
      default:
        return (
           <>
            <Header 
              user={user} 
              onLoginClick={showLogin} 
              onLogout={handleLogout}
              onHomeClick={showHome}
              notifications={notifications}
              onSetNotifications={handleSetNotifications}
            />
            <main>
              <FacebookStyleFeed 
                posts={announcements}
                stories={stories}
                currentUserId={user?.id}
                currentUserName={user?.name}
                currentUserRole={user?.role}
                onAddStory={handleAddStory}
              />
            </main>
            
            {/* Floating Chat Button */}
            {user && (
              <button
                onClick={() => setIsChatOpen(true)}
                className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-14 h-14 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all hover:scale-110"
                title="Open Chat"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
                  <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/>
                </svg>
              </button>
            )}
            
            {/* Enhanced Chat Interface */}
            {user && (
              <ChatInterfaceEnhanced
                isOpen={isChatOpen}
                onClose={() => setIsChatOpen(false)}
                user={user}
              />
            )}
           </>
        );
    }
  };

  return (
    <UndoContext.Provider value={undoContext}>
      <ToastContext.Provider value={{ showToast }}>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
          <ToastContainer toasts={toasts} onClose={closeToast} />
          {renderView()}
          
          {/* Global Undo Button */}
          {user && actionHistory.length > 0 && (
            <button
              onClick={performUndo}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-105"
              title={`Undo: ${actionHistory[actionHistory.length - 1].description}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
              <span className="hidden sm:inline">Undo</span>
              <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold bg-indigo-500 rounded-full">
                {actionHistory.length}
              </span>
            </button>
          )}
        </div>
      </ToastContext.Provider>
    </UndoContext.Provider>
  );
}

export default App;