// PA CRM Type Definitions - Secondary Review System
// Based on detailed requirements from Kent Hospital

export interface Patient {
  id: string;
  fin: string;
  mrn: string;
  name: string;
  dob: string;
  admitDate: string;
  dischargeDate?: string;
  billingClass: 'IP' | 'OBS' | 'ADMIN_NEC' | 'IP_PSYCH';
  currentStatus: 'IP' | 'OBS' | 'ADMIN_NEC' | 'IP_PSYCH';
  insurance: string;
  los: number;
  iqMcgStatus: 'MET' | 'NOT_MET' | 'BORDERLINE';
  iqMcgCriteria: string;
  room?: string;
  attendingPhysician?: string;
  diagnoses: Diagnosis[];
  drg: {
    prior?: string;
    current: string;
  };
  isReadmission30d: boolean;
  problemList: string[];
  payer: {
    plan: string;
    contractFlags: string[];
    snfEligible?: boolean;
  };
}

export interface Diagnosis {
  code: string;
  description: string;
  type: 'ADMISSION' | 'CURRENT' | 'PRIOR';
}

// Secondary Review Task Types
export type SecondaryReviewTaskType = 
  | 'LEVEL_OF_CARE_REVIEW'
  | 'CONTINUED_STAY_REVIEW' 
  | 'PROVIDER_LIABILITY_REVIEW';

// Appeals and Denials Task Types  
export type AppealsTaskType =
  | 'STATUS_DENIAL_CONCURRENT'
  | 'STATUS_DENIAL_RETRO'
  | 'READMISSION_DENIAL'
  | 'P2P_IN_QUEUE';

export type TaskType = SecondaryReviewTaskType | AppealsTaskType;

// PA Outcomes for Level of Care Review
export type LevelOfCareOutcome =
  | 'KEEP_INPATIENT'
  | 'KEEP_INPATIENT_RAPID_RECOVERY'
  | 'DOWNGRADE_TO_OBSERVATION'
  | 'DOWNGRADE_TO_OBS_CODE44'
  | 'ADMINISTRATIVE_NECESSARY_DAYS'
  | 'UNABLE_TO_DETERMINE_EVENING'
  | 'UNABLE_TO_DETERMINE_TOMORROW';

// PA Outcomes for Continued Stay Review
export type ContinuedStayOutcome =
  | 'CONTINUED_STAY_APPROPRIATE'
  | 'CONTINUED_STAY_NOT_APPROPRIATE'
  | 'ADMINISTRATIVE_NECESSARY_DAYS'
  | 'IP_PSYCH_BOARDING'
  | 'TWENTY_DAY_CERTIFICATION';

// PA Outcomes for Provider Liability Review
export type ProviderLiabilityOutcome =
  | 'ACCEPT_PROVIDER_LIABILITY'
  | 'NO_PROVIDER_LIABILITY'
  | 'ADDITIONAL_DATA_REQUESTED';

// PA Outcomes for Denial Reviews
export type DenialReviewOutcome =
  | 'ACCEPT_DENIAL'
  | 'INITIATE_P2P'
  | 'NEXT_LEVEL_APPEAL';

// P2P Outcomes
export type P2POutcome =
  | 'DENIAL_OVERTURNED'
  | 'PARTIAL_DENIAL_OVERTURNED'
  | 'DENIAL_UPHELD_FORMAL_APPEAL'
  | 'DENIAL_UPHELD_ACCEPT_OBSERVATION'
  | 'DENIAL_UPHELD_WRITE_OFF'
  | 'P2P_NOT_COMPLETED_ATTENDING_NO_SHOW'
  | 'P2P_NOT_COMPLETED_RN_ACCEPTS_ALT_LEVEL'
  | 'P2P_NOT_COMPLETED_NO_CALLBACK';

export interface PATask {
  id: string;
  patient: Patient;
  taskType: TaskType;
  dateOfQuery: string;
  urNotes: string;
  paNotes?: string;
  outcome?: PAOutcome;
  status: 'ACTIVE' | 'COMPLETED' | 'P2P_PENDING' | 'APPEAL_PENDING';
  assignedTo?: string; // PA physician
  completedBy?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  dueDate?: string;
  internalReviewFlag?: {
    flagged: boolean;
    reviewReason?: string;
    flaggedBy?: string;
    flaggedAt?: string;
  };
  // Special fields for denial tasks
  denialInfo?: {
    denialType: 'CONCURRENT' | 'RETROSPECTIVE';
    denialReason: string;
    denialDays?: number;
    payerMedicalDirector?: string;
  };
  // P2P specific data
  p2pInfo?: {
    scheduled: boolean;
    scheduledDate?: string;
    payerRep?: string;
    outcome?: P2POutcome;
    partialDaysOverturned?: number;
    notes?: string;
  };
  // Provider Liability Letter data
  providerLiabilityLetter?: {
    required: boolean;
    generated: boolean;
    template?: string;
    sentDate?: string;
  };
}

export type PAOutcome = 
  | LevelOfCareOutcome 
  | ContinuedStayOutcome 
  | ProviderLiabilityOutcome 
  | DenialReviewOutcome
  | P2POutcome;

