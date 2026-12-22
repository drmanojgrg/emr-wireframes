#  UR-PA System

A demonstration project showcasing utilization review and physician advisor workflow management, built with Next.js and Firebase.

## About This Project

This is a portfolio/demonstration project created by **Dr. Manoj Gurung** and **Dr. Yayra Musabek**, physician advisors with expertise in:

- Utilization Review (UR)
- Physician Advisor (PA) workflows
- Appeals and Denial Management
- Revenue Cycle Management (RCM)
- Clinical documentation and compliance

## Purpose

This project demonstrates our understanding of healthcare workflows and technical capabilities in designing efficient clinical systems. It showcases:

- Comprehensive UR-PA workflow designs
- Clinical decision support concepts
- Revenue cycle optimization approaches
- Integration patterns for hospital systems

## Overview

The system manages the lifecycle of patient case reviews, appeals, and denials in a healthcare setting, serving two primary user types:

- **UR (Utilization Review)**: RN team members who generate tasks
- **PA (Physician Advisor)**: MD team members who complete reviews and make medical decisions

## 🎯 Key PA Performance Metrics

The system tracks and optimizes 5 critical metrics that define a high-performing PA program:

### 1. Observation Rate
- **Target**: ≤20% of total discharges
- **Current**: 19.3% (excellent performance)
- **Impact**: Lower unnecessary observation = higher revenue + better patient outcomes

### 2. Level of Care Denial Rate and Overturn Rate
- **Denial Rate Target**: Declining annually (~10-12%)
- **Overturn Rate Target**: ≥40-50%
- **Current P2P Success**: 56.8% (exceeds target)
- **Impact**: Measures effectiveness of initial reviews and appeal strength

### 3. Inpatient Length of Stay (LOS) vs. Geometric Mean LOS (GmLOS)
- **Target**: GmLOS Index ≤1.0 while maintaining case mix integrity
- **Current**: 0.87 (excellent - 3.50 actual vs. 4.0 expected)
- **Impact**: Shows care efficiency vs. expected norms

### 4. Case Mix Index (CMI)
- **Target**: Consistent or increasing trend (~1.32)
- **Current**: 1.26 (strong documentation and acuity capture)
- **Impact**: Indicates documentation and acuity capture quality

### 5. Peer-to-Peer (P2P) Success Rate
- **Target**: ≥40% success rate
- **Current**: 56.8% (exceeds target)
- **Impact**: Demonstrates PA effectiveness in real-time denial defense

## 📊 Comprehensive Hospital Data

### Mock Data Generation
The system includes realistic data for a **250-bed hospital** with:

- **19,374 Patients** - Full year of admissions with seasonal variations
- **1,993 Tasks** - All PA review types with realistic workflows
- **757 P2P Activity Logs** - Detailed peer-to-peer outcomes
- **1,654 PA Notes** - Versioned documentation with audit trails
- **1,993 Clinical Criteria** - InterQual/MCG assessments

### Data Characteristics
- **Realistic Payer Mix**: Medicare 45%, Medicaid 25%, Commercial 30%
- **Seasonal Patterns**: Winter respiratory conditions, summer decreases
- **15 Common Diagnoses** with accurate DRG codes and LOS patterns
- **Payer-Specific Denial Rates**: Medicare 8%, Medicaid 15%, Commercial 9-14%

## 🖥️ Admin Dashboard Components

### Core Dashboard Widgets

#### Observation Patients (Blitz Report)
- 🟡 Current OBS patients with planned discharge today
- 🔴 OBS patients with expected stay >48h (click for filtered list)
- Real-time billing fact table with rolling 30-day data

#### Key Performance Indicators
- **Observation Rate**: Rolling 30-day, target <20%
- **Initial Denial Rate**: By payer breakdown from CM denial mart
- **P2P Overturn %**: Subcategories by payer & PA, target ≥60%
- **Appeal Overturn %**: From appeal-letter service, target ≥70%

#### Task Queue Management
- **SLA-Based Sorting**: Oldest tasks first
- **Real-time Updates**: From task_engine.task
- **Workload Distribution**: Balanced PA assignment


