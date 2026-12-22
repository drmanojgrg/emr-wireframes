// Central Hospital Mock Data Generator
// Comprehensive data service for Manoj Gurung, MD and Yayra Musabek, MD UR-PA System
// Place in src/services/kentHospitalMockData.ts

import { format, addDays, subDays, addHours, subHours } from 'date-fns';

// ========================================
// PHYSICIAN ADVISOR STATIC DATA
// ========================================

export const KENT_HOSPITAL_INFO = {
  name: 'Manoj Gurung, MD & Yayra Musabek, MD UR-PA System',
  location: 'Warwick, Rhode Island',
  address: '455 Toll Gate Road, Warwick, RI 02886',
  phone: '(401) 737-7000',
  website: 'www.kentri.org',
  beds: 359,
  founded: 1951,
  type: 'Non-profit Community Hospital',
  designation: 'Magnet Hospital',
  traumaLevel: 'Level II Trauma Center',
  cmiTarget: 1.65,
  cmiCurrent: 1.68
};

// Rhode Island ZIP codes and neighborhoods
export const RI_LOCATIONS = {
  zipcodes: ['02886', '02889', '02818', '02921', '02903', '02905', '02907', '02909', '02920'],
  cities: [
    'Warwick', 'Cranston', 'Providence', 'West Warwick', 'East Greenwich',
    'North Kingstown', 'South Kingstown', 'Coventry', 'Johnston', 'Pawtucket'
  ],
  neighborhoods: [
    'Conimicut', 'Apponaug', 'Hillsgrove', 'Gaspee Plateau', 'Warwick Neck',
    'Oakland Beach', 'Buttonwoods', 'Rocky Point', 'Potowomut', 'Cowesett'
  ]
};

// Medical Departments and Units
export const KENT_DEPARTMENTS = {
  emergency: 'Emergency Department',
  icu: 'Intensive Care Unit',
  cardiac: 'Cardiac Care Unit',
  medical: 'Medical/Surgical Units',
  observation: 'Observation Unit',
  maternity: 'Family Birth Center',
  pediatrics: 'Pediatric Unit',
  rehab: 'Rehabilitation Services',
  behavioral: 'Behavioral Health',
  oncology: 'Kent Cancer Center',
  surgical: 'Surgical Services',
  orthopedics: 'Orthopedic Center',
  cardiology: 'Heart and Vascular Center'
};

// Realistic Hospital Room Numbers
export const KENT_ROOM_NUMBERS = {
  ED: ['ED-1', 'ED-2', 'ED-3', 'ED-4', 'ED-5', 'ED-6', 'ED-7', 'ED-8', 'ED-9', 'ED-10', 'ED-11', 'ED-12'],
  ICU: ['ICU-201', 'ICU-202', 'ICU-203', 'ICU-204', 'ICU-205', 'ICU-206', 'ICU-207', 'ICU-208'],
  CCU: ['CCU-301', 'CCU-302', 'CCU-303', 'CCU-304', 'CCU-305', 'CCU-306'],
  MEDSURG_3: ['3A-301', '3A-302', '3A-303', '3A-304', '3A-305', '3B-310', '3B-311', '3B-312', '3B-313', '3B-314'],
  MEDSURG_4: ['4A-401', '4A-402', '4A-403', '4A-404', '4A-405', '4B-410', '4B-411', '4B-412', '4B-413', '4B-414'],
  MEDSURG_5: ['5A-501', '5A-502', '5A-503', '5A-504', '5A-505', '5B-510', '5B-511', '5B-512', '5B-513', '5B-514'],
  OBS: ['OBS-101', 'OBS-102', 'OBS-103', 'OBS-104', 'OBS-105', 'OBS-106', 'OBS-107', 'OBS-108'],
  OR: ['OR-1', 'OR-2', 'OR-3', 'OR-4', 'OR-5', 'OR-6', 'OR-7', 'OR-8'],
  PACU: ['PACU-1', 'PACU-2', 'PACU-3', 'PACU-4', 'PACU-5', 'PACU-6']
};

