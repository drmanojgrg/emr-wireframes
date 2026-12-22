# Claude Shortcut Read - Kent Hospital UR-PA System

*Quick reference guide for Claude AI to understand the Kent Hospital UR-PA system architecture and components*

## 🚀 Quick System Overview
**Healthcare UR-PA System** - Next.js app managing Utilization Review and Physician Advisor workflows for patient case reviews, appeals, and denials.

## 📂 Major Components Quick Reference

### 1. **Dashboard System** (`/src/components/dashboard/`)
```typescript
// Main router and container
Dashboard.tsx → Routes between all views
EnhancedDashboard.tsx → Primary metrics and patient list
URDashboard.tsx → Utilization Review specific dashboard
URPADashboard.tsx → Combined UR-PA overview
```
**Purpose**: Central navigation and metrics display
**Key Features**: Role-based views, real-time KPIs, patient lists

### 2. **Navigation System** (`/src/components/layout/`)
```typescript
EnhancedSidebar.tsx → Hierarchical navigation with expandable sections
Header.tsx → Top navigation and user context
```
**Purpose**: User navigation and layout management
**Key Features**: Role-based menus, expandable sections, breadcrumbs

### 3. **Task Management** (`/src/components/tasks/`)
```typescript
UnifiedTaskView.tsx → Consolidated task list across all types
TaskDetailView.tsx → Individual task management interface
```
**Purpose**: Task lifecycle management for UR and PA teams
**Key Features**: Task filtering, assignment, completion tracking

### 4. **Patient Management** (`/src/components/patient/`)
```typescript
PatientWorkspace.tsx → Comprehensive patient view
// Patient data, clinical criteria, alerts, notes
```
**Purpose**: Complete patient information and clinical decision support
**Key Features**: Demographics, clinical data, smart alerts, history

### 5. **Appeals & P2P System** (`/src/components/appeals/`, `/src/components/p2p/`)
```typescript
AppealsCRM.tsx → Appeals management interface
// P2P workflow components for peer-to-peer calls
```
**Purpose**: Appeals lifecycle and peer-to-peer call management
**Key Features**: P2P scheduling, outcome tracking, appeals workflow

### 6. **PA CRM System** (`/src/components/pa/`)
```typescript
PACRM.tsx → Main PA task management
P2PWorkflow.tsx → Peer-to-peer workflow
PAReportGenerator.tsx → Reporting and analytics
PatientSnapshotDisplay.tsx → Comprehensive patient view
```
**Purpose**: Physician Advisor workflow management
**Key Features**: Task outcomes, P2P calls, reporting, patient snapshots

### 7. **UR Workflow** (`/src/components/ur/`)
```typescript
URDailyWorkflow.tsx → Daily workflow management
// UR-specific task generation and patient screening
```
**Purpose**: Utilization Review team workflow
**Key Features**: Patient screening, task creation, documentation

### 8. **Reports & Analytics** (`/src/components/reports/`)
```typescript
ReportsView.tsx → Main reporting interface
ComprehensiveKPIGuide.tsx → KPI definitions and analytics
```
**Purpose**: Performance monitoring and regulatory reporting
**Key Features**: KPI tracking, custom reports, data visualization

## 🎯 User Roles Quick Reference

### UR (Utilization Review) - RN Team
- **Primary Components**: `ur/`, `tasks/`
- **Main Functions**: Patient screening, task generation, documentation review
- **Key Views**: `ur-daily-workflow`, `ur-work-queue`, `ur-dashboard`

### PA (Physician Advisor) - MD Team  
- **Primary Components**: `pa/`, `appeals/`, `p2p/`
- **Main Functions**: Clinical decisions, P2P calls, appeals management
- **Key Views**: `pa-daily-workflow`, `pa-work-queue`, `pa-dashboard`

### Hospital Administration
- **Primary Components**: `dashboard/`, `reports/`, `marketing/`
- **Main Functions**: Performance monitoring, KPI tracking, system oversight
- **Key Views**: `cmo-dashboard`, `reports`, `cohesive-kpi-dashboard`

