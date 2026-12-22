// Consolidated KPI metrics types to eliminate duplication across dashboard components

export interface DashboardMetrics {
  // Observation Metrics
  observationRate: number;
  observationRateTarget: number;
  observationPatientsToday: number;
  observationPatientsOver48h: number;
  observationPatients?: {
    total: number;
    planedDischargeToday: number;
    expectedStayOver48h: number;
  };

  // Denial Metrics
  denialRate: number | {
    overall: number;
    byPayer: Record<string, number>;
  };
  denialRateByPayer?: Record<string, number>;

  // P2P and Appeal Metrics
  p2pOverturnRate: number | {
    overall: number;
    byPayer: Record<string, number>;
    byPA: Record<string, number>;
    target: number;
  };
  p2pOverturnByPayer?: Record<string, number>;
  p2pOverturnByPA?: Record<string, number>;
  
  appealOverturnRate: number | {
    overall: number;
    target: number;
  };

  // Task Queue Metrics
  taskQueueCount?: number;
  taskQueue?: {
    total: number;
    overdue: number;
    dueToday: number;
  };
  oldestTaskAge?: number;

  // Clinical Metrics
  caseMixIndex?: number;
  avgLOS?: number;
  gmLOS?: number;
  
  // Volume Metrics
  totalPatients?: number;
  dischargedToday?: number;
  admissionsToday?: number;

  // Financial Metrics
  totalRevenueProtected?: number;
  denialsAvoided?: number;
  patientSatisfactionScore?: number;
  physicianCollaboration?: number;
  cmiIndex?: number;
}

export interface ObservationPatient {
  fin: string;
  mrn?: string;
  name: string;
  admitDate: Date;
  los: number;
  status: 'planned_discharge' | 'over_48h' | 'needs_review' | 'PLANNED_DISCHARGE' | 'EXTENDED_STAY';
  room: string;
  diagnosis: string;
  payer?: string;
  pa?: string;
}

export interface TaskQueueItem {
  id: string;
  fin: string;
  patientName: string;
  taskType: string;
  assignedTo: string;
  dueDate: Date;
  priority: 'HIGH' | 'MEDIUM' | 'LOW' | 'CRITICAL';
  slaHours: number;
  hoursRemaining: number;
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
}

export interface TaskAlert {
  id: string;
  type: 'sla_risk' | 'high_priority' | 'p2p_urgent' | 'denial_review';
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  patientFin?: string;
  dueDate?: Date;
  createdAt: Date;
}

export interface DailyQuotas {
  'ed-point-of-entry': { target: number; completed: number; };
  'continued-stay': { target: number; completed: number; };
  'observation': { target: number; completed: number; };
  'surgery-point-of-entry': { target: number; completed: number; };
}

// Consolidated Patient Data Interface
export interface PatientData {
  name: string;
  dob?: string;
  fin: string;
  mrn?: string;
  admitDate?: string;
  billingClass?: string;
  los: string;
  insurance: string;
  attending?: string;
  room?: string;
  interqualStatus?: string;
  diagnosis: string;
  procedure?: string;
  clinicalNotes?: string;
  denialReason?: string;
  reviewLevel?: number;
}

// PA Decision Interface
export interface PADecision {
  type: string;
  priority: string;
  date: string;
  summary: string;
  physician: string;
}