// Hospital Medical Staff (Based on typical Rhode Island hospital staff)
export const KENT_PHYSICIANS = {
  hospitalists: [
    { id: 'HOS001', name: 'Dr. Sarah Patterson, MD', specialty: 'Internal Medicine', department: 'Hospitalist' },
    { id: 'HOS002', name: 'Dr. Michael Chen, MD', specialty: 'Internal Medicine', department: 'Hospitalist' },
    { id: 'HOS003', name: 'Dr. Jennifer Rodriguez, MD', specialty: 'Family Medicine', department: 'Hospitalist' },
    { id: 'HOS004', name: 'Dr. David Kim, MD', specialty: 'Internal Medicine', department: 'Hospitalist' },
    { id: 'HOS005', name: 'Dr. Lisa Thompson, MD', specialty: 'Internal Medicine', department: 'Hospitalist' }
  ],
  emergency: [
    { id: 'EM001', name: 'Dr. Robert Sullivan, MD', specialty: 'Emergency Medicine', department: 'Emergency' },
    { id: 'EM002', name: 'Dr. Maria Santos, MD', specialty: 'Emergency Medicine', department: 'Emergency' },
    { id: 'EM003', name: 'Dr. James Murphy, MD', specialty: 'Emergency Medicine', department: 'Emergency' }
  ],
  surgeons: [
    { id: 'SUR001', name: 'Dr. William Anderson, MD', specialty: 'General Surgery', department: 'Surgery' },
    { id: 'SUR002', name: 'Dr. Patricia Lewis, MD', specialty: 'Orthopedic Surgery', department: 'Surgery' },
    { id: 'SUR003', name: 'Dr. Christopher Taylor, MD', specialty: 'Cardiac Surgery', department: 'Surgery' },
    { id: 'SUR004', name: 'Dr. Michelle Garcia, MD', specialty: 'Neurosurgery', department: 'Surgery' }
  ],
  specialists: [
    { id: 'CARD001', name: 'Dr. Thomas Wilson, MD', specialty: 'Cardiology', department: 'Cardiology' },
    { id: 'PUL001', name: 'Dr. Amanda Johnson, MD', specialty: 'Pulmonology', department: 'Pulmonology' },
    { id: 'NEU001', name: 'Dr. Kevin Brown, MD', specialty: 'Neurology', department: 'Neurology' },
    { id: 'ONC001', name: 'Dr. Nancy Davis, MD', specialty: 'Oncology', department: 'Oncology' },
    { id: 'ORTH001', name: 'Dr. Steven Miller, MD', specialty: 'Orthopedics', department: 'Orthopedics' }
  ],
  pathAdvisors: [
    { id: 'PA001', name: 'Dr. Manoj Musabek, MD', specialty: 'Internal Medicine', role: 'Physician Advisor', department: 'UR/PA' },
    { id: 'PA002', name: 'Dr. Rachel Cohen, MD', specialty: 'Family Medicine', role: 'Physician Advisor', department: 'UR/PA' },
    { id: 'PA003', name: 'Dr. Mark Stevens, MD', specialty: 'Emergency Medicine', role: 'Physician Advisor', department: 'UR/PA' }
  ]
};

// Hospital Nursing Staff
export const KENT_NURSING_STAFF = {
  urNurses: [
    { id: 'UR001', name: 'Lisa Martinez, RN', role: 'UR Nurse', department: 'Utilization Review', shift: 'Day' },
    { id: 'UR002', name: 'James Wilson, RN', role: 'UR Nurse', department: 'Utilization Review', shift: 'Day' },
    { id: 'UR003', name: 'Sarah Johnson, RN', role: 'Senior UR Nurse', department: 'Utilization Review', shift: 'Day' },
    { id: 'UR004', name: 'Michael Brown, RN', role: 'UR Nurse', department: 'Utilization Review', shift: 'Evening' }
  ],
  caseManagers: [
    { id: 'CM001', name: 'Jennifer Davis, RN', role: 'Case Manager', department: 'Case Management', shift: 'Day' },
    { id: 'CM002', name: 'Robert Taylor, RN', role: 'Case Manager', department: 'Case Management', shift: 'Day' },
    { id: 'CM003', name: 'Amanda White, RN', role: 'Senior Case Manager', department: 'Case Management', shift: 'Day' }
  ]
};

// Rhode Island Insurance Payers (Common in RI)
export const RI_INSURANCE_PAYERS = [
  'Blue Cross Blue Shield of Rhode Island',
  'UnitedHealthcare',
  'Aetna',
  'Cigna',
  'Medicare',
  'Medicaid (Rhode Island)',
  'Tufts Health Plan',
  'Harvard Pilgrim Health Care',
  'Beacon Health Options',
  'Neighborhood Health Plan of Rhode Island'
];