## 🔀 View Types (DashboardView enum)
```typescript
// Hospital Management
'cmo-dashboard' → Hospital Clinical Metrics (Landing Page)

// UR Views
'ur-daily-workflow' → Daily workflow management
'ur-work-queue' → UR task queue
'ur-dashboard' → UR-specific dashboard

// PA Views  
'pa-daily-workflow' → PA daily workflow
'pa-work-queue' → PA task queue
'pa-dashboard' → PA-specific dashboard

// System Tools
'unified-tasks' → Cross-role task management
'patient-workspace' → Detailed patient views
'appeals-crm' → Appeals management
'reports' → Analytics and reporting
```

## 🔌 Integration Points

### External Systems
- **ADT Feed**: Real-time patient admissions/discharges
- **CM Mart**: Denial information and payer data
- **RevCycle**: Appeals tracking and financial outcomes
- **Epic EMR**: Clinical documentation and physician notes

### Data Flow Pattern
```
External APIs → Services → Context → Components → UI
```

## 📊 Key Data Types

### Core Entities
```typescript
Patient → Demographics, clinical data, payer info
Task → Type, status, assignment, due date
PAOutcome → Decision, notes, physician, timestamp
P2PActivity → Case details, payer rep, outcome
```

### Workflow States
```typescript
TaskStatus: 'ACTIVE' | 'COMPLETED' | 'P2P_PENDING' | 'APPEAL_PENDING'
TaskType: Secondary reviews, appeals, denials, P2P
PADecision: Clinical outcomes based on task type
```

## 🎨 UI Patterns

### Design System
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icon library
- **Responsive Grid**: Mobile-first approach
- **Healthcare Colors**: Professional, accessible palette

### Component Patterns
- **Modal Workflows**: Task detail views, patient workspaces
- **Tab Navigation**: Multi-section interfaces
- **Card Layouts**: Patient cards, metric cards, task cards
- **Action Buttons**: Role-specific actions, workflow progression

## 🔒 Security & Compliance

### HIPAA Compliance
- **Audit Trails**: Complete action logging
- **Role-Based Access**: UR vs PA vs Admin permissions
- **Data Encryption**: Protected health information security
- **Session Management**: Secure authentication handling

## 📈 Performance Features

### Optimization
- **Component Lazy Loading**: On-demand loading
- **Virtual Scrolling**: Large dataset handling
- **Caching Strategy**: Smart data caching
- **Real-time Updates**: Live synchronization

## 🛠️ Development Quick Start

### Key Files to Understand
1. `/src/components/dashboard/Dashboard.tsx` - Main router
3. `/src/types/dashboard.ts` - View definitions
4. `/src/types/pacrm.ts` - PA data structures

### Common Patterns
```typescript
// Component with TypeScript
interface ComponentProps {
  data: DataType;
  onAction: (action: ActionType) => void;
}

// Service call pattern
const { data, loading, error } = useServiceHook(params);

// Context usage
const { currentView, setCurrentView } = useContext(AppContext);
```

## 🔍 Debugging Tips

### Component Hierarchy
```
App → Dashboard → Sidebar + Main Content → Feature Components → UI Components
```

### State Management
- **Global State**: React Context for navigation, user auth
- **Local State**: Component useState/useReducer
- **Server State**: API data with custom hooks

### Common Issues
- **View Routing**: Check Dashboard.tsx switch statement
- **Navigation**: Verify EnhancedSidebar.tsx menu items
- **Data Flow**: Trace from service → context → component
- **Type Errors**: Check TypeScript interfaces in `/types/`

## 📚 Documentation References

### Architecture
- `/PA_CRM_IMPLEMENTATION_SUMMARY.md` - Complete PA system implementation
- `/INTEGRATION_GUIDE.md` - External system integration details
- `/PRODUCTION_READY_SUMMARY.md` - Deployment and production info

### Code Organization
- **Feature-based structure**: Components grouped by functionality
- **TypeScript everywhere**: Type safety throughout
- **Consistent naming**: Clear, descriptive conventions
- **Component composition**: Reusable, composable patterns

---

*This quick reference is designed to help Claude AI quickly understand the system architecture, component relationships, and development patterns for efficient assistance and code generation.*