#### Header Information
- **Patient Identifiers**: FIN • MRN • Name • DOB • Billing Status
- **Length of Stay**: Days since admit with trend analysis
- **Clinical Criteria**: IQ/MCG diagnosis with Met/Borderline/Not Met status
- **Payer Information**: Plan + contract flags from CM mart
- **30-Day Readmit**: Yes/No with prior DRG history
- **Active Problem List**: CHF • Sepsis • Opioids etc. from CDI feed

#### Smart Alerts Logic
```sql
CASE
  WHEN status='OBS' AND los_days>2 THEN 'REASSESS'
  WHEN status='IP' AND los_days<2 AND iq_met='No' THEN 'CODE44_SUGGEST'
  WHEN readmit_30d='Y' THEN 'DENIAL_RISK'
END
```

#### Action Rail
- **Auto-Rendered Buttons**: From Task Finite State Machine (FSM)
- **Context-Aware Actions**: Based on current task state
- **Workflow Progression**: Guided task completion

## � Medicare Inpatient Only List Integration

### Automatic IPO Compliance Checking
The system includes a comprehensive Medicare Inpatient Only List (IPO) checker that automatically detects when surgical procedures require inpatient admission per CMS guidelines.

#### Key Features
- **Real-time Detection**: Automatic checking of CPT codes against Medicare IPO database
- **Visual Alerts**: Clear indicators for procedures requiring inpatient status
- **Compliance Guidance**: Actionable recommendations for clinical staff
- **94 IPO Procedures**: Complete database across 9 medical specialties

#### Integration Points
- **Surgical Prior Authorization**: Embedded in clinical workflow
- **Case Management**: Visual IPO indicators in case lists
- **Alert System**: Critical alerts for observation status violations
- **Documentation Support**: Required compliance checklists

### IPO Database Coverage
| Specialty | Procedures | Examples |
|-----------|------------|----------|
| Cardiac Surgery | 6 | CABG, Valve Replacement |
| Orthopedic Surgery | 4 | Total Knee/Hip Replacement |
| Spinal Surgery | 2 | Lumbar Fusion, Interbody Fusion |
| Neurosurgery | 2 | Craniotomy, Hematoma Evacuation |
| Vascular Surgery | 2 | Carotid Endarterectomy |
| Bariatric Surgery | 2 | Gastric Bypass, Sleeve Gastrectomy |
| General Surgery | 1 | Whipple Procedure |
| Transplant Surgery | 2 | Kidney, Liver Transplant |
| Thoracic Surgery | 2 | Lobectomy, Pneumonectomy |

## �🔄 Work Types & Finite State Machines

### Inpatient Status Review FSM
**Triggers**: IP stay failing Day-0 IQ/MCG OR LOS <48h
**States**: NEW → KEEP_IP/RAPID_RECOVERY/DOWNGRADE/CODE44 → CLOSED
**Key Actions**: 
- Keep IP • Rapid Recovery • Downgrade • Code 44 form
- Provider liability letter generation

### Observation Status FSM  
**Triggers**: OBS flagged (LOS >48h or IQ now met)
**States**: NEW → UPGRADE_IP/KEEP_OBS → CLOSED
**Key Actions**:
- 🔼 Convert to IP • ✅ Keep OBS

### Denial FSM (Status + Readmission)
**Triggers**: UR loads denial into queue
**States**: NEW_DENIAL → P2P_REQUESTED → P2P_OUTCOME/NEXT_LEVEL → CLOSED
**Key Actions**:
- ✅ Accept • 📞 Initiate P2P • ✉ 2nd-Level Letter
- IRO/JOC external review support

## 📋 Data Model - case_master