// Common Hospital Diagnoses
export const KENT_COMMON_DIAGNOSES = {
  cardiac: [
    { icd10: 'I21.9', description: 'Acute myocardial infarction, unspecified', drg: '280', severity: 'high' },
    { icd10: 'I50.9', description: 'Heart failure, unspecified', drg: '291', severity: 'medium' },
    { icd10: 'I48.91', description: 'Unspecified atrial fibrillation', drg: '308', severity: 'medium' },
    { icd10: 'I25.10', description: 'Atherosclerotic heart disease', drg: '286', severity: 'medium' }
  ],
  respiratory: [
    { icd10: 'J44.1', description: 'Chronic obstructive pulmonary disease with acute exacerbation', drg: '190', severity: 'medium' },
    { icd10: 'J18.9', description: 'Pneumonia, unspecified organism', drg: '193', severity: 'medium' },
    { icd10: 'J96.00', description: 'Acute respiratory failure', drg: '189', severity: 'high' }
  ],
  gastrointestinal: [
    { icd10: 'K92.2', description: 'Gastrointestinal hemorrhage, unspecified', drg: '377', severity: 'medium' },
    { icd10: 'K80.20', description: 'Calculus of gallbladder without obstruction', drg: '417', severity: 'low' },
    { icd10: 'K59.00', description: 'Constipation, unspecified', drg: '391', severity: 'low' }
  ],
  neurological: [
    { icd10: 'G93.1', description: 'Anoxic brain damage, not elsewhere classified', drg: '056', severity: 'high' },
    { icd10: 'I63.9', description: 'Cerebral infarction, unspecified', drg: '061', severity: 'high' },
    { icd10: 'G40.909', description: 'Epilepsy, unspecified, not intractable', drg: '100', severity: 'medium' }
  ],
  orthopedic: [
    { icd10: 'S72.001A', description: 'Fracture of unspecified part of neck of right femur', drg: '480', severity: 'medium' },
    { icd10: 'M79.3', description: 'Panniculitis, unspecified', drg: '557', severity: 'low' }
  ],
  general: [
    { icd10: 'R06.02', description: 'Shortness of breath', drg: '312', severity: 'low' },
    { icd10: 'R50.9', description: 'Fever, unspecified', drg: '312', severity: 'low' },
    { icd10: 'N39.0', description: 'Urinary tract infection, site not specified', drg: '689', severity: 'low' }
  ]
};

// ========================================
// MOCK DATA GENERATORS
// ========================================

export interface MockPatient {
  id: string;
  fin: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  age: number;
  gender: 'M' | 'F';
  address: {
    street: string;
    city: string;
    state: string;
    zipcode: string;
  };
  insurance: string;
  admissionDate: Date;
  dischargeDate?: Date;
  lengthOfStay: number;
  status: 'ADMITTED' | 'OBSERVATION' | 'DISCHARGED' | 'TRANSFERRED';
  billingClass: 'INPATIENT' | 'OBSERVATION' | 'EMERGENCY' | 'OUTPATIENT';
  room: string;
  unit: string;
  attendingPhysician: string;
  diagnoses: Array<{
    icd10: string;
    description: string;
    drg: string;
    severity: 'low' | 'medium' | 'high';
    isPrimary: boolean;
  }>;
  cmi: number;
  expectedLOS: number;
  denialRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  readmissionRisk: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface MockURTask {
  id: string;
  patient: MockPatient;
  taskType: 'ED_POINT_OF_ENTRY' | 'CONTINUED_STAY' | 'OBSERVATION_REVIEW' | 'SURGERY_REVIEW' | 'DISCHARGE_PLANNING';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  assignedTo: string;
  assignedRole: 'UR_NURSE' | 'PA' | 'CASE_MANAGER';
  createdDate: Date;
  dueDate: Date;
  completedDate?: Date;
  urNotes?: string;
  paNotes?: string;
  reviewCriteria: string;
  mcgResult?: 'MET' | 'NOT_MET' | 'BORDERLINE';
  interqualResult?: 'MET' | 'NOT_MET' | 'BORDERLINE';
  denialInfo?: {
    type: 'CONCURRENT' | 'RETROSPECTIVE';
    reason: string;
    payerReference: string;
    appealDeadline: Date;
    p2pRequired: boolean;
  };
  procedureType?: string;
  surgeryDate?: Date;
  cptCodes?: string[];
}

class KentHospitalMockDataGenerator {
  private patientCounter = 1000;
  private taskCounter = 5000;
  private finCounter = 100000;