// Denial Information from CM Mart
export interface DenialData {
  id: string;
  fin: string;
  denialType: 'CONCURRENT' | 'RETROSPECTIVE';
  denialReason: 'DELAY_IN_DISCHARGE' | 'LEVEL_OF_CARE' | 'LACK_OF_CLINICAL' | 'READMISSION' | 'LACK_LATE_NOTIFICATION' | 'NO_PRIOR_AUTH' | 'OTHER';
  denialDays: number;
  payerName: string;
  denialDate: string;
  originalClaimAmount: number;
  deniedAmount: number;
  appealDeadline?: string;
}

// P2P Activity Log
export interface P2PActivity {
  id: string;
  caseId: string;
  fin: string;
  patientName: string;
  denialType: 'STATUS_CONCURRENT' | 'STATUS_RETRO' | 'READMISSION';
  p2pRequestedDate: string;
  payerRep: string;
  outcome: P2POutcome;
  outcomeTimestamp: string;
  nextStep: string;
  notes?: string;
}

// Patient Snapshot Interface
export interface PatientSnapshot {
  patient: Patient;
  paOutcomeLog: PAOutcomeLogEntry[];
  activeTask?: PATask;
  urNote?: string;
}

export interface PAOutcomeLogEntry {
  id: string;
  type: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  date: string;
  summary: string;
  physician: string;
  outcome?: string;
}

// Task Assignment and Filtering
export interface TaskFilter {
  status?: ('ACTIVE' | 'COMPLETED')[];
  taskType?: TaskType[];
  assignedTo?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  completedWithin?: '1_DAY' | '1_WEEK' | '1_MONTH';
  priority?: ('HIGH' | 'MEDIUM' | 'LOW')[];
}

// Reporting Interfaces
export interface PADailyReport {
  physicianName: string;
  date: string;
  statusReviews: {
    keepObservation: number;
    upgradedToInpatient: number;
    keepInpatient: number;
    keepInpatientRapidRecovery: number;
    downgradeToObs: number;
    downgradeToObsCode44: number;
    downgradeToObsProviderLiability: number;
  };
  denialsReview: {
    statusDenials: {
      acceptObservation: number;
      initiateP2P: number;
      p2pCompletedInpatientApproved: number;
      p2pCompletedAcceptObservation: number;
      p2pCompletedNextLevelAppeal: number;
    };
    readmissionDenials: {
      acceptReadmissionDenial: number;
      initiateP2P: number;
      p2pCompletedOverturned: number;
      p2pCompletedUpheldAccept: number;
      p2pCompletedUpheldAppeal: number;
    };
  };
  totalTasksCompleted: number;
  averageTimePerTask: number;
}

// KPI Tracking for PA Performance
export interface PAKPIMetrics {
  initialDenialRate: number;
  observationRate: number;
  p2pOverturnRate: number;
  appealWinRate: number;
  overallOverturnRate: number;
  concurrentDenialCount: number;
  averageTaskCompletionTime: number; // in minutes
  tasksCompletedToday: number;
  tasksInQueue: number;
}

// Provider Liability Letter Template
export interface ProviderLiabilityLetterTemplate {
  id: string;
  title: string;
  template: string;
  variables: string[]; // placeholder variables like {patientName}, {admitDate}
  requiredFields: string[];
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  lastModified: string;
}

// Integration Data Sources
export interface DataSources {
  adtFeed: {
    patientAdmissions: Patient[];
    discharges: Patient[];
    transfers: Patient[];
  };
  cmMart: {
    denials: DenialData[];
    payerInfo: any[];
  };
  revCycle: {
    appeals: any[];
    financialData: any[];
  };
  emr: {
    clinicalNotes: any[];
    labResults: any[];
    imaging: any[];
  };
}

// Smart Alerts and Flags
export interface SmartAlert {
  id: string;
  patientFin: string;
  alertType: 'REASSESS_OBS_2MN' | 'CODE44_SUGGEST' | 'DENIAL_RISK' | 'PROVIDER_LIABILITY';
  message: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

// RCM Data Integration
export interface RCMData {
  fin: string;
  claimStatus: 'PAID' | 'DENIED' | 'PENDING' | 'APPEALED';
  revenueAmount: number;
  estimatedAmount: number;
  actualAmount?: number;
  remittanceData?: any;
  paymentDate?: string;
  denialCodes?: string[];
}

// Centralized Database Structure for Care New England
export interface CNECentralizedRecord {
  fin: string;
  patientName: string;
  hospitalStatus: string; // ADT feed
  insuranceType: string; // CM data
  initialDenial?: DenialData; // CM data
  flaggedForP2P: boolean; // PA task outcome
  p2pOutcome?: P2POutcome; // PA task outcome
  appealOutcome?: string;
  adtFeedClass: string;
  paFinalClass?: string;
  revenueCycleBillingClass?: string;
  revenueAmount?: number; // RCM data
  appealLetterLink?: string;
  statusHistory: string[];
}