### Core Patient Case Fields
| Column | Type | Business Rule |
|--------|------|---------------|
| fin_id | VARCHAR | Primary key from Hospital Billing |
| status_history | VARCHAR | e.g., IP→OBS, OBS |
| length_of_stay | INT | DATEDIFF(CURRENT_DATE, admit_ts) nightly |
| insurance_plan | VARCHAR | Normalized short name |
| denial_type | ENUM | CONCURRENT / RETRO / READMISSION / — |
| denial_reason_category | ENUM | 'CLINICAL' or 'ADMIN'; auto-mapped from CARC codes |
| p2p_initiated | BOOL | TRUE when PA clicks Initiate P2P |
| p2p_outcome | ENUM | APPROVED, DENIED, PENDING, — |
| level2_outcome | ENUM | Same value set |
| iro_joc_outcome | ENUM | Same value set |
| pa_final_status | ENUM | PA-expected IP or OBS |
| claim_final_status | ENUM | PAID, APPROVED_PENDING_PAY, DENIED, PENDING_REBILL |
| revenue_allowed | DECIMAL | Populated when 835 posts |
| payment_model | ENUM | DRG, PER_DIEM, CAPITATION, SPLIT |

### Sample Case Data
| FIN | Pt | Status Hist | LOS | Payer | Denial Type | P2P | P2P Outcome | Appeal | Claim Status | $ Remit |
|-----|----|-----------|----|-------|-------------|-----|-------------|--------|--------------|---------|
| FA1232144214 | RH | OBS→IP | 7 | BCBS | RETRO | Y | DENIED | APPROVED | PAID | 7,800 |
| 0120374123 | RI | IP | 5 | UHC Sr | RETRO | Y | APPROVED | — | PAID | 5,000 |
| 123PIOY423 | MG | OBS→IP | 9 | Blue Chip | READMISSION | Y | DENIED | DENIED | PAID | 1,100 |
| 1234125120 | HG | IP | 4 | FFS Med | — | — | — | — | PAID | 3,600 |
| 1232134124 | GT | OBS→IP | 3 | BCBS | CONCURRENT | Y | APPROVED | — | APPROVED_PENDING_PAY | — |

## 🚨 Reconciliation Rules - RCM Red-Flag Alerts

### Automated Alert System
| Alert Code | Trigger Logic | RCM Action |
|------------|---------------|------------|
| UNPAID_APPROVAL | claim_final_status = APPROVED_PENDING_PAY AND no 835/EFT within 14 days | Escalate to payer remit desk |
| CAPITATION_ERROR | 835 shows $0 with CARC 24 BUT payment_model ≠ CAPITATION | Correct payer capitation flag |
| PARTIAL_PAID | 835 denies ≥1 service line while others paid | Create variance task |
| DISCREPANT_DENIAL | Remit DENIED AND p2p_outcome = APPROVED | Reopen claim with overturn letter |
| TIMELY_FILING_AT_RISK | Claim age ≥60 days AND status PENDING_REBILL | Expedite corrected claim |
| COB_PENDING | Payer returns CARC 22 (coverage order) | Contact patient for insurance order |

## 📈 Data Marts & Integration

### Terminology - "mart"
In data-warehouse architecture, a data mart is a curated, domain-specific slice optimized for reporting:

- **CM denial mart** ⇒ Case-management denial facts pre-aggregated by payer/date
- **denial_event mart** ⇒ Flattened view with latest outcome per FIN  
- **Claims mart** ⇒ Header-level claims history with DRGs and readmission flags
- **Billing fact table** ⇒ Real-time observation status with discharge planning

## 🔍 P2P Activity Snapshot (Last 48h)

Tracks all peer-to-peer communications with detailed outcomes:
- **Case ID Format**: YYYYMMDD-### (e.g., 20240315-001)
- **Outcome Tracking**: IP_APPROVED, OBS_UPHELD, OVERTURNED, DENIED_NEXT_LEVEL
- **Physician Availability**: Real-time scheduling and callback tracking
- **Success Metrics**: By payer, by PA, trending analysis

## 📚 Glossary - Key Terms for PAs

| Term | Definition |
|------|------------|
| **PA (Physician Advisor)** | Doctor who reviews utilization, status, and medical-necessity appeals |
| **UR (Utilization Review)** | RN/analyst team that screens cases against InterQual/MCG and payer rules |
| **RCM (Revenue Cycle Management)** | Billing + follow-up group that converts clinical work into paid claims |
| **IP / OBS** | Inpatient vs Observation billing status |
| **IQ / MCG** | InterQual or MCG—industry clinical-criteria engines |
| **P2P (Peer-to-Peer)** | Phone review between hospital MD and payer MD |
| **Code 44** | CMS rule to change IP → OBS pre-bill (Medicare required) |
| **Provider Liability Letter** | CMS-required notice for non-medically necessary IP stays |
| **DRG** | Diagnosis Related Group—grouping used for IP payment |
| **835 (Remit)** | HIPAA electronic remittance file with payment/denial codes |
| **FSM** | Finite-State Machine that drives workflow button logic |