  // Generate realistic Rhode Island names
  private generateRIName(gender: 'M' | 'F'): { firstName: string; lastName: string } {
    const maleNames = ['Michael', 'John', 'David', 'James', 'Robert', 'Christopher', 'Joseph', 'Matthew', 'Anthony', 'William'];
    const femaleNames = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen'];
    const lastNames = ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Miller', 'Moore', 'Anderson', 'Taylor', 'Thomas', 
                      'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez',
                      'Lewis', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'Hernandez', 'King', 'Wright', 'Lopez'];

    const firstName = gender === 'M' 
      ? maleNames[Math.floor(Math.random() * maleNames.length)]
      : femaleNames[Math.floor(Math.random() * femaleNames.length)];
    
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    return { firstName, lastName };
  }

  // Generate realistic RI address
  private generateRIAddress() {
    const streets = ['Main Street', 'Oak Street', 'Maple Avenue', 'Church Street', 'Park Avenue', 'First Street',
                    'Second Street', 'Third Street', 'Fourth Street', 'Washington Street', 'Lincoln Avenue',
                    'Jefferson Boulevard', 'Roosevelt Road', 'Kennedy Drive', 'Clinton Street'];
    
    const streetNumber = Math.floor(Math.random() * 9999) + 1;
    const street = streets[Math.floor(Math.random() * streets.length)];
    const city = RI_LOCATIONS.cities[Math.floor(Math.random() * RI_LOCATIONS.cities.length)];
    const zipcode = RI_LOCATIONS.zipcodes[Math.floor(Math.random() * RI_LOCATIONS.zipcodes.length)];

    return {
      street: `${streetNumber} ${street}`,
      city,
      state: 'RI',
      zipcode
    };
  }

  // Generate room assignment based on patient status
  private assignRoom(status: string, unit: string): string {
    switch (unit) {
      case 'Emergency Department':
        return KENT_ROOM_NUMBERS.ED[Math.floor(Math.random() * KENT_ROOM_NUMBERS.ED.length)];
      case 'Intensive Care Unit':
        return KENT_ROOM_NUMBERS.ICU[Math.floor(Math.random() * KENT_ROOM_NUMBERS.ICU.length)];
      case 'Cardiac Care Unit':
        return KENT_ROOM_NUMBERS.CCU[Math.floor(Math.random() * KENT_ROOM_NUMBERS.CCU.length)];
      case 'Observation Unit':
        return KENT_ROOM_NUMBERS.OBS[Math.floor(Math.random() * KENT_ROOM_NUMBERS.OBS.length)];
      case 'Surgical Services':
        return KENT_ROOM_NUMBERS.OR[Math.floor(Math.random() * KENT_ROOM_NUMBERS.OR.length)];
      default:
        // Medical/Surgical units
        const floor = Math.floor(Math.random() * 3) + 3; // Floors 3-5
        const rooms = floor === 3 ? KENT_ROOM_NUMBERS.MEDSURG_3 : 
                     floor === 4 ? KENT_ROOM_NUMBERS.MEDSURG_4 : 
                     KENT_ROOM_NUMBERS.MEDSURG_5;
        return rooms[Math.floor(Math.random() * rooms.length)];
    }
  }

  // Generate diagnoses with appropriate DRGs and CMI
  private generateDiagnoses(primaryCategory?: string): Array<{
    icd10: string;
    description: string;
    drg: string;
    severity: 'low' | 'medium' | 'high';
    isPrimary: boolean;
  }> {
    const categories = Object.keys(KENT_COMMON_DIAGNOSES) as Array<keyof typeof KENT_COMMON_DIAGNOSES>;
    const selectedCategory = primaryCategory || categories[Math.floor(Math.random() * categories.length)];
    const diagnosesInCategory = KENT_COMMON_DIAGNOSES[selectedCategory as keyof typeof KENT_COMMON_DIAGNOSES];
    
    const primaryDiagnosis = diagnosesInCategory[Math.floor(Math.random() * diagnosesInCategory.length)];
    
    const diagnoses = [{ ...primaryDiagnosis, isPrimary: true }];
    
    // Add secondary diagnoses (30% chance each)
    const allDiagnoses = Object.values(KENT_COMMON_DIAGNOSES).flat();
    for (let i = 0; i < 3; i++) {
      if (Math.random() < 0.3) {
        const secondaryDiagnosis = allDiagnoses[Math.floor(Math.random() * allDiagnoses.length)];
        if (!diagnoses.find(d => d.icd10 === secondaryDiagnosis.icd10)) {
          diagnoses.push({ ...secondaryDiagnosis, isPrimary: false });
        }
      }
    }
    
    return diagnoses as Array<{
      icd10: string;
      description: string;
      drg: string;
      severity: 'low' | 'medium' | 'high';
      isPrimary: boolean;
    }>;
  }

