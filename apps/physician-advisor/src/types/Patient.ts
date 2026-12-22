// Centralized patient, task, and review interfaces for Manoj Gurung, MD & Yayra Musabek, MD UR-PA metrics
// Place in src/types/Patient.ts

export type LOS_Type = 'IP' | 'OBS' | 'OP';

export interface DischargeDiagnosis {
  drg: string;
  cpt: string;
  icd10: string;
}

export interface Patient {
  fin: string; // Hospital FIN format
  mrn: string;
  name: string;
  dateOfBirth: Date;
  insurance: string;
  financialClass: string;
  dischargeDiagnosis: DischargeDiagnosis;
  los: {
    type: LOS_Type;
    days: number;
  };
  admissionDate: Date;
  dischargeDate?: Date;
  opInBed?: boolean;
  // ...other fields as needed
}

export type TaskType = 'SecondaryReview' | 'Appeal' | 'Denial' | 'P2P';
export type TaskStatus = 'Open' | 'InProgress' | 'Completed' | 'Denied' | 'Appealed';

export interface Task {
  id: string;
  patientFin: string;
  type: TaskType;
  status: TaskStatus;
  assignedTo: string; // User ID
  createdAt: Date;
  completedAt?: Date;
  denialReason?: string;
  p2pCompleted?: boolean;
  overturn?: boolean;
  // ...other fields as needed
}

export interface PAReview {
  id: string;
  taskId: string;
  reviewerId: string;
  note: string;
  createdAt: Date;
  updatedAt?: Date;
  // ...other fields as needed
}

export interface MetricBreakdown {
  financialClass: string;
  dischargeDiagnosis: DischargeDiagnosis;
  los: number;
  obsRate: number;
  opInBedRate: number;
  obsToIpConversionRate: number;
  denialRate: number;
  p2pCompletionRate: number;
  overturnRate: number;
}
