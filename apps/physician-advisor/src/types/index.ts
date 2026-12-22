// User roles and authentication types
export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: 'UR' | 'PA' | 'ADMIN';
  department: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Patient information
export interface Patient {
  fin: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  admissionDate: Date;
  dischargeDate?: Date;
  billingClass: 'IP' | 'OP' | 'OBS';
  lengthOfStay: number;
  insurance: string;
  payerFlags: string[];
  currentStatus: 'ACTIVE' | 'DISCHARGED' | 'TRANSFERRED';
  room?: string;
  attendingPhysician: string;
  diagnoses: Diagnosis[];
  problemList: string[];
  isReadmission: boolean;
  readmissionDays?: number;
  admissionType: string;
  billingStatus?: {
    claimStatus: 'PENDING_SUBMISSION' | 'SUBMITTED' | 'UNDER_REVIEW' | 'ADJUDICATED' | 'DENIED' | 'PAID';
    claimSubmissionDate?: Date;
    adjudicationDate?: Date;
    claimAmount?: number;
    paidAmount?: number;
    deniedAmount?: number;
    appealSubmitted?: boolean;
    appealStatus?: 'PENDING' | 'APPROVED' | 'DENIED';
    rcmFlags: string[];
    lastUpdated: Date;
  };
}

// Diagnosis information
export interface Diagnosis {
  type: 'PRIOR' | 'CURRENT';
  description: string;
  drgCode: string;
  icdCode: string;
  isPrimary: boolean;
}

// Task types and statuses
export type TaskType = 
  | 'LEVEL_OF_CARE_REVIEW'
  | 'CONTINUED_STAY_REVIEW'
  | 'PROVIDER_LIABILITY_REVIEW'
  | 'STATUS_DENIAL_REVIEW'
  | 'READMISSION_DENIAL_REVIEW'
  | 'P2P_QUEUE'
  | 'LETTER_REVIEW'
  | 'CDI_REVIEW';

export type TaskStatus = 
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'REQUIRES_FOLLOWUP';

// PA Task outcomes
export type PAOutcome = 
  // Level of Care/Patient Class Review
  | 'INPATIENT'
  | 'OBSERVATION'
  | 'DOWNGRADE_TO_OBSERVATION_CODE_44'
  | 'ADMINISTRATIVE_NECESSARY_DAYS'
  | 'UNABLE_TO_DETERMINE_FOLLOW_EVENING'
  | 'UNABLE_TO_DETERMINE_FOLLOW_TOMORROW'
  
  // Continued Stay Review
  | 'CONTINUED_STAY_APPROPRIATE'
  | 'CONTINUED_STAY_NOT_APPROPRIATE'
  | 'CONTINUE_STAY'
  | 'DISCHARGE_PLAN'
  | 'ADMINISTRATIVE_NECESSARY_DAYS'
  | 'IP_PSYCH_BOARDING'
  | 'TWENTY_DAY_CERTIFICATION'
  
  // Provider Liability Review
  | 'ACCEPT_PROVIDER_LIABILITY'
  | 'NO_PROVIDER_LIABILITY'
  | 'LOW_LIABILITY'
  | 'MODERATE_LIABILITY'
  | 'ADDITIONAL_DATA_REQUESTED'
  
  // Status Denial Review
  | 'ACCEPT_DENIAL'
  | 'INITIATE_P2P'
  | 'NEXT_LEVEL_APPEAL'
  
  // P2P Queue Task Outcomes
  | 'P2P_DENIAL_OVERTURNED'
  | 'P2P_PARTIAL_DENIAL_OVERTURNED'
  | 'P2P_DENIAL_UPHELD_RECOMMEND_APPEAL'
  | 'P2P_DENIAL_UPHELD_ACCEPT_OBSERVATION'
  | 'P2P_DENIAL_UPHELD_WRITE_OFF'
  | 'P2P_NOT_COMPLETED_PHYSICIAN_UNAVAILABLE'
  | 'P2P_NOT_COMPLETED_RN_ACCEPTS_ALTERNATE'
  | 'P2P_NOT_COMPLETED_NO_CALLBACK'
  | 'P2P_SUCCESS'
  | 'P2P_UNSUCCESSFUL'
  
  // Readmission Review
  | 'RELATED_READMISSION'
  | 'UNRELATED_READMISSION';

