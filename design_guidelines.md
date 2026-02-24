# Restic Backup Dashboard - Design Guidelines

## Design Approach

**Selected System**: shadcn/ui Design System with Modern Dashboard Patterns

**Justification**: This is a utility-focused, data-intensive application requiring clarity, efficiency, and professional polish. Following shadcn/ui conventions with Tailwind CSS provides a clean, accessible foundation while allowing customization for complex backup management workflows.

**Design Principles**:
- Clarity over decoration - every element serves a functional purpose
- Immediate feedback - real-time status updates and progress indicators
- Hierarchical information architecture - critical actions and status always visible
- Trust through transparency - detailed logs, error messages, and system state

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**:
- Background Base: 222 47% 11% (dark slate)
- Background Secondary: 217 33% 17% (slightly lighter slate)
- Background Accent: 215 28% 22% (card backgrounds)
- Text Primary: 213 31% 91% (off-white)
- Text Secondary: 215 20% 65% (muted text)
- Primary Action: 217 91% 60% (vibrant blue)
- Success: 142 71% 45% (green)
- Warning: 38 92% 50% (amber)
- Error: 0 84% 60% (red)
- Border: 215 28% 25% (subtle divisions)

**Light Mode**:
- Background Base: 0 0% 100% (white)
- Background Secondary: 210 20% 98% (light gray)
- Background Accent: 214 32% 95% (card backgrounds)
- Text Primary: 222 47% 11% (dark text)
- Text Secondary: 215 16% 47% (muted text)
- Maintain same action colors with adjusted saturation for visibility

**Status Colors**:
- Running: 217 91% 60% (blue pulse)
- Queued: 38 92% 50% (amber)
- Success: 142 71% 45% (green)
- Failed: 0 84% 60% (red)
- Idle: 215 20% 65% (gray)

### B. Typography

**Font Families**:
- Primary: 'Inter' (via Google Fonts) - all UI text
- Monospace: 'JetBrains Mono' - file paths, logs, cron expressions

**Hierarchy**:
- Dashboard Title: text-2xl font-semibold (24px)
- Section Headers: text-lg font-medium (18px)
- Card Titles: text-base font-medium (16px)
- Body Text: text-sm (14px)
- Labels/Metadata: text-xs text-muted-foreground (12px)
- Logs/Code: font-mono text-xs (12px)

### C. Layout System

**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, and 16 exclusively (e.g., p-4, gap-6, mb-8, px-12)

**Layout Structure**:
- Sidebar Navigation: Fixed w-64 with collapsible option to w-16 (icon-only)
- Main Content Area: flex-1 with max-w-7xl container, px-6 py-8
- Dashboard Grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- Content Cards: p-6 rounded-lg border bg-card

### D. Component Library

**Navigation**:
- Vertical sidebar with icon + label, active state with primary color accent and subtle background
- Top bar: breadcrumbs, search, notifications, theme toggle, user menu

**Dashboard Stats Cards**:
- Grid layout with large numerical values (text-3xl font-bold)
- Trend indicators with small charts (sparklines)
- Color-coded borders for status (2px left border)

**Repository Configuration Forms**:
- Grouped fieldsets with clear labels
- Inline validation with real-time feedback
- Credential inputs with show/hide toggle and security indicators
- Dropdown selectors for storage types (S3, B2, Local) with provider logos

**File/Folder Picker**:
- Tree view with expand/collapse chevrons
- Checkboxes for multi-select with indeterminate states
- Breadcrumb path display above tree
- Search filter with instant highlighting
- Selected items list with remove chips

**Backup Job Cards**:
- Horizontal layout: status icon | job name | progress bar | action buttons
- Expandable details section with logs in monospace
- Color-coded status badges (Running, Success, Failed, Queued)
- Timestamp and duration metadata

**Progress Indicators**:
- Linear progress bars with percentage text overlay
- Animated pulse effect for active jobs
- File count and size transferred below bar
- Estimated time remaining in muted text

**Modal Wizards**:
- Multi-step stepper header showing: Select Files → Choose Repo → Configure → Review
- Active step highlighted with primary color, completed steps with checkmark
- Previous/Next navigation with disabled states
- Summary review panel with edit icons for each section

**Snapshot History Browser**:
- Timeline view with date grouping
- Expandable file tree for each snapshot
- Restore button with confirmation dialog
- Prune options with retention policy preview

**Real-time Job Monitor**:
- Live updating table with status icons
- Tabs for: All | Running | Queued | Completed | Failed
- Log stream viewer with auto-scroll toggle
- Error details with suggested fixes in expandable panels

**Charts & Visualizations** (Recharts):
- Line chart: Backup trends over 7/30/90 days
- Bar chart: Storage usage by repository
- Donut chart: Backup health percentage
- Area chart: Files processed over time
- Consistent color scheme matching status colors

**Notification Settings**:
- Toggle cards for each notification type
- Input fields for webhook URLs, Discord/Slack tokens
- Test button to send sample notification
- Success/error toast feedback

**Buttons & Actions**:
- Primary: Solid fill with primary color
- Secondary: Outline with border
- Destructive: Red fill for dangerous actions
- Icon buttons: Ghost variant for supplementary actions
- Size variants: sm (compact), default, lg (prominent CTAs)

**Data Tables**:
- Striped rows in muted background
- Sortable column headers with arrow indicators
- Action column with icon buttons (View, Edit, Delete)
- Pagination with page size selector

**Toast Notifications**:
- Slide in from top-right
- Success (green), Error (red), Info (blue), Warning (amber)
- Dismiss button and auto-dismiss after 5 seconds
- Action buttons for contextual follow-up

### E. Animations

Use sparingly and purposefully:
- Progress bar fills: smooth linear transition
- Status changes: subtle fade with 200ms duration
- Modal open/close: scale and fade (150ms)
- Live job updates: gentle pulse on status icon (2s cycle)
- Toast entrance: slide-in with spring physics
- Tab switching: crossfade content (100ms)

## Dashboard-Specific Guidelines

**Layout Hierarchy**:
1. Top Stats Bar: 4 metric cards across (repositories, last backup, health %, total size)
2. Main Action Row: "New Backup" button, "Run All" button, notification settings icon
3. Active Jobs Panel: Real-time job cards with live progress
4. Charts Section: 2-column grid with backup trends and storage distribution
5. Recent Snapshots: Scrollable list with quick restore access

**Information Density**:
- Balance whitespace with data density - avoid cramping
- Use collapsible sections for detailed views
- Default to summary view, expand on demand
- Sticky headers for scrollable content

**Error Handling Visual Design**:
- Failed jobs: Red accent with error icon, expandable details
- Inline validation: Red border and message below field
- Empty states: Centered icon + heading + action button
- System errors: Full-page error with troubleshooting steps

**Responsive Breakpoints**:
- Mobile (< 768px): Stack all cards, hide sidebar, show hamburger menu
- Tablet (768-1024px): 2-column grids, collapsible sidebar
- Desktop (> 1024px): Full 4-column dashboard, expanded sidebar

**Dark Mode Implementation**:
- Consistent across all components including inputs
- Smooth toggle transition (200ms)
- Preserve user preference in localStorage
- Darker backgrounds for code/log areas (improved contrast)

This design system creates a professional, efficient dashboard that prioritizes functionality while maintaining modern aesthetics. Every element serves the core purpose: making backup management clear, accessible, and reliable.