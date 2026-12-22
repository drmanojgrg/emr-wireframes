import { Patient, Task, ClinicalCriteria, P2PActivityLog, PANoteEntry } from '@/types';

// Sample patients for Manoj Gurung, MD & Yayra Musabek, MD UR-PA system
export const samplePatients: Patient[] = [
  {
    fin: '1232134124',
    mrn: '99122333',
    firstName: 'GT',
    lastName: 'Thompson',
    dateOfBirth: new Date('1952-11-22'),
    admissionDate: new Date('2025-06-13'),
    dischargeDate: undefined,
    billingClass: 'IP',
    lengthOfStay: 2,
    insurance: 'BCBS',
    payerFlags: ['SNF_ELIGIBLE'],
    currentStatus: 'ACTIVE',
    room: '204A',
    attendingPhysician: 'Dr. Smith',
    diagnoses: [
      {
        type: 'PRIOR',
        description: 'CHF',
        drgCode: 'DRG 291',
        icdCode: 'I50.9',
        isPrimary: false
      },
      {
        type: 'CURRENT',
        description: 'Pneumonia',
        drgCode: 'DRG 177',
        icdCode: 'J18.9',
        isPrimary: true
      }
    ],
    problemList: ['Pneumonia', 'CHF', 'Hypertension'],
    isReadmission: true,
    readmissionDays: 30,
    admissionType: 'Emergency'
  },
  {
    fin: '1232144214',
    mrn: '88211444',
    firstName: 'RH',
    lastName: 'Harris',
    dateOfBirth: new Date('1945-03-15'),
    admissionDate: new Date('2025-06-10'),
    dischargeDate: new Date('2025-06-13'),
    billingClass: 'IP',
    lengthOfStay: 3,
    insurance: 'BCBS',
    payerFlags: ['MEDICARE_ADVANTAGE'],
    currentStatus: 'DISCHARGED',
    room: '156B',
    attendingPhysician: 'Dr. Johnson',
    diagnoses: [
      {
        type: 'CURRENT',
        description: 'COPD Exacerbation',
        drgCode: 'DRG 190',
        icdCode: 'J44.1',
        isPrimary: true
      }
    ],
    problemList: ['COPD', 'Diabetes', 'Osteoporosis'],
    isReadmission: false,
    admissionType: 'Emergency'
  },
  {
    fin: '0120374123',
    mrn: '77133555',
    firstName: 'RI',
    lastName: 'Rodriguez',
    dateOfBirth: new Date('1960-08-30'),
    admissionDate: new Date('2025-06-11'),
    dischargeDate: undefined,
    billingClass: 'IP',
    lengthOfStay: 3,
    insurance: 'UHC',
    payerFlags: ['COMMERCIAL'],
    currentStatus: 'ACTIVE',
    room: '302C',
    attendingPhysician: 'Dr. Patel',
    diagnoses: [
      {
        type: 'CURRENT',
        description: 'Acute MI',
        drgCode: 'DRG 280',
        icdCode: 'I21.9',
        isPrimary: true
      }
    ],
    problemList: ['Acute MI', 'CAD', 'Hypertension'],
    isReadmission: true,
    readmissionDays: 15,
    admissionType: 'Emergency'
  },
  {
    fin: '123pioy423',
    mrn: '66144666',
    firstName: 'MG',
    lastName: 'Miller',
    dateOfBirth: new Date('1938-12-05'),
    admissionDate: new Date('2025-06-09'),
    dischargeDate: new Date('2025-06-12'),
    billingClass: 'IP',
    lengthOfStay: 3,
    insurance: 'Blue Chip',
    payerFlags: ['MEDICAID'],
    currentStatus: 'DISCHARGED',
    room: '145A',
    attendingPhysician: 'Dr. Williams',
    diagnoses: [
      {
        type: 'CURRENT',
        description: 'Sepsis',
        drgCode: 'DRG 871',
        icdCode: 'A41.9',
        isPrimary: true
      }
    ],
    problemList: ['Sepsis', 'UTI', 'Dementia'],
    isReadmission: false,
    admissionType: 'Emergency'
  }
];