  // Calculate CMI based on DRGs
  private calculateCMI(diagnoses: Array<{ drg: string; severity: string }>): number {
    let baseCMI = 1.0;
    
    diagnoses.forEach(diagnosis => {
      const drgNum = parseInt(diagnosis.drg);
      if (drgNum < 100) baseCMI += 0.8; // High complexity
      else if (drgNum < 300) baseCMI += 0.4; // Medium complexity
      else baseCMI += 0.2; // Lower complexity
      
      if (diagnosis.severity === 'high') baseCMI += 0.3;
      else if (diagnosis.severity === 'medium') baseCMI += 0.15;
    });
    
    return Math.round(baseCMI * 100) / 100;
  }

  // Generate a single patient
  public generatePatient(overrides: Partial<MockPatient> = {}): MockPatient {
    const patientId = `PAT_${String(this.patientCounter++).padStart(6, '0')}`;
    const fin = `KH${String(this.finCounter++)}`;
    const mrn = `MR${String(Math.floor(Math.random() * 999999) + 100000)}`;
    
    const gender = Math.random() > 0.5 ? 'M' : 'F';
    const name = this.generateRIName(gender);
    const age = Math.floor(Math.random() * 80) + 18;
    const dateOfBirth = subDays(new Date(), age * 365 + Math.floor(Math.random() * 365));
    
    const admissionDate = subDays(new Date(), Math.floor(Math.random() * 30));
    const lengthOfStay = Math.floor(Math.random() * 15) + 1;
    
    const status = ['ADMITTED', 'OBSERVATION', 'DISCHARGED'][Math.floor(Math.random() * 3)] as MockPatient['status'];
    const billingClass = status === 'OBSERVATION' ? 'OBSERVATION' : 
                        status === 'ADMITTED' ? 'INPATIENT' : 
                        'INPATIENT' as MockPatient['billingClass'];
    
    const units = Object.values(KENT_DEPARTMENTS);
    const unit = units[Math.floor(Math.random() * units.length)];
    const room = this.assignRoom(status, unit);
    
    const allPhysicians = [
      ...KENT_PHYSICIANS.hospitalists,
      ...KENT_PHYSICIANS.emergency,
      ...KENT_PHYSICIANS.surgeons,
      ...KENT_PHYSICIANS.specialists
    ];
    const attendingPhysician = allPhysicians[Math.floor(Math.random() * allPhysicians.length)].name;
    
    const insurance = RI_INSURANCE_PAYERS[Math.floor(Math.random() * RI_INSURANCE_PAYERS.length)];
    const diagnoses = this.generateDiagnoses();
    const cmi = this.calculateCMI(diagnoses);
    const expectedLOS = Math.max(1, Math.floor(cmi * 3) + Math.floor(Math.random() * 3));
    
    const denialRisk = cmi > 2.0 ? 'HIGH' : cmi > 1.5 ? 'MEDIUM' : 'LOW';
    const readmissionRisk = age > 65 ? 'HIGH' : diagnoses.some(d => d.severity === 'high') ? 'MEDIUM' : 'LOW';

    return {
      id: patientId,
      fin,
      mrn,
      firstName: name.firstName,
      lastName: name.lastName,
      dateOfBirth,
      age,
      gender,
      address: this.generateRIAddress(),
      insurance,
      admissionDate,
      dischargeDate: status === 'DISCHARGED' ? addDays(admissionDate, lengthOfStay) : undefined,
      lengthOfStay,
      status,
      billingClass,
      room,
      unit,
      attendingPhysician,
      diagnoses,
      cmi,
      expectedLOS,
      denialRisk,
      readmissionRisk,
      ...overrides
    };
  }

