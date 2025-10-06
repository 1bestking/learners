# Design System Guide

## 🎨 Overview

This guide documents the complete design system for the School Management System, providing consistent UI/UX patterns, reusable components, and design tokens.

## 📚 Table of Contents

1. [Getting Started](#getting-started)
2. [Design Tokens](#design-tokens)
3. [Component Library](#component-library)
4. [Usage Examples](#usage-examples)
5. [Migration Guide](#migration-guide)
6. [Best Practices](#best-practices)

---

## 🚀 Getting Started

### Installation

The design system is already integrated into your project. To use it:

1. **Import global styles** in your `main.tsx` or `index.tsx`:

```typescript
import './styles/globals.css';
```

2. **Import design system tokens** when needed:

```typescript
import { designSystem, getColor, getSpacing } from './styles/design-system';
```

3. **Use UI components** from the component library:

```typescript
import { Button, Card, CardHeader, CardBody } from './components/ui';
```

---

## 🎨 Design Tokens

### Colors

Our color system is based on a comprehensive palette with semantic meanings:

#### Primary Colors
```typescript
// Usage in components
background: designSystem.colors.primary[500]
color: var(--color-primary-600)
```

**Shades**: 50, 100, 200, 300, 400, **500 (default)**, 600, 700, 800, 900

#### Semantic Colors
- **Success**: Green shades for positive actions
- **Warning**: Orange/Yellow shades for cautions
- **Danger**: Red shades for errors/destructive actions
- **Info**: Blue shades for informational content

#### Gray Scale
Used for text, borders, and backgrounds:
- **50-200**: Light backgrounds
- **300-500**: Borders and subtle text
- **600-900**: Text and dark backgrounds

#### Usage in CSS
```css
/* Use CSS variables */
.my-element {
  color: var(--color-text-primary);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-default);
}
```

#### Usage in TypeScript/React
```typescript
import { designSystem } from './styles/design-system';

const styles = {
  color: designSystem.colors.primary[600],
  background: designSystem.colors.gray[50],
};
```

### Typography

#### Font Families
- **Sans**: System font stack (default)
- **Mono**: Monospace for code

#### Font Sizes
```
xs:   12px (0.75rem)
sm:   14px (0.875rem)
base: 16px (1rem) - Default
lg:   18px (1.125rem)
xl:   20px (1.25rem)
2xl:  24px (1.5rem)
3xl:  30px (1.875rem)
4xl:  36px (2.25rem)
```

#### Font Weights
- **normal**: 400
- **medium**: 500
- **semibold**: 600 (headings)
- **bold**: 700

#### Usage
```css
.heading {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-semibold);
}

.body-text {
  font-size: var(--font-size-base);
  line-height: 1.5;
}
```

### Spacing

Based on a **4px grid system**:

```
0:  0px
1:  4px   (0.25rem)
2:  8px   (0.5rem)
3:  12px  (0.75rem)
4:  16px  (1rem) - Default
5:  20px  (1.25rem)
6:  24px  (1.5rem)
8:  32px  (2rem)
10: 40px  (2.5rem)
12: 48px  (3rem)
16: 64px  (4rem)
20: 80px  (5rem)
24: 96px  (6rem)
```

#### Usage
```css
.card {
  padding: var(--spacing-5);
  margin-bottom: var(--spacing-4);
  gap: var(--spacing-3);
}
```

### Border Radius

```
sm:   2px
base: 4px
md:   6px - Common for inputs
lg:   8px - Default for cards/buttons
xl:   12px
2xl:  16px
3xl:  24px
full: 9999px - Circular
```

### Shadows

```
none: No shadow
sm:   Subtle shadow
base: Default shadow (cards)
md:   Medium shadow
lg:   Large shadow (modals)
xl:   Extra large shadow
2xl:  Hero shadow
```

#### Usage
```css
.card {
  box-shadow: var(--shadow-base);
}

.modal {
  box-shadow: var(--shadow-xl);
}
```

### Transitions

```
fast:   150ms - Hover effects
base:   200ms - Default
slow:   300ms - Complex animations
slower: 500ms - Page transitions
```

---

## 📦 Component Library

### Button

A versatile button component with multiple variants and sizes.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger' \| 'ghost' \| 'link'` | `'primary'` | Button style variant |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| fullWidth | `boolean` | `false` | Full width button |
| loading | `boolean` | `false` | Show loading state |
| leftIcon | `ReactNode` | - | Icon before text |
| rightIcon | `ReactNode` | - | Icon after text |
| disabled | `boolean` | `false` | Disable button |

#### Examples

```tsx
import { Button } from './components/ui';

// Primary button
<Button variant="primary">Save Changes</Button>

// Loading state
<Button loading variant="primary">
  Submitting...
</Button>

// With icons
<Button 
  variant="danger" 
  leftIcon={<TrashIcon />}
>
  Delete
</Button>

// Full width
<Button variant="primary" fullWidth>
  Continue
</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Card

A container component for grouping related content.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| padding | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Card padding |
| variant | `'elevated' \| 'outlined' \| 'filled'` | `'elevated'` | Card style |
| hoverable | `boolean` | `false` | Hover effect |

#### Sub-components
- `CardHeader`: Title, subtitle, and action area
- `CardBody`: Main content area
- `CardFooter`: Action buttons area

#### Examples

```tsx
import { Card, CardHeader, CardBody, CardFooter, Button } from './components/ui';

// Basic card
<Card>
  <CardHeader title="User Profile" subtitle="Manage your account" />
  <CardBody>
    <p>Card content goes here</p>
  </CardBody>
  <CardFooter>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Save</Button>
  </CardFooter>
</Card>

// Hoverable card
<Card hoverable variant="outlined">
  <CardBody>
    <h3>Click me!</h3>
  </CardBody>
</Card>

// With custom action
<Card>
  <CardHeader 
    title="Settings"
    action={<Button size="sm">Edit</Button>}
  />
  <CardBody>
    Content here
  </CardBody>
</Card>
```

### Input (Coming Soon)

Form input component with validation support.

### Badge (Coming Soon)

Status indicators and labels.

### Modal (Coming Soon)

Dialog and modal windows.

### Tabs (Coming Soon)

Tab navigation component.

### Table (Coming Soon)

Data table with sorting and pagination.

---

## 💡 Usage Examples

### Example 1: Dashboard Card

```tsx
import { Card, CardHeader, CardBody, Button } from './components/ui';

function DashboardCard() {
  return (
    <Card variant="elevated" padding="lg">
      <CardHeader 
        title="Recent Activity"
        subtitle="Last 7 days"
        action={
          <Button size="sm" variant="ghost">
            View All
          </Button>
        }
      />
      <CardBody>
        {/* Activity list */}
      </CardBody>
    </Card>
  );
}
```

### Example 2: Form with Buttons

```tsx
import { Button } from './components/ui';

function UserForm() {
  const [loading, setLoading] = useState(false);

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      
      <div style={{ 
        display: 'flex', 
        gap: 'var(--spacing-3)', 
        marginTop: 'var(--spacing-6)' 
      }}>
        <Button variant="secondary" type="button">
          Cancel
        </Button>
        <Button 
          variant="primary" 
          type="submit"
          loading={loading}
        >
          Save User
        </Button>
      </div>
    </form>
  );
}
```

### Example 3: Using Design Tokens

```tsx
import { designSystem } from './styles/design-system';

function CustomComponent() {
  const containerStyle = {
    padding: designSystem.spacing[5],
    borderRadius: designSystem.borderRadius.lg,
    backgroundColor: designSystem.colors.gray[50],
    border: `1px solid ${designSystem.colors.border.default}`,
  };

  return (
    <div style={containerStyle}>
      <h3 style={{
        fontSize: designSystem.typography.fontSize['2xl'],
        fontWeight: designSystem.typography.fontWeight.semibold,
        marginBottom: designSystem.spacing[4],
      }}>
        Custom Styled Component
      </h3>
      <p>Content goes here</p>
    </div>
  );
}
```

---

## 🔄 Migration Guide

### Step 1: Import Global Styles

Add to your main entry file (`main.tsx` or `App.tsx`):

```typescript
import './styles/globals.css';
```

### Step 2: Replace Inline Styles

**Before:**
```tsx
<button style={{ 
  background: '#2563eb',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '6px'
}}>
  Click Me
</button>
```

**After:**
```tsx
import { Button } from './components/ui';

<Button variant="primary">Click Me</Button>
```

### Step 3: Replace Hard-coded Colors

**Before:**
```tsx
<div style={{ color: '#6b7280', marginBottom: '16px' }}>
  Some text
</div>
```

**After:**
```tsx
<div style={{ 
  color: 'var(--color-text-secondary)',
  marginBottom: 'var(--spacing-4)'
}}>
  Some text
</div>
```

### Step 4: Consolidate Card Styles

**Before:**
```tsx
<div style={{
  background: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
}}>
  Content
</div>
```

**After:**
```tsx
import { Card, CardBody } from './components/ui';

<Card>
  <CardBody>Content</CardBody>
</Card>
```

### Step 5: Update Component Styles

For components with inline `<style>` tags, convert to CSS modules or use design system tokens:

**Before:**
```tsx
<style>{`
  .my-button {
    background: #2563eb;
    padding: 10px 20px;
  }
`}</style>
```

**After:**
```tsx
<style>{`
  .my-button {
    background: var(--color-primary-600);
    padding: var(--spacing-2) var(--spacing-5);
  }
`}</style>
```

---

## ✅ Best Practices

### 1. Always Use Design Tokens

❌ **Bad:**
```tsx
<div style={{ color: '#6b7280', padding: '20px' }}>
```

✅ **Good:**
```tsx
<div style={{ 
  color: 'var(--color-text-secondary)', 
  padding: 'var(--spacing-5)' 
}}>
```

### 2. Use Component Library

❌ **Bad:**
```tsx
<button className="custom-button" onClick={handler}>
  Submit
</button>
```

✅ **Good:**
```tsx
<Button variant="primary" onClick={handler}>
  Submit
</Button>
```

### 3. Maintain Consistent Spacing

Use the spacing scale (4px grid):

✅ **Good:**
```css
.container {
  padding: var(--spacing-5); /* 20px */
  gap: var(--spacing-4); /* 16px */
  margin-bottom: var(--spacing-6); /* 24px */
}
```

### 4. Follow Typography Hierarchy

```tsx
// Headings
<h1 style={{ fontSize: 'var(--font-size-4xl)' }}>Page Title</h1>
<h2 style={{ fontSize: 'var(--font-size-3xl)' }}>Section Title</h2>
<h3 style={{ fontSize: 'var(--font-size-2xl)' }}>Subsection</h3>

// Body
<p style={{ fontSize: 'var(--font-size-base)' }}>Regular text</p>
<p style={{ fontSize: 'var(--font-size-sm)' }}>Helper text</p>
```

### 5. Use Semantic Colors

❌ **Bad:**
```tsx
<Button style={{ background: 'red' }}>Delete</Button>
```

✅ **Good:**
```tsx
<Button variant="danger">Delete</Button>
```

### 6. Leverage CSS Variables for Theming

```tsx
// Supports dark mode automatically
<div style={{
  background: 'var(--color-bg-primary)',
  color: 'var(--color-text-primary)',
}}>
  Content adapts to theme
</div>
```

### 7. Keep Shadows Consistent

```css
.card { box-shadow: var(--shadow-base); }
.modal { box-shadow: var(--shadow-xl); }
.dropdown { box-shadow: var(--shadow-lg); }
```

### 8. Use Proper Transitions

```css
.button {
  transition: all var(--transition-base);
}

.modal {
  transition: opacity var(--transition-slow);
}
```

---

## 📱 Responsive Design

### Breakpoints

```typescript
xs:  320px  // Mobile
sm:  640px  // Small tablets
md:  768px  // Tablets
lg:  1024px // Laptops
xl:  1280px // Desktops
2xl: 1536px // Large screens
```

### Usage

```css
/* Mobile first approach */
.container {
  padding: var(--spacing-4);
}

@media (min-width: 768px) {
  .container {
    padding: var(--spacing-6);
  }
}

@media (min-width: 1024px) {
  .container {
    padding: var(--spacing-8);
  }
}
```

---

## 🌙 Dark Mode Support

The design system includes dark mode support via CSS variables:

```tsx
// Toggle dark mode
document.documentElement.setAttribute('data-theme', 'dark');

// Toggle light mode
document.documentElement.setAttribute('data-theme', 'light');
```

All components using CSS variables will automatically adapt.

---

## 🧪 Testing Components

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from './components/ui';

test('renders button with text', () => {
  render(<Button>Click Me</Button>);
  expect(screen.getByText('Click Me')).toBeInTheDocument();
});

test('shows loading state', () => {
  render(<Button loading>Submit</Button>);
  expect(screen.getByRole('button')).toBeDisabled();
});
```

---

## 📖 Additional Resources

- [Design System Tokens](./styles/design-system.ts)
- [Global Styles](./styles/globals.css)
- [Component Library](./components/ui/)
- [Figma Design Files](#) (if available)

---

## 🆘 Support

For questions or issues:
1. Check this documentation
2. Review component examples
3. Contact the frontend team
4. Open an issue on GitHub

---

## 📝 Changelog

### Version 1.0.0 (Current)
- ✅ Design system tokens
- ✅ Global CSS variables
- ✅ Button component
- ✅ Card component
- ✅ Dark mode support
- 🔄 Input component (in progress)
- 🔄 Modal component (in progress)
- 🔄 Additional components (planned)

---

**Remember**: Consistency is key! Always use design system tokens and components for a cohesive user experience.
