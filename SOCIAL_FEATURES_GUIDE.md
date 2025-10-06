# Social Features Guide - Facebook-Style Feed & Messenger Chat

This guide explains the new social features that have been added to your school management system, transforming it into a highly interactive and engaging platform.

## 🎉 Overview

Your application now includes:

1. **Facebook-Style Feed Page** with Stories, Reactions, and Comments
2. **Messenger-Style Chat Interface** with all modern messaging features
3. **Facebook SDK Integration** for story sharing and authentication

---

## 📱 Enhanced PublicFeed Component

### Features Added

#### 1. **Stories Bar**
- **Location**: Top of the feed page
- **Features**:
  - Create new stories with images or videos
  - View stories from other users
  - Auto-advancing story viewer with progress bars
  - 24-hour story expiration
  - View count tracking
  - Swipe/click navigation between stories
  - Keyboard shortcuts (Arrow keys, Escape)

**Usage**:
```tsx
import PublicFeed from './components/PublicFeed';
import { Story } from './types';

const stories: Story[] = [
  {
    id: 'story-1',
    userId: 'user-123',
    userName: 'John Doe',
    mediaUrl: 'https://example.com/story.jpg',
    mediaType: 'image',
    caption: 'My story!',
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 86400000), // 24 hours
    views: [],
    isViewed: false
  }
];

<PublicFeed
  posts={posts}
  stories={stories}
  currentUserId="user-123"
  currentUserName="John Doe"
  onAddStory={(file, caption) => {
    // Handle story upload
    console.log('Story file:', file);
  }}
/>
```

#### 2. **Facebook-Style Reactions**
- **6 Reaction Types**: Like 👍, Love ❤️, Haha 😂, Wow 😮, Sad 😢, Angry 😠
- **Features**:
  - Hover over Like button to show reaction picker
  - Click to toggle reactions
  - See reaction counts and breakdown
  - Animated reaction picker

#### 3. **Comments System**
- **Features**:
  - Add top-level comments
  - Reply to comments (nested replies)
  - Like comments
  - Real-time comment counts
  - User avatars
  - Timestamp display

#### 4. **Share Functionality**
- Click Share button to increment share count
- Can be extended to integrate with Facebook sharing

### Component Structure

```
PublicFeed/
├── StoriesBar component
├── Post reactions with ReactionPicker
├── CommentSection component
└── Enhanced post engagement stats
```

---

## 💬 ChatInterfaceEnhanced Component

### Features Overview

The new chat interface looks and feels exactly like Facebook Messenger!

#### 1. **Modern Layout**
- **Two-Column Design**:
  - Left: Conversation list (1/3 width)
  - Right: Active chat (2/3 width)
- **Search Functionality**: Search conversations by participant name
- **Tabs**: Switch between Inbox and Archived chats

#### 2. **Conversation List Features**
- Online/offline status indicators (green dot)
- Last message preview
- Unread message badges
- Timestamp of last message
- User avatars with gradient fallbacks

#### 3. **Chat Features**

##### Message Types
- Text messages
- Images (ready for implementation)
- Videos (ready for implementation)
- Files (ready for implementation)
- Stickers (ready for implementation)

##### Message Status Indicators
- **Sending**: Spinning loader
- **Sent**: Single checkmark ✓
- **Delivered**: Double checkmark ✓✓
- **Seen**: Blue double checkmark ✓✓

##### Interactive Features
- **Message Reactions**: Hover over messages to react with emojis (👍❤️😂😮😢😡)
- **Reply to Messages**: Click Reply button to quote a message
- **Typing Indicators**: Animated dots when someone is typing
- **Voice/Video Call Buttons**: UI ready in header (implementation pending)
- **File Upload**: Button ready for file sharing

##### Real-time Features
- WebSocket integration for instant messaging
- Typing status synchronization
- Message delivery notifications
- Online/offline status tracking

### Usage Example

```tsx
import ChatInterfaceEnhanced from './components/ChatInterfaceEnhanced';
import { SystemUser } from './types';

const user: SystemUser = {
  id: 'user-123',
  name: 'Jane Doe',
  email: 'jane@school.com',
  role: UserRole.Teacher,
  schoolId: 'school-001',
  createdAt: '2024-01-01'
};

<ChatInterfaceEnhanced
  isOpen={isChatOpen}
  onClose={() => setIsChatOpen(false)}
  user={user}
/>
```