  // Generate UR Task
  public generateURTask(patient: MockPatient, taskTypeOverride?: MockURTask['taskType']): MockURTask {
    const taskId = `TASK_${String(this.taskCounter++).padStart(6, '0')}`;
    
    const taskTypes: MockURTask['taskType'][] = ['ED_POINT_OF_ENTRY', 'CONTINUED_STAY', 'OBSERVATION_REVIEW', 'SURGERY_REVIEW', 'DISCHARGE_PLANNING'];
    const taskType = taskTypeOverride || taskTypes[Math.floor(Math.random() * taskTypes.length)];
    
    const priorities: MockURTask['priority'][] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
    const priority = patient.denialRisk === 'HIGH' ? 'HIGH' : priorities[Math.floor(Math.random() * priorities.length)];
    
    const statuses: MockURTask['status'][] = ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'OVERDUE'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    // Assign based on task type
    let assignedTo: string;
    let assignedRole: MockURTask['assignedRole'];
    
    if (taskType === 'ED_POINT_OF_ENTRY' || taskType === 'OBSERVATION_REVIEW') {
      assignedTo = KENT_NURSING_STAFF.urNurses[Math.floor(Math.random() * KENT_NURSING_STAFF.urNurses.length)].name;
      assignedRole = 'UR_NURSE';
    } else if (taskType === 'SURGERY_REVIEW' || priority === 'CRITICAL') {
      assignedTo = KENT_PHYSICIANS.pathAdvisors[Math.floor(Math.random() * KENT_PHYSICIANS.pathAdvisors.length)].name;
      assignedRole = 'PA';
    } else {
      assignedTo = KENT_NURSING_STAFF.caseManagers[Math.floor(Math.random() * KENT_NURSING_STAFF.caseManagers.length)].name;
      assignedRole = 'CASE_MANAGER';
    }
    
    const createdDate = subHours(new Date(), Math.floor(Math.random() * 72));
    const dueDate = addHours(createdDate, taskType === 'ED_POINT_OF_ENTRY' ? 4 : 24);
    
    const reviewCriteria = taskType === 'ED_POINT_OF_ENTRY' ? 'InterQual/MCG Initial Screening' :
                          taskType === 'CONTINUED_STAY' ? 'Medical Necessity Continued Stay' :
                          taskType === 'OBSERVATION_REVIEW' ? 'Observation to IP Conversion' :
                          taskType === 'SURGERY_REVIEW' ? 'Surgical Authorization Review' :
                          'Discharge Planning Criteria';
    
    const mcgResults = ['MET', 'NOT_MET', 'BORDERLINE'] as const;
    const mcgResult = mcgResults[Math.floor(Math.random() * mcgResults.length)];
    
    // Generate denial info for some tasks
    const denialInfo: MockURTask['denialInfo'] = Math.random() < 0.15 ? {
      type: (Math.random() > 0.5 ? 'CONCURRENT' : 'RETROSPECTIVE') as 'CONCURRENT' | 'RETROSPECTIVE',
      reason: 'Level of Care - Observation more appropriate',
      payerReference: `REF${Math.floor(Math.random() * 999999) + 100000}`,
      appealDeadline: addDays(new Date(), 30),
      p2pRequired: Math.random() > 0.6
    } : undefined;

    return {
      id: taskId,
      patient,
      taskType,
      priority,
      status,
      assignedTo,
      assignedRole,
      createdDate,
      dueDate,
      completedDate: status === 'COMPLETED' ? addHours(createdDate, Math.floor(Math.random() * 48)) : undefined,
      urNotes: `UR review completed for ${patient.firstName} ${patient.lastName}. ${reviewCriteria} applied.`,
      paNotes: assignedRole === 'PA' ? `PA review: Patient meets criteria for ${patient.billingClass}. CMI: ${patient.cmi}` : undefined,
      reviewCriteria,
      mcgResult,
      interqualResult: mcgResult,
      denialInfo,
      procedureType: taskType === 'SURGERY_REVIEW' ? ['Cholecystectomy', 'Appendectomy', 'Hernia Repair', 'Knee Replacement'][Math.floor(Math.random() * 4)] : undefined,
      surgeryDate: taskType === 'SURGERY_REVIEW' ? addDays(patient.admissionDate, 1) : undefined,
      cptCodes: taskType === 'SURGERY_REVIEW' ? ['47562', '44970', '49505', '27447'][Math.floor(Math.random() * 4)].split(',') : undefined
    };
  }