// Main task interface
export interface Task {
  id: string;
  patientFin: string;
  taskType: TaskType;
  status: TaskStatus;
  
  // Assignment
  assignedBy: string; // UR user ID
  assignedTo?: string; // PA user ID (optional for pool assignment)
  assignedDate: Date;
  dueDate?: Date;
  completedDate?: Date;
  
  // Task details
  title: string;
  description: string;
  urNotes: string;
  paNotes?: string; // MD notes from Physician Advisor
  
  // Outcomes
  paOutcome?: PAOutcome;
  outcomeDetails?: string;
  
  // Flags and metadata
  isInternal: boolean;
  reviewFlags: string[];
  followUpDate?: Date;
  followUpType?: 'EVENING' | 'TOMORROW' | 'CUSTOM';
  
  // Audit trail
  createdAt: Date;
  updatedAt: Date;
  completedBy?: string;
  
  // Related data
  denialInfo?: DenialInfo;
  p2pInfo?: P2PInfo;
  providerLiabilityInfo?: ProviderLiabilityInfo;
}

// Denial information
export interface DenialInfo {
  type: 'CONCURRENT' | 'RETROSPECTIVE';
  reason: string;
  denialDays: number;
  cmMartData: CMMartData; // Data from CM Mart integration
  isAppealable: boolean;
  appealDeadline?: Date;
}

// P2P (Peer-to-Peer) information
export interface P2PInfo {
  status: 'QUEUED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  scheduledDate?: Date;
  completedDate?: Date;
  attendingPhysician: string;
  insuranceMedicalDirector?: string;
  outcome?: P2POutcome;
  notes?: string;
  isCompleted: boolean;
  notCompletedReason?: string;
}

export type P2POutcome = 
  | 'DENIAL_OVERTURNED'
  | 'PARTIAL_DENIAL_OVERTURNED'
  | 'DENIAL_UPHELD_FORMAL_APPEAL'
  | 'DENIAL_UPHELD_ACCEPT_OBSERVATION'
  | 'DENIAL_UPHELD_WRITE_OFF'
  | 'ATTENDING_NO_CALLBACK'
  | 'RN_ACCEPTS_ALTERNATE_CARE'
  | 'NO_CALLBACK';

// Provider liability information
export interface ProviderLiabilityInfo {
  hasLiability: boolean;
  letterRequired: boolean;
  letterTemplate?: string;
  letterSent?: boolean;
  letterSentDate?: Date;
  additionalDataRequested: boolean;
  requestedData?: string;
}

// InterQual/MCG criteria
export interface ClinicalCriteria {
  system: 'INTERQUAL' | 'MCG';
  status: 'MET' | 'NOT_MET' | 'UNABLE_TO_DETERMINE';
  diagnosis: string;
  lastReviewDate: Date;
  reviewedBy: string;
  notes?: string;
}

// Appeals information
export interface Appeal {
  id: string;
  taskId: string;
  patientFin: string;
  appealLevel: 'FIRST' | 'SECOND' | 'THIRD' | 'EXTERNAL';
  status: 'IN_PROGRESS' | 'APPROVED' | 'DENIED' | 'WITHDRAWN';
  submittedDate: Date;
  determinationDate?: Date;
  outcome?: string;
  notes?: string;
  revCycleData?: Record<string, unknown>; // Data from RevCycle system
}

// Reporting types
export interface PAReport {
  reportId: string;
  physicianAdvisor: string;
  reportPeriod: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  startDate: Date;
  endDate: Date;
  tasksCompleted: number;
  tasksByType: Record<TaskType, number>;
  averageCompletionTime: number;
  denialOverturnRate: number;
  p2pSuccessRate: number;
  generatedAt: Date;
  generatedBy: string;
}

