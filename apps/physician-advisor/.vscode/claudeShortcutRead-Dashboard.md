# Claude Shortcut Reference - Dashboard Components

## 🎯 Quick Component Overview

### Main Dashboard Components
- **Dashboard.tsx**: Central router and view controller
- **EnhancedDashboard.tsx**: Primary enhanced view with metrics
- **URDashboard.tsx**: Utilization Review specific dashboard
- **URPADashboard.tsx**: Combined UR-PA dashboard view

## 🔧 Component Architecture Quick Reference

### Dashboard.tsx
```typescript
// Location: /src/components/dashboard/Dashboard.tsx
// Purpose: Main routing and view management
// Key Props: { physicianId: string }

// Quick Navigation:
- Line 66: renderMainContent() - Main view router
- Line 99: PA views routing
- Line 124: System tools routing
- Line 17: All component imports

// View Types Handled:
- Hospital Management: 'cmo-dashboard'
- UR Views: 'ur-daily-workflow', 'ur-work-queue', 'ur-dashboard'
- PA Views: 'pa-daily-workflow', 'pa-work-queue', 'pa-dashboard'
- System Tools: 'unified-tasks', 'patient-workspace', 'reports'
```

### EnhancedDashboard.tsx
```typescript
// Location: /src/components/dashboard/EnhancedDashboard.tsx
// Purpose: Enhanced metrics dashboard with interactive views
// Key Features: Real-time KPIs, patient list, alerts

// Quick Navigation:
- Line 399: Header controls and timeframe selection
- Line 473: Metric cards grid
- Line 305: Workflow rail component
- Line 344: View switching logic

// Key State:
- activeView: 'overview' | 'patients' | 'workflow' | 'analytics'
- selectedTimeframe: '24h' | '7d' | '30d'
- loading states and metrics data
```

### URDashboard.tsx
```typescript
// Location: /src/components/dashboard/URDashboard.tsx
// Purpose: UR-specific dashboard with task management
// Key Features: Task filtering, patient cards, workflow management

// Quick Navigation:
- Line 550: Task type configuration and filtering
- Line 774: Action buttons (P2P Queue, Documentation, Analytics)
- Line 1066: Patient review cards section
- Line 443: AMS routing workflow

// Key Data Structures:
- selectedTaskType: Filter state for task types
- Patient review cards with clinical data
- Action buttons for workflow management
```

### URPADashboard.tsx
```typescript
// Location: /src/components/dashboard/URPADashboard.tsx
// Purpose: Combined UR-PA overview dashboard
// Key Features: Analytics cards, throughput metrics

// Quick Navigation:
- Line 70: Overview cards with metrics
- Line 242: Hospital throughput analytics
- Line 256: ED boarders and bed occupancy

// Key Metrics:
- Bed occupancy, Average LOS, ED boarders
- Analytics data with status indicators
- Gradient background styling
```

## 🚀 Quick Development Commands

### Adding New Dashboard View
1. Add to DashboardView type in `/src/types/dashboard.ts`
2. Import component in `/src/components/dashboard/Dashboard.tsx`
3. Add case in renderMainContent() switch statement


### Common Patterns
```typescript
// Metric Card Pattern
<MetricCard
  title="Metric Name"
  value={data.value}
  icon={<Icon className="w-5 h-5" />}
  color="blue"
  subtitle="Additional info"
/>

// Action Button Pattern
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
  <Icon className="h-4 w-4" />
  Action Name
</button>

// Patient Card Pattern
<div className="p-4 rounded-xl border-2 border-blue-300 bg-blue-50 hover:shadow-lg transition-all">
  {/* Patient info and actions */}
</div>
```

## 🎨 Styling Quick Reference

### Color Schemes
- **Blue**: Primary actions, info states
- **Green**: Success, completed states
- **Orange**: Warnings, pending states
- **Red**: Errors, urgent states
- **Purple**: Special actions, analytics

### Common Classes
```css
/* Card Styling */
.card-base: "bg-white rounded-lg shadow-sm border border-gray-200 p-6"
.card-hover: "hover:shadow-md transition-shadow"

/* Button Styling */
.btn-primary: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
.btn-secondary: "px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"

/* Status Badges */
.status-active: "bg-green-100 text-green-800"
.status-pending: "bg-yellow-100 text-yellow-800"
.status-urgent: "bg-red-100 text-red-800"
```

## 🔗 Component Dependencies

### Common Imports
```typescript
// Icons
import { BarChart3, FileText, Phone, Clock, User, AlertTriangle } from 'lucide-react';

// Types
import { DashboardView } from '@/types/dashboard';
import { Task, Patient } from '@/types';

// Components
import { MetricCard } from '@/components/ui/MetricCard';
import { PatientCard } from '@/components/patient/PatientCard';
```

### State Management
```typescript
// Common state patterns
const [activeView, setActiveView] = useState<string>('overview');
const [selectedTask, setSelectedTask] = useState<Task | null>(null);
const [loading, setLoading] = useState(false);
const [metrics, setMetrics] = useState<MetricsData | null>(null);
```

## 🐛 Common Issues & Solutions

### Performance Issues
- **Large patient lists**: Use virtual scrolling or pagination
- **Real-time updates**: Implement debouncing for frequent updates
- **Memory leaks**: Clean up subscriptions in useEffect cleanup

### Styling Issues
- **Responsive design**: Use Tailwind's responsive prefixes (md:, lg:)
- **Color consistency**: Use defined color palette from design system
- **Layout shifts**: Use fixed heights where possible

### Data Issues
- **Loading states**: Always handle loading, error, and empty states
- **Type safety**: Use TypeScript interfaces for all data structures
- **Error boundaries**: Wrap components in error boundaries for graceful failures

## 📱 Mobile Considerations

### Responsive Patterns
```typescript
// Grid responsiveness
"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Navigation responsiveness
"hidden md:block" // Hide on mobile
"block md:hidden" // Show only on mobile

// Text sizing
"text-sm md:text-base lg:text-lg"
```

This quick reference provides immediate access to the most important dashboard component information for efficient development and debugging.