## Task Types and Workflows

### Secondary Review Task Types

#### Task Type 1: Level of Care/Patient Class Review
**PA Outcomes:**
- Inpatient
- Observation
- Downgrade to Observation and Code 44
- Administrative Necessary Days
- Unable to determine - keep the current level of care and follow up
  - Evening
  - Tomorrow

#### Task Type 2: Continued Stay Review
**PA Outcomes:**
- Continued stay appropriate
- Continued stay not appropriate
- Administrative Necessary Days
- IP psych-boarding
- 20-day certification

#### Task Type 3: Provider Liability Review
**PA Outcomes:**
- Accept provider liability
- No provider liability
- Additional requested data for provider liability process

**Special Functionality:**
- If "Accept provider liability" is selected, the Provider Liability Letter section opens with a template
- Data integration with Kent Provider Communication Portal

### Appeals and Denials Review

#### Denial Categorization
- **Concurrent** (patient in-house) vs **Retrospective** (patient discharged)
- **Denial Reasons** (auto-populated from CM data):
  - Delay in discharge
  - Level of care
  - Lack of clinical documentation
  - Readmission
  - Lack/late notification
  - No prior authorization
  - Others

#### Example Case Data
```
Retro denial
Denial reason: delay in discharge
Denial days: 5
```

**PA Outcomes:**
- Accept Denial
- Initiate P2P
- Next-level appeal

#### P2P (Peer-to-Peer) Workflow

When P2P boolean is true, the following options appear:

**P2P-in-queue Task Outcomes:**
- P2P completed and denial overturned
- Partial Denial Overturned (with days specification)
- Denial Upheld - recommend formal appeal
- Denial upheld - Accept observation
- Denial upheld - Write-off
- Option to add specific insurance's Medical Director's name

**P2P Not Completed Reasons:**
- Attending physician did not complete the peer-to-peer
- RN accepts the alternate level of care/write-off per standard work
- No callback

**Important Notes:**
- UR-CM team handles P2P outcomes for Concurrent denials
- Physician advisor handles outcomes for retrodenials in this CRM
- Appeals data integration with RevCycle space

## Core CRM Components

### Essential UI Elements for All PA Tasks

#### UR Notes
- View only field
- Displays utilization review team's initial assessment

#### PA Notes
- Macro-based text editor
- Standardized documentation options
- Free-text capability

#### Internal Review Flag
- Tag function for case flagging
- Review tracking system

**Example Flagged Cases:**
```
Review Categories:
- Review my week, day, and month list

Manoj Gurung, MD
FIN 123123er2134213 - Review reason: hospitalist case review
FIN 1132411343513 - Review reason: follow appeals resolution
```

#### Action Buttons
- **Edit** - Modify task details
- **Save and Exit** - Complete task

### Patient Snapshot (Nice to Have)

**Sample Patient Data:**
```
Jane Doe
DOB: 1952-11-22
Admit Date: 2025-05-03
Discharge Date: 2025-05-06
FIN: FA1232144214 | MRN: 99122333
Billing Class: IP | LOS: 5
IQ/MCG Status: Met – Pneumonia
Insurance & Payer Flags: UHC seniors – SNF eligible
30d Readmit: Yes

Admission Type    Problem List    DRG
Prior            CHF             DRG 291
Current          Pneumonia       DRG 177
```

**PA Outcome Log:**
- Status review → Upgrade to IP: continued hospital-level care required (Day 2) — Manoj Gurung, MD, PA – 5/5/25 08:43
- Denial review → Schedule P2P: discharged after 5 days, strong MD note 5/6 — , MD, PA – 5/7/25 09:01
- P2P log → Denial upheld (Dr. Akindele – UHC) — , MD, PA – 5/8/25 12:00
- Sent to next level appeal — , MD, PA – 5/8/25 12:15

