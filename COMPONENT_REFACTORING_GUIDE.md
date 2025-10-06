# Component Refactoring Guide

This guide shows how to refactor existing components to use the new design system components and tokens.

## 🎯 Refactoring Strategy

### Before & After Examples

---

## 1. SecurityDashboard Refactoring

### **Before (Inline Styles)**

```tsx
// Old approach with inline styles
<div className="metric-card">
  <h3>Overall Risk Score</h3>
  <div className="risk-score low">15/100</div>
</div>

<button className="btn-primary" onClick={handleSetupMFA}>
  Enable MFA
</button>

<div className="modal-overlay">
  <div className="modal-content">
    <h3>Setup Multi-Factor Authentication</h3>
    {/* content */}
  </div>
</div>
```

### **After (Design System)**

```tsx
import { Card, CardHeader, CardBody, Button, Badge, Modal, Tabs, Input } from '../ui';

// Metrics with Cards
<Card variant="elevated" hoverable>
  <CardBody>
    <h4 style={{ 
      fontSize: 'var(--font-size-sm)', 
      color: 'var(--color-text-secondary)',
      marginBottom: 'var(--spacing-2)'
    }}>
      Overall Risk Score
    </h4>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
      <span style={{ 
        fontSize: 'var(--font-size-3xl)', 
        fontWeight: 'var(--font-weight-bold)' 
      }}>
        15/100
      </span>
      <Badge variant="success" size="sm">Low</Badge>
    </div>
  </CardBody>
</Card>

// Button with proper variant
<Button variant="primary" onClick={handleSetupMFA}>
  Enable MFA
</Button>

// Modal component
<Modal
  isOpen={showMFASetup}
  onClose={() => setShowMFASetup(false)}
  title="Setup Multi-Factor Authentication"
  size="md"
  footer={
    <>
      <Button variant="secondary" onClick={() => setShowMFASetup(false)}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleVerifyMFA}>
        Verify & Enable
      </Button>
    </>
  }
>
  {/* MFA setup content */}
</Modal>

// Tabs component
<Tabs
  tabs={[
    {
      id: 'mfa',
      label: '🔐 Multi-Factor Auth',
      content: <MFAContent />,
    },
    {
      id: 'ip',
      label: '🌐 IP Whitelist',
      content: <IPWhitelistContent />,
    },
    {
      id: 'sessions',
      label: '📱 Active Sessions',
      content: <SessionsContent />,
      badge: activeSessions.length,
    },
  ]}
  variant="underline"
/>
```

---

## 2. AdvancedAttendance Refactoring

### **Before**

```tsx
<div className="attendance-card">
  <h3>Attendance Method</h3>
  <select name="method">
    <option>Manual</option>
    <option>Biometric</option>
    <option>QR Code</option>
  </select>
</div>

<button className="scan-btn" onClick={handleScan}>
  Start Scanning
</button>

<div className="status-badge active">Active</div>
```

### **After**

```tsx
import { Card, CardHeader, CardBody, Button, Badge, Input, Modal } from '../ui';

<Card variant="elevated">
  <CardHeader title="Attendance Method" />
  <CardBody>
    {/* Note: Select component coming soon, use Input for now */}
    <Input
      label="Attendance Method"
      as="select"
      fullWidth
    >
      <option>Manual</option>
      <option>Biometric</option>
      <option>QR Code</option>
    </Input>
  </CardBody>
</Card>

<Button variant="primary" onClick={handleScan} fullWidth>
  Start Scanning
</Button>

<Badge variant="success" dot>Active</Badge>
```

---

## 3. Form Inputs Refactoring

### **Before**

```tsx
<div className="form-group">
  <label>Email Address *</label>
  <input
    type="email"
    name="email"
    placeholder="Enter email"
    required
  />
  {error && <span className="error">{error}</span>}
</div>
```

### **After**

```tsx
<Input
  label="Email Address"
  type="email"
  name="email"
  placeholder="Enter email"
  error={error}
  required
  fullWidth
/>
```

---

## 4. Data Tables Refactoring

### **Before**