// Sample tasks for the system
export const sampleTasks: Task[] = [
  {
    id: 'task-001',
    patientFin: '1232134124',
    taskType: 'STATUS_DENIAL_REVIEW',
    status: 'PENDING',
    assignedBy: 'ur-nurse-001',
    assignedDate: new Date('2025-06-14'),
    title: 'Status Denial Review - Concurrent',
    description: 'Review concurrent denial for IP status',
    urNotes: 'Patient admitted for pneumonia. Payer denied IP status citing insufficient documentation. Review needed.',
    isInternal: false,
    reviewFlags: [],
    createdAt: new Date('2025-06-14'),
    updatedAt: new Date('2025-06-14'),
    denialInfo: {
      type: 'CONCURRENT',
      reason: 'Insufficient documentation for IP level of care',
      denialDays: 2,
      cmMartData: {
        patientFin: '1232134124',
        denialType: 'CONCURRENT',
        denialReason: 'Level of care',
        denialDays: 2,
        insurance: 'BCBS',
        drgCode: 'DRG 177',
        lastUpdated: new Date('2025-06-14')
      },
      isAppealable: true,
      appealDeadline: new Date('2025-06-28')
    }
  },
  {
    id: 'task-002',
    patientFin: '1232144214',
    taskType: 'STATUS_DENIAL_REVIEW',
    status: 'COMPLETED',
    assignedBy: 'ur-nurse-002',
    assignedDate: new Date('2025-06-13'),
    completedDate: new Date('2025-06-13'),
    title: 'Status Denial Review - Retrospective',
    description: 'Review retrospective denial for IP status',
    urNotes: 'Retrospective denial for COPD exacerbation. Payer requesting review.',
    paNotes: 'Reviewed medical records. Documentation supports IP level of care. Recommend P2P with medical director.',
    paOutcome: 'INITIATE_P2P',
    isInternal: false,
    reviewFlags: [],
    createdAt: new Date('2025-06-13'),
    updatedAt: new Date('2025-06-13'),
    completedBy: 'manoj-gurung-md',
    denialInfo: {
      type: 'RETROSPECTIVE',
      reason: 'Delay in discharge',
      denialDays: 1,
      cmMartData: {
        patientFin: '1232144214',
        denialType: 'RETROSPECTIVE',
        denialReason: 'Delay in discharge',
        denialDays: 1,
        insurance: 'BCBS',
        drgCode: 'DRG 190',
        lastUpdated: new Date('2025-06-13')
      },
      isAppealable: true,
      appealDeadline: new Date('2025-06-27')
    }
  },
  {
    id: 'task-003',
    patientFin: '0120374123',
    taskType: 'READMISSION_DENIAL_REVIEW',
    status: 'COMPLETED',
    assignedBy: 'ur-nurse-003',
    assignedDate: new Date('2025-06-12'),
    completedDate: new Date('2025-06-12'),
    title: 'Readmission Denial Review',
    description: 'Review readmission denial for acute MI',
    urNotes: 'Readmission within 15 days. Payer denied as preventable readmission.',
    paNotes: 'Reviewed case. This is a new acute MI event, not related to previous admission. Recommend appeal.',
    paOutcome: 'INITIATE_P2P',
    isInternal: false,
    reviewFlags: [],
    createdAt: new Date('2025-06-12'),
    updatedAt: new Date('2025-06-12'),
    completedBy: 'yayra-musabek-md'
  },
  {
    id: 'task-004',
    patientFin: '123pioy423',
    taskType: 'LEVEL_OF_CARE_REVIEW',
    status: 'PENDING',
    assignedBy: 'ur-nurse-004',
    assignedDate: new Date('2025-06-11'),
    title: 'Level of Care Review',
    description: 'Review current level of care for sepsis patient',
    urNotes: 'Patient with sepsis. Currently IP. Review appropriateness of level of care.',
    isInternal: false,
    reviewFlags: [],
    createdAt: new Date('2025-06-11'),
    updatedAt: new Date('2025-06-11')
  }
];

// Sample Clinical Criteria
export const sampleClinicalCriteria: ClinicalCriteria[] = [
  {
    system: 'INTERQUAL',
    status: 'MET',
    diagnosis: 'Pneumonia',
    lastReviewDate: new Date('2025-06-14'),
    reviewedBy: 'UR Nurse Smith',
    notes: 'IQ criteria met for IP level of care. Patient requires IV antibiotics and monitoring.'
  },
  {
    system: 'INTERQUAL',
    status: 'MET',
    diagnosis: 'COPD Exacerbation',
    lastReviewDate: new Date('2025-06-13'),
    reviewedBy: 'UR Nurse Johnson',
    notes: 'IQ criteria met. Patient required respiratory support and monitoring.'
  },
  {
    system: 'INTERQUAL',
    status: 'MET',
    diagnosis: 'Acute MI',
    lastReviewDate: new Date('2025-06-12'),
    reviewedBy: 'UR Nurse Davis',
    notes: 'IQ criteria clearly met for cardiac monitoring and intervention.'
  }
];