## Task Assignment and Management

### Task Assignment
- **Source:** Tasks generated by Utilization Review (UR) team
- **Assignment:** All active PA tasks go to shared pool (not assigned to specific MD)
- **Future Enhancement:** Individual MD assignment may be implemented post-go-live

### Task Status Filters
Toggle view for completed tasks:
- ✅ Last 1 Day
- ✅ Last 1 Week
- ✅ Last 1 Month

### Task Categories
Tasks are organized by:
- Status reviews
- Appeals and denials reviews
- P2P in queue

## Sample Task Data Structure

### Status Review Tab
| Date | Patient | FIN | Admit Date | Discharge Date | Task Type | Current Class | Insurance | LOS | IQ Criteria | UR Note | PA Note |
|------|---------|-----|------------|----------------|-----------|---------------|-----------|-----|-------------|---------|---------|
| 7/5/25 | Harry St | 123u51243 | 4/5/25 | - | Level of Care Review | Observation | Medicare | 1.4 days | Met | IV Abx IV pain meds times 4 | - |
| 7/5/25 | Mejan Bon | w11231231 | 5/5/25 | - | Level of Care Review | Inpatient | UHC seniors | 0.5 | Not Met | Will likely need SNF placement | - |

### Appeals and Denials Tab
| Date | Patient | FIN | Admit Date | Discharge Date | Task Type | Current Class | Insurance | LOS | IQ Criteria | Notes |
|------|---------|-----|------------|----------------|-----------|---------------|-----------|-----|-------------|-------|
| 7/3/25 | Mn Bon | 12312541234 | 1/5/25 | 1/8/25 | Status denials (retro) | Inpatient | BCBS | 5 | Met | - |
| 7/1/25 | FA Bof | 12312541234 | 1/5/25 | 1/8/25 | Status denials (retro) | Inpatient | BCBS | 7 | Met | - |
| 7/1/25 | MBJFE | 234324dsfsf | 1/5/25 | - | Readmission Denial | Inpatient | BCBS | 6 | Met | Last LOS- 5 days, discharged 10 days ago. 1ST admission Afib-rVR, 2nd pneumonia |

### P2P in Queue Tab
| Date | Patient | FIN | Admit Date | Discharge Date | Task Type | PA Note | Insurance | LOS | IQ Criteria | Notes |
|------|---------|-----|------------|----------------|-----------|---------|-----------|-----|-------------|-------|
| 7/3/25 | Mn Bon | 12312541234 | 1/5/25 | 1/8/25 | Status denials (retro) | PA note | BCBS | 5 | Met | Readmission risk. 6/5 MD note is great |

## Reporting System

### PA Report Generation
Generate reports for individual Physician Advisors:
- 24-hour reports
- 2-day reports
- 3-day reports
- Monthly reports
- Quarterly reports
- Yearly reports