```tsx
<table className="data-table">
  <thead>
    <tr>
      <th>IP Address</th>
      <th>Description</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {items.map((item) => (
      <tr key={item.id}>
        <td><code>{item.ipAddress}</code></td>
        <td>{item.description}</td>
        <td>
          <span className="status active">Active</span>
        </td>
        <td>
          <button className="btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
            Remove
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

### **After**

```tsx
import { DataTable } from '../ui';

<DataTable
  columns={[
    { key: 'ipAddress', label: 'IP Address', render: (val) => <code>{val}</code> },
    { key: 'description', label: 'Description' },
    { 
      key: 'status', 
      label: 'Status',
      render: (val) => <Badge variant={val === 'active' ? 'success' : 'secondary'}>{val}</Badge>
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, item) => (
        <Button 
          variant="danger" 
          size="sm" 
          onClick={() => handleDelete(item.id)}
        >
          Remove
        </Button>
      ),
    },
  ]}
  data={items}
/>
```

---

## 5. Status Badges Refactoring

### **Before**

```tsx
<span className="status active">Active</span>
<span className="status inactive">Inactive</span>
<span className="status pending">Pending</span>
<span className="status blocked">Blocked</span>
```

### **After**

```tsx
<Badge variant="success">Active</Badge>
<Badge variant="secondary">Inactive</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Blocked</Badge>
```

---

## 6. Metric Cards Refactoring

### **Before**

```tsx
<div className="metrics-grid">
  <div className="metric-card">
    <h3>Total Students</h3>
    <div className="metric-value">1,234</div>
    <div className="metric-change positive">+12%</div>
  </div>
</div>
```

### **After**

```tsx
<div style={{ 
  display: 'grid', 
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: 'var(--spacing-4)' 
}}>
  <Card variant="elevated" hoverable>
    <CardBody>
      <h4 style={{ 
        fontSize: 'var(--font-size-sm)', 
        color: 'var(--color-text-secondary)',
        marginBottom: 'var(--spacing-2)' 
      }}>
        Total Students
      </h4>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
        <span style={{ 
          fontSize: 'var(--font-size-3xl)', 
          fontWeight: 'var(--font-weight-bold)' 
        }}>
          1,234
        </span>
        <Badge variant="success" size="sm">+12%</Badge>
      </div>
    </CardBody>
  </Card>
</div>
```

---

## 7. Loading States Refactoring

### **Before**

```tsx
<button disabled={loading} onClick={handleSubmit}>
  {loading ? 'Loading...' : 'Submit'}
</button>
```

### **After**

```tsx
<Button loading={loading} onClick={handleSubmit}>
  Submit
</Button>
```

---

## 8. Color & Spacing Refactoring

### **Before (Hard-coded)**

```tsx
<div style={{
  padding: '20px',
  margin: '16px 0',
  background: '#f3f4f6',
  border: '1px solid #d1d5db',
  borderRadius: '8px',
  color: '#1f2937',
}}>
  Content
</div>
```

### **After (Design Tokens)**

```tsx
<div style={{
  padding: 'var(--spacing-5)',
  margin: 'var(--spacing-4) 0',
  background: 'var(--color-bg-secondary)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 'var(--border-radius-lg)',
  color: 'var(--color-text-primary)',
}}>
  Content
</div>
```

---

## 9. Toast Notifications Refactoring

### **Before**

```tsx
onShowToast('Success message', 'success');
```

### **After**

```tsx
import { useToast } from '../ui';

function MyComponent() {
  const { showToast } = useToast();
  
  const handleAction = async () => {
    try {
      // ... action
      showToast('Operation completed successfully!', 'success');
    } catch (error) {
      showToast('Operation failed', 'error');
    }
  };
}

// In App.tsx, wrap with ToastProvider:
import { ToastProvider } from './components/ui';

<ToastProvider>
  <App />
</ToastProvider>
```

---

## 10. Modal Dialogs Refactoring

### **Before**

```tsx
{showModal && (
  <div className="modal-overlay" onClick={handleClose}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h3>Confirm Action</h3>
        <button onClick={handleClose}>×</button>
      </div>
      <div className="modal-body">
        <p>Are you sure?</p>
      </div>
      <div className="modal-footer">
        <button onClick={handleClose}>Cancel</button>
        <button onClick={handleConfirm}>Confirm</button>
      </div>
    </div>
  </div>
)}
```

### **After**

```tsx
<Modal
  isOpen={showModal}
  onClose={handleClose}
  title="Confirm Action"
  size="sm"
  footer={
    <>
      <Button variant="secondary" onClick={handleClose}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleConfirm}>
        Confirm
      </Button>
    </>
  }
