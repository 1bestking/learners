# UI Component Examples

This document provides practical examples of using the design system components in your application.

## 📦 Table of Contents

- [Button](#button)
- [Card](#card)
- [Input](#input)
- [Badge](#badge)
- [Modal](#modal)
- [Tabs](#tabs)
- [Complete Examples](#complete-examples)

---

## Button

### Basic Usage

```tsx
import { Button } from './components/ui';

function MyComponent() {
  return (
    <div>
      {/* Primary button */}
      <Button variant="primary">Save Changes</Button>

      {/* Secondary button */}
      <Button variant="secondary">Cancel</Button>

      {/* Danger button */}
      <Button variant="danger">Delete</Button>

      {/* Success button */}
      <Button variant="success">Approve</Button>
    </div>
  );
}
```

### Button Sizes

```tsx
<Button size="sm">Small Button</Button>
<Button size="md">Medium Button</Button>
<Button size="lg">Large Button</Button>
```

### Loading State

```tsx
function SubmitForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    // ... perform async operation
    setLoading(false);
  };

  return (
    <Button loading={loading} onClick={handleSubmit}>
      Submit Form
    </Button>
  );
}
```

### With Icons

```tsx
import { TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

<Button variant="danger" leftIcon={<TrashIcon />}>
  Delete User
</Button>

<Button variant="primary" rightIcon={<PlusIcon />}>
  Add New
</Button>
```

### Full Width

```tsx
<Button variant="primary" fullWidth>
  Continue to Payment
</Button>
```

---

## Card

### Basic Card

```tsx
import { Card, CardHeader, CardBody, CardFooter, Button } from './components/ui';

function ProfileCard() {
  return (
    <Card>
      <CardHeader title="User Profile" subtitle="Manage your account settings" />
      <CardBody>
        <p>Your profile information goes here...</p>
      </CardBody>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Save</Button>
      </CardFooter>
    </Card>
  );
}
```

### Card Variants

```tsx
// Elevated card (default) - has shadow
<Card variant="elevated">
  <CardBody>Content with shadow</CardBody>
</Card>

// Outlined card - has border
<Card variant="outlined">
  <CardBody>Content with border</CardBody>
</Card>

// Filled card - has background color
<Card variant="filled">
  <CardBody>Content with background</CardBody>
</Card>
```

### Card with Custom Action

```tsx
<Card>
  <CardHeader 
    title="Recent Activity"
    action={
      <Button size="sm" variant="ghost">View All</Button>
    }
  />
  <CardBody>
    {/* Activity list */}
  </CardBody>
</Card>
```

### Hoverable Card

```tsx
<Card hoverable variant="outlined" onClick={() => console.log('Card clicked')}>
  <CardBody>
    <h3>Click me!</h3>
    <p>This card has a hover effect</p>
  </CardBody>
</Card>
```

---

## Input

### Basic Input

```tsx
import { Input } from './components/ui';

function LoginForm() {
  return (
    <div>
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        required
      />
      
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        required
      />
    </div>
  );
}
```

### Input with Validation

```tsx
function SignupForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validateEmail = (value: string) => {
    if (!value.includes('@')) {
      setError('Please enter a valid email');
      setSuccess('');
    } else {
      setError('');
      setSuccess('Email is valid!');
    }
  };

  return (
    <Input
      label="Email Address"
      type="email"
      value={email}
      onChange={(e) => {
        setEmail(e.target.value);
        validateEmail(e.target.value);
      }}
      error={error}
      success={success}
      helperText="We'll never share your email"
      required
    />
  );
}
```

### Input with Icons

```tsx
import { MagnifyingGlassIcon, UserIcon } from '@heroicons/react/24/outline';

<Input
  placeholder="Search..."
  leftIcon={<MagnifyingGlassIcon />}
/>

<Input
  label="Username"
  leftIcon={<UserIcon />}
/>
```

### Input Sizes

```tsx
<Input size="sm" placeholder="Small input" />
<Input size="md" placeholder="Medium input" />
<Input size="lg" placeholder="Large input" />
```

### Full Width Input

```tsx
<Input
  label="Full Name"
  placeholder="Enter your full name"
  fullWidth
/>
```

---

## Badge

### Basic Badges

```tsx
import { Badge } from './components/ui';

<Badge variant="primary">Primary</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Blocked</Badge>
<Badge variant="info">Info</Badge>
```

### Badge Sizes

```tsx
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

### Badge with Dot

```tsx
<Badge variant="success" dot>
  Online
</Badge>

<Badge variant="danger" dot dotPosition="right">
  Offline
</Badge>
```

### Badge with Icon

```tsx
import { CheckCircleIcon } from '@heroicons/react/24/solid';

<Badge variant="success" icon={<CheckCircleIcon />}>
  Verified
</Badge>
```

### Clickable Badge

```tsx
<Badge 
  variant="primary" 
  onClick={() => console.log('Badge clicked')}
>
  Click me
</Badge>
```

---

## Modal

### Basic Modal

```tsx
import { Modal, Button } from './components/ui';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Modal Title"
      >
        <p>Modal content goes here...</p>
      </Modal>
    </>
  );
}
```

### Modal with Footer

```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  footer={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleConfirm}>
        Confirm
      </Button>
    </>
  }
>
  <p>Are you sure you want to proceed?</p>
</Modal>
```

### Modal Sizes

```tsx
<Modal size="sm" {...props}>Small Modal</Modal>
<Modal size="md" {...props}>Medium Modal</Modal>
<Modal size="lg" {...props}>Large Modal</Modal>
<Modal size="xl" {...props}>Extra Large Modal</Modal>
<Modal size="full" {...props}>Full Screen Modal</Modal>
```

### Modal Without Close Button

```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  showCloseButton={false}
  closeOnOverlayClick={false}
  closeOnEsc={false}
>
  <p>This modal can only be closed programmatically</p>
</Modal>
```

---

## Tabs

### Basic Tabs

```tsx
import { Tabs } from './components/ui';

function MyComponent() {
  const tabs = [
    {
      id: 'profile',
      label: 'Profile',
      content: <div>Profile content</div>,
    },
    {
      id: 'settings',
      label: 'Settings',
      content: <div>Settings content</div>,
    },
    {
      id: 'billing',
      label: 'Billing',
      content: <div>Billing content</div>,
    },
  ];

  return <Tabs tabs={tabs} />;
}
```

### Controlled Tabs

```tsx
function MyComponent() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', content: <ProfileContent /> },
    { id: 'settings', label: 'Settings', content: <SettingsContent /> },
  ];

  return (
    <Tabs
      tabs={tabs}
      activeTab={activeTab}
      onChange={setActiveTab}
    />
  );
}
```

### Tabs with Icons and Badges

```tsx
import { UserIcon, CogIcon, BellIcon } from '@heroicons/react/24/outline';

const tabs = [
  {
    id: 'profile',
    label: 'Profile',
    icon: <UserIcon />,
    content: <ProfileContent />,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <CogIcon />,
    content: <SettingsContent />,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: <BellIcon />,
    badge: 5,
    content: <NotificationsContent />,
  },
];

<Tabs tabs={tabs} />
```

### Tab Variants

```tsx
// Underline tabs (default)
<Tabs variant="underline" tabs={tabs} />

// Pills tabs
<Tabs variant="pills" tabs={tabs} />

// Card tabs
<Tabs variant="cards" tabs={tabs} />
```

### Disabled Tab

```tsx
const tabs = [
  { id: '1', label: 'Active', content: <div>Content</div> },
  { id: '2', label: 'Disabled', content: <div>Content</div>, disabled: true },
];

<Tabs tabs={tabs} />
```

---

## Complete Examples

### User Profile Form

```tsx
import { Card, CardHeader, CardBody, CardFooter, Input, Button } from './components/ui';

function UserProfileForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Submit logic
    setLoading(false);
  };

  return (
    <Card variant="elevated">
      <CardHeader 
        title="Edit Profile" 
        subtitle="Update your personal information"
      />
      <form onSubmit={handleSubmit}>
        <CardBody>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              fullWidth
            />
            
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              fullWidth
            />
            
            <Input
              label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              helperText="Include country code"
              fullWidth
            />
          </div>
        </CardBody>
        
        <CardFooter>
          <Button variant="secondary" type="button">
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={loading}>
            Save Changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
```

### Dashboard with Stats Cards

```tsx
import { Card, CardBody, Badge } from './components/ui';

function DashboardStats() {
  const stats = [
    { label: 'Total Students', value: '1,234', change: '+12%', status: 'success' },
    { label: 'Active Teachers', value: '56', change: '+3%', status: 'success' },
    { label: 'Pending Tasks', value: '8', change: '-2', status: 'warning' },
    { label: 'System Health', value: '98%', change: '+1%', status: 'success' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-4)' }}>
      {stats.map((stat) => (
        <Card key={stat.label} variant="elevated" hoverable>
          <CardBody>
            <h4 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-2)' }}>
              {stat.label}
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
              <span style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)' }}>
                {stat.value}
              </span>
              <Badge variant={stat.status as any} size="sm">
                {stat.change}
              </Badge>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
```

### Settings Page with Tabs

```tsx
import { Tabs, Card, CardBody, Input, Button } from './components/ui';

function SettingsPage() {
  const tabs = [
    {
      id: 'general',
      label: 'General',
      content: (
        <Card>
          <CardBody>
            <Input label="School Name" defaultValue="My School" fullWidth />
            <Input label="Address" defaultValue="123 Main St" fullWidth />
          </CardBody>
        </Card>
      ),
    },
    {
      id: 'security',
      label: 'Security',
      content: (
        <Card>
          <CardBody>
            <Input label="Current Password" type="password" fullWidth />
            <Input label="New Password" type="password" fullWidth />
          </CardBody>
        </Card>
      ),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      badge: 3,
      content: (
        <Card>
          <CardBody>
            <p>Notification settings go here...</p>
          </CardBody>
        </Card>
      ),
    },
  ];

  return (
    <div>
      <h1>Settings</h1>
      <Tabs tabs={tabs} variant="pills" />
    </div>
  );
}
```

### Confirmation Dialog

```tsx
import { Modal, Button } from './components/ui';

function DeleteConfirmation() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    // Perform delete operation
    await deleteUser();
    setLoading(false);
    setIsOpen(false);
  };

  return (
    <>
      <Button variant="danger" onClick={() => setIsOpen(true)}>
        Delete User
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Deletion"
        size="sm"
        footer={
          <>
            <Button 
              variant="secondary" 
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={handleDelete}
              loading={loading}
            >
              Delete
            </Button>
          </>
        }
      >
        <p>Are you sure you want to delete this user? This action cannot be undone.</p>
      </Modal>
    </>
  );
}
```

---

## Best Practices

### 1. Use Semantic Variants

```tsx
// ✅ Good - semantic meaning
<Button variant="danger">Delete</Button>
<Badge variant="success">Active</Badge>

// ❌ Bad - non-semantic
<Button style={{ background: 'red' }}>Delete</Button>
```

### 2. Consistent Spacing

```tsx
// ✅ Good - using design tokens
<div style={{ padding: 'var(--spacing-4)', gap: 'var(--spacing-3)' }}>
  {/* content */}
</div>

// ❌ Bad - hard-coded values
<div style={{ padding: '16px', gap: '12px' }}>
  {/* content */}
</div>
```

### 3. Accessibility

```tsx
// ✅ Good - accessible
<Input label="Email" type="email" required />

// ❌ Bad - missing label
<input type="email" placeholder="Email" />
```

### 4. Loading States

```tsx
// ✅ Good - show loading state
<Button loading={isSubmitting} onClick={handleSubmit}>
  Submit
</Button>

// ❌ Bad - no feedback
<Button onClick={handleSubmit}>Submit</Button>
```

---

**Need more help?** Check the [Design System Guide](./DESIGN_SYSTEM_GUIDE.md) for detailed information about design tokens and styling.
