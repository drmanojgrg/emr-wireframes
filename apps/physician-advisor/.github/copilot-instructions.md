#  UR-PA System - Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Context
This is a Next.js application for 's UR-PA (Utilization Review - Physician Advisor) system. The application manages the complete lifecycle of patient case reviews, appeals, and denials in a healthcare setting.

## Key System Components

### User Roles
- **UR (Utilization Review)**: RN team members who generate tasks
- **PA (Physician Advisor)**: MD team members who complete reviews and make medical decisions

### Task Types
1. **Secondary Reviews**: Patient status reviews, continued stay reviews, provider liability, P2P in queue
2. **Appeals and Denials**: Retrospective and concurrent denial reviews
3. **P2P (Peer-to-Peer)**: Direct physician communication for complex cases

### Technical Stack
- **Frontend**: Next.js 14+ with TypeScript, Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Functions)
- **UI Components**: Headless UI, Lucide React icons
- **Forms**: React Hook Form with Zod validation
- **Date Handling**: date-fns library

## Development Guidelines

### Code Style
- Use TypeScript for all new code
- Implement proper error handling and loading states
- Follow healthcare compliance and security best practices
- Use consistent naming conventions for medical terminology

### Component Structure
- Create reusable components for common UI patterns
- Implement proper data validation for medical data
- Use proper TypeScript interfaces for all medical entities
- Include comprehensive error boundaries

### Firebase Integration
- Use Firestore for real-time data synchronization
- Implement proper security rules for healthcare data
- Use Firebase Authentication for role-based access
- Consider HIPAA compliance requirements

### Medical Data Handling
- Implement proper PHI (Protected Health Information) handling
- Use proper medical coding standards (ICD-10, DRG)
- Ensure audit trails for all medical decisions
- Implement proper data retention policies

## Key Features to Implement
- Patient case lifecycle management
- Task assignment and completion workflows
- Real-time notifications and updates
- Comprehensive reporting and analytics
- Integration with hospital systems (ADT, CM Mart)
- Provider communication tools
- Appeals and denial management