>
  <p>Are you sure?</p>
</Modal>
```

---

## ✅ Refactoring Checklist

When refactoring a component, follow this checklist:

### Step 1: Import Design System Components
```tsx
import { 
  Button, 
  Card, 
  CardHeader, 
  CardBody, 
  CardFooter,
  Input, 
  Badge, 
  Modal, 
  Tabs 
} from '../ui';
```

### Step 2: Replace Buttons
- [ ] Replace all `<button className="btn-*">` with `<Button variant="*">`
- [ ] Add loading states: `<Button loading={isLoading}>`
- [ ] Use appropriate variants: primary, secondary, danger, success

### Step 3: Replace Cards
- [ ] Replace `<div className="card">` with `<Card>`
- [ ] Use CardHeader, CardBody, CardFooter subcomponents
- [ ] Choose variant: elevated, outlined, filled

### Step 4: Replace Inputs
- [ ] Replace `<input>` with `<Input>`
- [ ] Add labels using the `label` prop
- [ ] Use `error` and `success` props for validation
- [ ] Add `helperText` for additional context

### Step 5: Replace Status Indicators
- [ ] Replace `<span className="status-*">` with `<Badge variant="*">`
- [ ] Use semantic variants: success, warning, danger, info

### Step 6: Replace Modals
- [ ] Replace custom modal HTML with `<Modal>`
- [ ] Use `footer` prop for action buttons
- [ ] Set appropriate `size`: sm, md, lg, xl, full

### Step 7: Replace Tabs
- [ ] Replace custom tab navigation with `<Tabs>`
- [ ] Choose variant: underline, pills, cards
- [ ] Add icons and badges as needed

### Step 8: Update Colors & Spacing
- [ ] Replace hex colors with CSS variables
- [ ] Replace pixel values with spacing tokens
- [ ] Use semantic color tokens: `--color-text-primary`, `--color-bg-secondary`

### Step 9: Add Loading States
- [ ] Use `<Button loading={...}>` for async actions
- [ ] Use `<Skeleton>` for loading placeholders

### Step 10: Test
- [ ] Test in light mode
- [ ] Test in dark mode
- [ ] Test responsive behavior (mobile, tablet, desktop)
- [ ] Verify accessibility (keyboard navigation, screen readers)

---

## 🎯 Quick Wins

Start with these easy refactorings:

1. **Replace all buttons** (5 minutes per component)
2. **Replace status badges** (2 minutes per component)
3. **Add loading states** (3 minutes per component)
4. **Update colors to CSS variables** (10 minutes per component)

---

## 📝 Component-Specific Guides

### SecurityDashboard Priority Tasks:
1. ✅ Replace metric cards with `<Card>` components
2. ✅ Replace tab navigation with `<Tabs>` component
3. ✅ Replace MFA setup modal with `<Modal>` component
4. ✅ Replace all buttons with `<Button>` components
5. ✅ Replace status badges with `<Badge>` components
6. ✅ Replace form inputs with `<Input>` components

### AdvancedAttendance Priority Tasks:
1. ✅ Replace attendance cards with `<Card>` components
2. ✅ Replace scan buttons with `<Button>` components
3. ✅ Replace status indicators with `<Badge>` components
4. ✅ Add loading states to async operations
5. ✅ Replace custom modals with `<Modal>` component

---

## 🚀 Next Steps

1. Start with SecurityDashboard (highest priority)
2. Move to AdvancedAttendance
3. Continue with other dashboard components
4. Update documentation as you go

---

## 💡 Tips

- **Don't refactor everything at once** - Do it incrementally
- **Test after each change** - Ensure nothing breaks
- **Keep the same functionality** - Only change the UI implementation
- **Use TypeScript** - Let type checking catch issues
- **Document custom patterns** - If you create reusable patterns, document them

---

**Happy refactoring!** 🎨✨