### Sample 24-Hour PA Report Structure
```
PA Daily Report - [Physician Name]
Date: [Report Date]

Status Reviews:
- Keep Observation: 3
- Upgraded to Inpatient: 3
- Keep Inpatient: 3
- Keep Inpatient and document rapid recovery: 1
- Downgrade to obs: 1
- Downgrade to obs and Code 44 Conversion: 2
- Downgrade to obs and Provider Liability Letter: 0

Denials Review:
- Accept observation: 2
- Initiate P2P: 2
- P2P completed - Inpatient Status Approved: 4
- P2P completed - Accept observation: 1
- P2P completed - Proceed to Next level appeal: 1

Readmission Denial:
- Accept readmission denial: 1
- Initiate P2P: 2
- P2P completed - Readmission Denial overturned: 2
- P2P completed - Readmission Denial upheld, Accept: 1
- P2P completed - Readmission Denial upheld; Proceed to next level appeal: 1
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 15+ with TypeScript, App Router
- **Backend**: Firebase (Authentication, Firestore, Cloud Functions)
- **UI Framework**: Tailwind CSS, Headless UI
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Dates**: date-fns library
- **State Management**: React Context API
- **Data Visualization**: Custom charts and metrics dashboards

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Firebase project with Firestore enabled
- Environment variables configured (.env.local)

### Installation

```bash
# Clone the repository
git clone [repository-url]
cd kent-urpa

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Firebase configuration

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev          # Start development server (localhost:3000)
npm run build        # Build for production with data generation
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js app router
│   ├── admin/          # Admin panel for data upload
│   └── layout.tsx      # Root layout
├── components/          # React components
│   ├── auth/           # Authentication (LoginForm, PhysicianLogin)
│   ├── dashboard/      # Dashboard widgets and KPI components
│   ├── flagged/        # Flagged cases view
│   ├── layout/         # Header, Sidebar navigation
│   ├── medicare/       # Medicare IPO checker components
│   ├── p2p/           # P2P Activity Log components
│   ├── patient/        # Patient snapshot and workspace
│   ├── provider/       # Provider liability components
│   ├── reports/        # PA reporting and analytics
│   ├── surgery/        # Surgical prior authorization workflow
│   ├── tasks/          # Task management (TaskCard, PANotesEditor)
│   ├── ui/            # Reusable UI components
│   └── welcome/        # Welcome guide and onboarding
├── contexts/           # React contexts
│   ├── AuthContext.tsx    # Authentication state
│   └── NotificationContext.tsx # System notifications
├── lib/               # Utility libraries
│   ├── firebase.ts    # Firebase configuration
│   └── utils.ts       # Common utilities
├── services/          # Business logic
│   └── firebaseService.ts # CRUD operations
├── types/             # TypeScript definitions
│   └── index.ts       # All interfaces and types
└── utils/             # Data generation and utilities
    ├── clinicalMockData.ts   # Sample clinical data
    ├── hospitalYearData.ts   # Year-long hospital data generator
    ├── medicareInpatientOnlyList.ts # Medicare IPO checker utility
    ├── mockData.ts           # Basic mock data
    ├── realLifeCases.ts      # Realistic case scenarios
    ├── sampleData.ts         # Sample data structures
    ├── uploadSampleData.ts   # Sample data uploader
    ├── uploadToFirebase.ts   # Real-life case uploader
    └── uploadHospitalYearData.ts # Hospital year data uploader
```

## 💾 Data Upload & Management

### Admin Panel (/admin)
The system includes a comprehensive admin panel for data management:

1. **Sample Data Upload**: 4 test patients with comprehensive workflows
2. **Real-Life Cases**: 5 detailed clinical scenarios
3. **Hospital Year Data**: Complete 2024 data for 250-bed hospital (19K+ records)

### Data Upload Features
- **Batch Processing**: Configurable batch sizes (default: 100 records)
- **Progress Tracking**: Real-time upload progress monitoring
- **Error Handling**: Comprehensive error handling and retry logic
- **Data Validation**: Removes undefined values for Firebase compatibility
- **Summary Statistics**: Automatic KPI calculation and reporting

### Upload Capabilities
```bash
# Upload sample data (development/testing)
- 4 Patients: GT, RH, RI, MG with realistic medical data
- 4 Tasks: Status denials, readmission reviews, level of care
- 5 P2P Logs: Last 48 hours of P2P activities
- Sample PA Notes: Physician documentation with templates
- Clinical Criteria: InterQual assessments

# Upload real-life cases (realistic scenarios)
- Case 1: Level of Care Review - 83-year-old with pneumonia/COPD/CHF
- Case 2: Continued Stay Review - Post-op cholecystectomy with ileus  
- Case 3: Appeals & Denial - CHF readmission denied by UHC
- Case 4: Provider Liability - Delayed discharge post-appendectomy
- Case 5: P2P Review - AKI with sepsis, complex nephrology case

