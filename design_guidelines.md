# Design Guidelines: Inventory Management System

## Design Approach
**macOS-Inspired Minimal UI** - Following Apple's design language with glass morphism, subtle depth, and generous whitespace. This is a utility-focused application prioritizing clarity, efficiency, and accessibility for inventory managers and warehouse staff.

## Core Design Elements

### A. Typography
- **Font Stack**: System fonts (San Francisco fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- **Hierarchy**:
  - Page titles: text-2xl font-semibold
  - Section headers: text-lg font-medium
  - Body text: text-base
  - Helper text/labels: text-sm text-muted
  - Numeric data (KPIs, stock counts): font-mono for alignment

### B. Layout System
**Spacing Units**: Use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, space-y-8)

**Layout Structure**:
- Left sidebar: fixed width w-64, glass surface with backdrop blur
- Main content: max-w-7xl mx-auto with px-6 py-8
- Cards/panels: p-6 with rounded-2xl
- Form sections: space-y-6 for vertical rhythm
- Grid layouts: gap-4 for tight groupings, gap-6 for card grids

### C. Visual Style

**Glass Morphism Effect**:
- Background: `backdrop-blur-xl bg-white/70` (light) or `bg-gray-900/70` (dark)
- Borders: `border border-gray-200/50` (light) or `border-white/10` (dark)
- Shadows: `shadow-sm` for subtle elevation, `shadow-lg` for modals

**Surface Treatments**:
- Page background: bg-gray-50 (light) / bg-gray-950 (dark)
- Card/panel surfaces: glass effect with rounded-2xl
- Input fields: bg-white/50 with border-gray-300, rounded-xl, px-4 py-2.5
- Buttons: rounded-xl with px-6 py-2.5

**Color Applications** (no specific hex values):
- Primary actions: accent color
- Destructive actions: danger color
- Success states: success color
- Muted/disabled: muted color
- Low stock warnings: danger color with bg-danger/10
- Status badges: rounded-full px-3 py-1 text-xs with appropriate semantic colors

### D. Component Library

**Navigation Sidebar**:
- Glass surface with fixed positioning
- Profile section at top: avatar, name, role
- Navigation items: rounded-lg hover states, active state with accent background
- Spacing: py-2 between nav items, px-4 horizontal padding
- Logout at bottom with danger color on hover

**Dashboard KPI Cards**:
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6
- Each card: glass surface, p-6, rounded-2xl
- Layout: Icon (top-left), Label (text-sm muted), Value (text-3xl font-semibold mono)
- Warning indicators for low/out of stock items

**Data Tables**:
- Glass surface container with rounded-2xl overflow-hidden
- Table: divide-y with hover:bg-gray-50/50 on rows
- Headers: bg-gray-100/50 px-6 py-4 text-left text-sm font-medium
- Cells: px-6 py-4 whitespace-nowrap
- Action buttons: ghost style in final column

**Forms & Inputs**:
- Field groups: space-y-4
- Labels: text-sm font-medium mb-2 block
- Inputs: glass effect, rounded-xl, px-4 py-2.5, focus ring with accent color
- Validation messages: text-sm with danger color below input (mt-1)
- Helper text: text-sm muted below input
- SKU autocomplete: dropdown with glass surface, rounded-xl, shadow-lg

**Modals**:
- Overlay: bg-black/40 backdrop-blur-sm
- Container: glass surface, rounded-2xl, max-w-2xl, p-8
- Header: pb-4 border-b
- Footer: pt-6 border-t with action buttons flex justify-end gap-3

**Buttons**:
- Primary: accent background, white text, rounded-xl, px-6 py-2.5
- Secondary: glass surface with border, rounded-xl
- Danger: danger background for destructive actions
- Ghost: hover:bg-gray-100/50 for tertiary actions
- Icon buttons: p-2 rounded-lg

**Status Badges**:
- DRAFT: muted background
- WAITING: accent background with low opacity
- READY: success background with low opacity
- DONE: success background
- CANCELED: danger background with low opacity
- Style: rounded-full px-3 py-1 text-xs font-medium

**Filters Bar**:
- Horizontal layout: flex gap-4 items-center
- Filter inputs: compact style (py-2)
- Search: w-64 with search icon
- Dropdowns: min-w-[180px]

### E. Page-Specific Patterns

**Product List**:
- Search + filters at top
- Table with columns: SKU, Name, Category, UoM, Total Stock, Low Stock Alert
- Row click navigates to detail view
- "Add Product" button (primary accent) top-right

**Document Forms (Receipts/Deliveries/Transfers)**:
- Two-column layout: Document info (left) + Items table (right on desktop, stacked on mobile)
- Items: add row button, autocomplete SKU, quantity input, remove button per row
- Summary panel: glass surface showing total items, stock impact preview
- Action buttons: Save Draft (secondary), Validate (primary accent)

**Move History**:
- Timeline-style layout with date grouping
- Each entry: product name, from/to locations, quantity change (+/-), reason, timestamp
- Color coding: positive changes (success), negative (muted), adjustments (accent)

## Accessibility
- Focus outlines: ring-2 ring-accent ring-offset-2
- Keyboard navigation: all interactive elements focusable with logical tab order
- ARIA labels on all icon-only buttons
- Color contrast: meet WCAG AA standards
- Form validation: announce errors to screen readers

## Responsive Behavior
- Sidebar: collapsible to icon-only on mobile (< md breakpoint)
- Tables: horizontal scroll on mobile with sticky first column
- KPI grid: 1 column mobile, 2 tablet, 5 desktop
- Forms: single column on mobile, two-column on desktop (lg:)

## Images
No hero images required. This is a data-focused application. Use icons from Heroicons (outline style for nav, solid for actions) via CDN.