// Sample P2P Activity Logs
export const sampleP2PActivityLogs: P2PActivityLog[] = [
  {
    id: 'p2p-001',
    caseId: '20250614-001',
    patientFin: '1232134124',
    patientName: 'GT',
    denialType: 'CONCURRENT',
    denialCategory: 'STATUS',
    p2pRequestedDate: new Date('2025-06-13'),
    p2pRequestedTime: '09:20',
    payerRepresentative: 'MD Jones',
    payerName: 'BCBS',
    outcome: 'IP_APPROVED',
    outcomeTimestamp: new Date('2025-06-13T14:07:00'),
    nextStep: 'Bill as IP',
    notes: 'Medical director agreed IP level of care was appropriate after review of documentation.',
    createdAt: new Date('2025-06-13'),
    updatedAt: new Date('2025-06-13'),
    createdBy: 'manoj-gurung-md'
  },
  {
    id: 'p2p-002',
    caseId: '20250614-002',
    patientFin: '1232144214',
    patientName: 'RH',
    denialType: 'RETROSPECTIVE',
    denialCategory: 'STATUS',
    p2pRequestedDate: new Date('2025-06-12'),
    p2pRequestedTime: '15:42',
    payerRepresentative: 'Dr Wikindele',
    payerName: 'BCBS',
    outcome: 'OBS_UPHELD',
    outcomeTimestamp: new Date('2025-06-13T11:03:00'),
    nextStep: 'Create Code 44 appeal',
    notes: 'Medical director maintained observation level despite documentation review.',
    createdAt: new Date('2025-06-12'),
    updatedAt: new Date('2025-06-13'),
    createdBy: 'yayra-musabek-md'
  },
  {
    id: 'p2p-003',
    caseId: '20250614-003',
    patientFin: '0120374123',
    patientName: 'RI',
    denialType: 'CONCURRENT',
    denialCategory: 'READMISSION',
    p2pRequestedDate: new Date('2025-06-12'),
    p2pRequestedTime: '10:10',
    payerRepresentative: 'Dr Patel',
    payerName: 'UHC',
    outcome: 'OVERTURNED',
    outcomeTimestamp: new Date('2025-06-12T16:55:00'),
    nextStep: 'Remove denial hold',
    notes: 'Readmission denial overturned. New acute event confirmed.',
    createdAt: new Date('2025-06-12'),
    updatedAt: new Date('2025-06-12'),
    createdBy: 'manoj-gurung-md'
  },
  {
    id: 'p2p-004',
    caseId: '20250614-004',
    patientFin: '123pioy423',
    patientName: 'MG',
    denialType: 'RETROSPECTIVE',
    denialCategory: 'STATUS',
    p2pRequestedDate: new Date('2025-06-11'),
    p2pRequestedTime: '08:15',
    payerRepresentative: 'Dr Manocchia',
    payerName: 'Blue Chip',
    outcome: 'DENIED_NEXT_LEVEL',
    outcomeTimestamp: new Date('2025-06-11T13:20:00'),
    nextStep: 'Generate 2nd-level letter',
    notes: 'Medical director denied appeal. Proceeding to next level appeal.',
    createdAt: new Date('2025-06-11'),
    updatedAt: new Date('2025-06-11'),
    createdBy: 'yayra-musabek-md'
  },
  {
    id: 'p2p-005',
    caseId: '20250614-005',
    patientFin: '1232134124',
    patientName: 'GT',
    denialType: 'CONCURRENT',
    denialCategory: 'STATUS',
    p2pRequestedDate: new Date('2025-06-11'),
    p2pRequestedTime: '07:45',
    payerRepresentative: 'Dr Cross',
    payerName: 'UHC',
    outcome: 'PHYSICIAN_UNAVAILABLE',
    outcomeTimestamp: new Date('2025-06-11T16:00:00'),
    nextStep: 'File CMS Grievance',
    notes: 'Attending physician not available for P2P call. Escalating to CMS.',
    createdAt: new Date('2025-06-11'),
    updatedAt: new Date('2025-06-11'),
    createdBy: 'manoj-gurung-md'
  }
];

// Sample PA Notes
export const samplePANotes: PANoteEntry[] = [
  {
    id: 'pa-note-001',
    taskId: 'task-002',
    patientFin: '1232144214',
    physicianId: 'manoj-gurung-md',
    physicianName: 'Dr. Manoj Gurung',
    noteContent: `Denial Review Completed:
- Denial Type: Retrospective
- Denial Reason: Delay in discharge
- Medical Record Review: Reviewed complete medical record for COPD exacerbation admission
- Clinical Assessment: Patient required IV steroids, nebulizer treatments, and close monitoring
- Recommendation: Initiate P2P with medical director
- Rationale: Documentation clearly supports IP level of care. Delay in discharge was due to patient condition, not administrative issues.`,
    noteType: 'REVIEW',
    isTemplate: true,
    templateUsed: 'denial_review',
    createdAt: new Date('2025-06-13T10:30:00'),
    updatedAt: new Date('2025-06-13T10:30:00'),
    version: 1
  },
  {
    id: 'pa-note-002',
    taskId: 'task-003',
    patientFin: '0120374123',
    physicianId: 'yayra-musabek-md',
    physicianName: 'Dr. Yayra Musabek',
    noteContent: `Readmission Review:
- Previous Admission: Chest pain, ruled out MI
- Current Admission: Acute STEMI
- Analysis: This is a new acute coronary event, not related to previous admission
- Recommendation: Appeal readmission denial
- Clinical Rationale: EKG changes and cardiac enzymes confirm new acute MI. Not a preventable readmission.`,
    noteType: 'REVIEW',
    isTemplate: false,
    createdAt: new Date('2025-06-12T14:15:00'),
    updatedAt: new Date('2025-06-12T14:15:00'),
    version: 1
  }
];

// Combined sample data
export const sampleData = {
  patients: samplePatients,
  tasks: sampleTasks,
  clinicalCriteria: sampleClinicalCriteria,
  p2pActivityLogs: sampleP2PActivityLogs,
  paNotes: samplePANotes
};