# Upload hospital year data (comprehensive analytics)
- 19,374 Patients with seasonal variations
- 1,993 Tasks covering all review types
- 757 P2P Activity Logs with detailed outcomes
- 1,654 PA Notes with versioning and audit trails
- 1,993 Clinical Criteria assessments
```

## 🔧 Development

### Code Standards
- **TypeScript**: Strict typing for all components and services
- **ESLint**: Code quality enforcement with healthcare-specific rules
- **Tailwind CSS**: Utility-first styling with design system consistency
- **Component Architecture**: Reusable, tested components
- **HIPAA Compliance**: Privacy-first development practices

### Key Development Features
- **Hot Reload**: Real-time development with Next.js
- **Type Safety**: Comprehensive TypeScript coverage
- **Error Boundaries**: Graceful error handling in production
- **Loading States**: User-friendly async operation feedback
- **Responsive Design**: Mobile-first approach for all devices

### Testing & Quality Assurance
```bash
npm run test        # Run test suite
npm run test:watch  # Run tests in watch mode
npm run type-check  # TypeScript validation
npm run lint        # Code quality checks
```

### Building for Production
```bash
npm run build       # Optimized production build
npm run start       # Production server
npm run preview     # Preview build locally
```

## 🚀 Deployment

### Vercel Deployment (Recommended)
The application is optimized for Vercel deployment with:

- **Automatic Builds**: Triggered on git push
- **Environment Variables**: Secure Firebase configuration
- **Edge Functions**: Optimized performance
- **Analytics**: Built-in performance monitoring

### Firebase Configuration
Required environment variables:
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Security & Compliance
- **Firebase Security Rules**: Role-based access control
- **HIPAA Compliance**: PHI protection and audit trails
- **Authentication**: Secure multi-factor authentication
- **Data Encryption**: End-to-end encryption for sensitive data

## 🤝 Contributing

### Development Workflow
1. **Fork** the repository
2. **Create** a feature branch (`feature/new-dashboard-widget`)
3. **Implement** changes with proper TypeScript typing
4. **Test** thoroughly with sample data
5. **Document** any new features or API changes
6. **Submit** a pull request with detailed description

### Code Review Process
- All changes require peer review
- TypeScript compilation must pass
- ESLint rules must be satisfied
- Test coverage maintained
- HIPAA compliance verified

### Feature Requests
- Use GitHub Issues for new feature requests
- Include detailed use cases and mock-ups
- Consider impact on PA workflow efficiency
- Provide clinical context and requirements

## 📄 Documentation

### Additional Resources
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Detailed deployment instructions
- [HOSPITAL_DATA_DOCUMENTATION.md](./HOSPITAL_DATA_DOCUMENTATION.md) - Comprehensive data generation guide
- [MEDICARE_IPO_INTEGRATION.md](./MEDICARE_IPO_INTEGRATION.md) - Medicare Inpatient Only List integration guide
- [API Documentation](#) - Firebase service layer documentation
- [Component Library](#) - UI component usage guide

### Clinical Workflow Guides
- PA Task Completion Workflows
- P2P Communication Protocols  
- Denial Review Process
- Provider Liability Procedures
- Appeal Management Guidelines

## 📞 Support & Contact

###  Development Team
- **Primary Contact**: [Development Team Lead]
- **Clinical Lead**: [PA Medical Director]
- **Technical Support**: [IT Department]

### System Requirements
- **Minimum Browser**: Chrome 90+, Firefox 88+, Safari 14+
- **Network**: Secure hospital network or VPN required
- **Access**: Valid hospital credentials and PA role assignment
- **Training**: Completion of UR-PA system training required

## 🔒 License & Privacy

**Private -  Internal Use Only**

This software contains proprietary healthcare workflows and patient data structures. All code, documentation, and generated data are confidential and intended solely for  internal use. HIPAA compliance and patient privacy protection are paramount in all development and deployment activities.

---

## 📊 Current System Status

### Key Metrics Dashboard
- ✅ **Observation Rate**: 19.3% (Target: ≤20%)
- ✅ **P2P Success Rate**: 56.8% (Target: ≥40%)  
- ✅ **LOS Efficiency**: 0.87 GmLOS Index (Target: ≤1.0)
- ✅ **Case Mix Index**: 1.26 (Target: ~1.32)
- ✅ **Data Volume**: 19K+ patient records, 2K+ tasks

### Recent Updates
- ✅ Firebase upload functionality fixed
- ✅ Comprehensive hospital year data generation
- ✅ PA Notes Editor with templates and versioning
- ✅ P2P Activity Log tracking (48-hour snapshot)
- ✅ Admin panel for data management
- ✅ TypeScript error resolution and build optimization

Ready for production deployment and clinical workflow testing.