---

## 🔗 Facebook SDK Integration

### Setup Instructions

1. **Create a Facebook App**:
   - Go to https://developers.facebook.com/
   - Create a new app
   - Get your App ID

2. **Configure the App**:
   - Open `utils/facebookSDK.ts`
   - Replace `YOUR_FACEBOOK_APP_ID` with your actual App ID
   
   ```typescript
   const FACEBOOK_APP_ID = '1234567890'; // Your App ID here
   ```

3. **Add Facebook SDK Script**:
   - Add this to your `index.html` before closing `</body>` tag:
   
   ```html
   <div id="fb-root"></div>
   ```

4. **Initialize SDK in Your App**:
   ```tsx
   import { initializeFacebookSDK } from './utils/facebookSDK';
   
   useEffect(() => {
     initializeFacebookSDK()
       .then(() => console.log('Facebook SDK initialized'))
       .catch(err => console.error('FB SDK error:', err));
   }, []);
   ```

### Available Functions

#### Authentication
```typescript
import { loginWithFacebook, getUserProfile, logoutFromFacebook } from './utils/facebookSDK';

// Login
const response = await loginWithFacebook(['public_profile', 'email']);
if (response.status === 'connected') {
  const profile = await getUserProfile();
  console.log('User:', profile);
}

// Logout
await logoutFromFacebook();
```

#### Story Sharing
```typescript
import { shareStoryWithFallback } from './utils/facebookSDK';

const result = await shareStoryWithFallback({
  mediaUrl: 'https://yourdomain.com/story-image.jpg',
  mediaType: 'image',
  caption: 'Check out this story!'
});

console.log(result.message); // Success or fallback message
```

#### Feed Sharing
```typescript
import { shareToFacebookFeed } from './utils/facebookSDK';

await shareToFacebookFeed(
  'https://yourdomain.com/post/123',
  'Great news from our school!'
);
```

---

## 🎨 Type Definitions

### New Types Added to `types.ts`

```typescript
// Stories
export interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  caption?: string;
  createdAt: Date;
  expiresAt: Date;
  views: string[];
  isViewed?: boolean;
}

// Reactions
export type ReactionType = 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';

export interface Reaction {
  userId: string;
  userName: string;
  type: ReactionType;
  timestamp: Date;
}

// Comments
export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: Date;
  likes: string[];
  replies?: Comment[];
}

// Enhanced Posts
export interface Post {
  // ... existing fields
  reactions?: Reaction[];
  comments?: Comment[];
  shares?: number;
  visibility?: 'public' | 'friends' | 'private';
}

// Enhanced Chat
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'seen';
export type MessageType = 'text' | 'image' | 'video' | 'audio' | 'file' | 'sticker';

export interface MessageReaction {
  emoji: string;
  userId: string;
  userName: string;
}

export interface ChatMessage {
  // ... existing fields
  status?: MessageStatus;
  type?: MessageType;
  reactions?: MessageReaction[];
  replyTo?: {
    id: string;
    text: string;
    sender: string;
  };
}
```

---

## 🎯 Component Files

### New Components Created

1. **`components/social/ReactionPicker.tsx`**
   - Animated reaction emoji picker
   - Hover tooltips
   - Click to select reactions

2. **`components/social/CommentSection.tsx`**
   - Full comment system
   - Nested replies
   - Like comments
   - Time formatting

3. **`components/social/StoriesBar.tsx`**
   - Horizontal scrolling story cards
   - Create story button
   - Story viewer integration

4. **`components/social/StoryViewer.tsx`**
   - Fullscreen story viewer
   - Auto-advancing with progress bars
   - Navigation controls
   - Keyboard shortcuts

5. **`components/ChatInterfaceEnhanced.tsx`**
   - Complete Messenger-style chat
   - All features included

6. **`utils/facebookSDK.ts`**
   - Facebook SDK integration
   - Authentication helpers
   - Sharing functions

---

## 🚀 Integration Guide

### Step 1: Update Your Feed Page

Replace your existing PublicFeed usage:

```tsx
// Before
<PublicFeed
  posts={posts}
  currentUserId={user.id}
  currentUserRole={user.role}
/>

// After
<PublicFeed
  posts={posts}
  stories={stories}
  currentUserId={user.id}
  currentUserName={user.name}
  currentUserRole={user.role}
  onAddStory={handleAddStory}
/>
```

### Step 2: Replace ChatInterface

```tsx
// Before
import ChatInterface from './components/ChatInterface';

// After
import ChatInterfaceEnhanced from './components/ChatInterfaceEnhanced';
```

### Step 3: Add Sample Data

```tsx
// Sample stories
const sampleStories: Story[] = [
  {
    id: 'story-1',
    userId: 'user-1',
    userName: 'Alice Johnson',
    mediaUrl: 'https://picsum.photos/400/700?random=1',
    mediaType: 'image',
    caption: 'Beautiful day at school!',
    createdAt: new Date(Date.now() - 3600000),
    expiresAt: new Date(Date.now() + 82800000),
    views: ['user-2', 'user-3'],
    isViewed: false
  }
];

// Sample posts with reactions
const samplePosts: Post[] = [
  {
    id: 'post-1',
    title: 'Welcome Back!',
    content: 'Welcome to the new school year!',
    author: 'Principal Smith',
    authorId: 'admin-1',
    date: '2024-01-15',
    category: 'Announcement',
    reactions: [
      { userId: 'user-1', userName: 'Alice', type: 'love', timestamp: new Date() },
      { userId: 'user-2', userName: 'Bob', type: 'like', timestamp: new Date() }
    ],
    comments: [
      {
        id: 'comment-1',
        postId: 'post-1',
        userId: 'user-1',
        userName: 'Alice Johnson',
        content: 'Excited for the new year!',
        timestamp: new Date(),
        likes: ['user-2'],
        replies: []
      }
    ],
    shares: 5
  }
];
```

---

## 🎨 Styling

All components use Tailwind CSS with:
- Dark mode support
- Responsive design
- Smooth animations
- Hover effects
- Modern gradients

### Key Classes Used
- `bg-primary-600` - Primary brand color
- `dark:bg-gray-800` - Dark mode backgrounds
- `rounded-full` - Circular elements
- `hover:scale-105` - Interactive scaling
- `transition-all` - Smooth transitions

---

## 🔧 Customization

### Colors
Modify primary colors in your Tailwind config:
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ... add more shades
          600: '#2563eb',
        }
      }
    }
  }
}
```

### Reaction Emojis
Customize reactions in `ReactionPicker.tsx`:
```tsx
const reactions = [
  { type: 'like', emoji: '👍', label: 'Like', color: 'text-blue-500' },
  { type: 'love', emoji: '❤️', label: 'Love', color: 'text-red-500' },
  // Add custom reactions here
];
```

---

## 📝 Best Practices

1. **Performance**:
   - Use React.memo for repeated components
   - Implement virtual scrolling for large lists
   - Lazy load images and videos

2. **Accessibility**:
   - All interactive elements have proper ARIA labels
   - Keyboard navigation supported
   - Screen reader friendly

3. **Security**:
   - Validate all user inputs
   - Sanitize content before display
   - Use HTTPS for Facebook SDK

4. **Mobile**:
   - All components are responsive
   - Touch-friendly interaction areas
   - Optimized for mobile performance

---

## 🐛 Troubleshooting

### Stories not showing
- Check if `stories` prop is passed to PublicFeed
- Verify story media URLs are accessible
- Check browser console for errors

### Chat not connecting
- Ensure WebSocket service is running
- Check realTimeService configuration
- Verify user authentication

### Facebook SDK errors
- Confirm App ID is correct
- Check Facebook App settings
- Verify domain is whitelisted

---

## 📚 Additional Resources

- [Facebook SDK Documentation](https://developers.facebook.com/docs/javascript)
- [React TypeScript Best Practices](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## 🎉 Next Steps

1. Test all features thoroughly
2. Add backend API endpoints for:
   - Story upload and storage
   - Reaction persistence
   - Comment database
3. Implement file upload for chat
4. Add video/voice call functionality
5. Set up Facebook App for production

---

## 📞 Support

For questions or issues:
1. Check the troubleshooting section
2. Review component documentation
3. Test with sample data first
4. Check browser console for errors

---

**Congratulations!** Your school management system now has world-class social features that rival Facebook and Messenger! 🎊