// Internal review flags
export interface InternalReview {
  id: string;
  taskId: string;
  patientFin: string;
  flaggedBy: string;
  flaggedDate: Date;
  reviewReason: string;
  status: 'PENDING' | 'REVIEWED' | 'RESOLVED';
  reviewedBy?: string;
  reviewedDate?: Date;
  resolution?: string;
}

// System integration types
export interface ADTFeed {
  patientFin: string;
  eventType: 'ADMIT' | 'DISCHARGE' | 'TRANSFER' | 'UPDATE';
  eventDate: Date;
  patientData: Partial<Patient>;
}

export interface CMMartData {
  patientFin: string;
  denialType: 'CONCURRENT' | 'RETROSPECTIVE';
  denialReason: string;
  denialDays: number;
  insurance: string;
  drgCode: string;
  lastUpdated: Date;
}

// P2P Activity Log for tracking P2P activities
export interface P2PActivityLog {
  id: string;
  caseId: string; // Format: YYYYMMDD-###
  patientFin: string;
  patientName: string;
  denialType: 'CONCURRENT' | 'RETROSPECTIVE';
  denialCategory: 'STATUS' | 'READMISSION' | 'LEVEL_OF_CARE' | 'DOCUMENTATION';
  p2pRequestedDate: Date;
  p2pRequestedTime: string;
  payerRepresentative: string;
  payerName: string;
  outcome: P2PActivityOutcome;
  outcomeTimestamp: Date;
  nextStep: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string; // PA physician ID
}

// P2P Activity outcomes for logging
export type P2PActivityOutcome = 
  | 'IP_APPROVED'
  | 'OBS_UPHELD'
  | 'OVERTURNED'
  | 'DENIED_NEXT_LEVEL'
  | 'PARTIAL_OVERTURN'
  | 'PHYSICIAN_UNAVAILABLE'
  | 'NO_CALLBACK'
  | 'RN_ACCEPTS_ALTERNATE';

// Enhanced PA Notes with versioning and audit trail
export interface PANoteEntry {
  id: string;
  taskId: string;
  patientFin: string;
  physicianId: string;
  physicianName: string;
  noteContent: string;
  noteType: 'REVIEW' | 'OUTCOME' | 'FOLLOW_UP' | 'P2P_PREP' | 'APPEAL_PREP';
  isTemplate: boolean;
  templateUsed?: string;
  createdAt: Date;
  updatedAt: Date;
  version: number;
  editHistory?: PANoteEdit[];
}

// PA Note edit history
export interface PANoteEdit {
  editedAt: Date;
  editedBy: string;
  previousContent: string;
  changeReason?: string;
}

// CMS Grievance module (nice to have)
export interface CMSGrievance {
  id: string;
  patientFin: string;
  taskId: string;
  grievanceType: 'QUALITY_OF_CARE' | 'ORGANIZATION_ISSUE' | 'COVERAGE_DETERMINATION';
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'RESOLVED' | 'ESCALATED';
  submittedDate: Date;
  resolvedDate?: Date;
  resolution?: string;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// PA Outcome Entry for decision tracking
export interface PAOutcomeEntry {
  id: string;
  taskId: string;
  patientFin: string;
  outcomeType: 'OBS_REVIEW' | 'DENIAL_REVIEW' | 'P2P_LOG' | 'APPEAL';
  outcome: string;
  notes: string;
  physicianName: string;
  timestamp: Date;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  createdAt: Date;
  updatedAt: Date;
}

// IRO/JOC level appeal
export interface ExternalReview {
  id: string;
  appealId: string;
  patientFin: string;
  reviewType: 'IRO' | 'JOC' | 'INDEPENDENT_REVIEW';
  reviewOrganization: string;
  submittedDate: Date;
  determinationDate?: Date;
  outcome?: 'OVERTURNED' | 'UPHELD' | 'MODIFIED';
  notes?: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'COMPLETED';
  createdAt: Date;
  updatedAt: Date;
}