  // Generate batch data for dashboard
  public generateHospitalBatchData(patientCount: number = 50): {
    patients: MockPatient[];
    tasks: MockURTask[];
    metrics: {
      totalPatients: number;
      averageCMI: number;
      averageLOS: number;
      observationRate: number;
      denialRate: number;
      taskCompletionRate: number;
    };
  } {
    const patients = Array.from({ length: patientCount }, () => this.generatePatient());
    const tasks = patients.flatMap(patient => {
      const taskCount = Math.floor(Math.random() * 3) + 1;
      return Array.from({ length: taskCount }, () => this.generateURTask(patient));
    });

    const totalCMI = patients.reduce((sum, p) => sum + p.cmi, 0);
    const totalLOS = patients.reduce((sum, p) => sum + p.lengthOfStay, 0);
    const observationPatients = patients.filter(p => p.status === 'OBSERVATION').length;
    const deniedTasks = tasks.filter(t => t.denialInfo).length;
    const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;

    return {
      patients,
      tasks,
      metrics: {
        totalPatients: patients.length,
        averageCMI: Math.round((totalCMI / patients.length) * 100) / 100,
        averageLOS: Math.round((totalLOS / patients.length) * 100) / 100,
        observationRate: Math.round((observationPatients / patients.length) * 100),
        denialRate: Math.round((deniedTasks / tasks.length) * 100),
        taskCompletionRate: Math.round((completedTasks / tasks.length) * 100)
      }
    };
  }

  // Generate year-long historical data
  public generateYearData(year: number): {
    patients: MockPatient[];
    tasks: MockURTask[];
    monthlyMetrics: Array<{
      month: string;
      patients: number;
      cmi: number;
      los: number;
      denials: number;
      completions: number;
    }>;
  } {
    const patients: MockPatient[] = [];
    const tasks: MockURTask[] = [];
    const monthlyMetrics: Array<{
      month: string;
      patients: number;
      cmi: number;
      los: number;
      denials: number;
      completions: number;
    }> = [];

    for (let month = 0; month < 12; month++) {
      const monthlyPatients = Array.from({ length: Math.floor(Math.random() * 100) + 200 }, () => {
        const patient = this.generatePatient();
        // Set admission date to this month
        const admissionDate = new Date(year, month, Math.floor(Math.random() * 28) + 1);
        patient.admissionDate = admissionDate;
        if (patient.status === 'DISCHARGED') {
          patient.dischargeDate = addDays(admissionDate, patient.lengthOfStay);
        }
        return patient;
      });

      const monthlyTasks = monthlyPatients.flatMap(patient => {
        const taskCount = Math.floor(Math.random() * 2) + 1;
        return Array.from({ length: taskCount }, () => this.generateURTask(patient));
      });

      patients.push(...monthlyPatients);
      tasks.push(...monthlyTasks);

      const totalCMI = monthlyPatients.reduce((sum, p) => sum + p.cmi, 0);
      const totalLOS = monthlyPatients.reduce((sum, p) => sum + p.lengthOfStay, 0);
      const denials = monthlyTasks.filter(t => t.denialInfo).length;
      const completions = monthlyTasks.filter(t => t.status === 'COMPLETED').length;

      monthlyMetrics.push({
        month: format(new Date(year, month, 1), 'MMM yyyy'),
        patients: monthlyPatients.length,
        cmi: Math.round((totalCMI / monthlyPatients.length) * 100) / 100,
        los: Math.round((totalLOS / monthlyPatients.length) * 100) / 100,
        denials,
        completions: Math.round((completions / monthlyTasks.length) * 100)
      });
    }

    return { patients, tasks, monthlyMetrics };
  }
}

// Export singleton instance
export const kentHospitalData = new KentHospitalMockDataGenerator();

// Export helper functions for easy access
export const generateKentPatient = (overrides?: Partial<MockPatient>) => kentHospitalData.generatePatient(overrides);
export const generateKentTask = (patient: MockPatient, taskType?: MockURTask['taskType']) => kentHospitalData.generateURTask(patient, taskType);
export const generateKentBatchData = (count: number = 50) => kentHospitalData.generateHospitalBatchData(count);
export const generateKentYearData = (year: number = 2024) => kentHospitalData.generateYearData(year);

// Default export for convenient importing
export default kentHospitalData;
