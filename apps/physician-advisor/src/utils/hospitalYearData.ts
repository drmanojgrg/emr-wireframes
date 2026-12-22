import { Patient, Task, P2PActivityLog, PANoteEntry, ClinicalCriteria, TaskType, P2PActivityOutcome } from '@/types';

// Hospital configuration for 250-bed facility
const HOSPITAL_CONFIG = {
  totalBeds: 250,
  averageOccupancy: 0.85, // 85% occupancy
  averageLOS: 4.2, // days
  totalDischargesPerYear: 18750, // ~51 discharges per day
  totalAdmissionsPerYear: 18750,
  observationRate: 0.18, // 18% - within target of ≤20%
  denialRate: 0.12, // 12% of cases denied
  overturnRate: 0.45, // 45% overturn rate - within target
  p2pSuccessRate: 0.42, // 42% P2P success rate
  caseMixIndex: 1.32, // Average CMI
  geometricMeanLOS: 4.0, // GmLOS for comparison
};

// Payer mix realistic for US hospital
const PAYER_MIX = [
  { name: 'Medicare', percentage: 0.45, denialRate: 0.08 },
  { name: 'Medicaid', percentage: 0.25, denialRate: 0.15 },
  { name: 'BCBS', percentage: 0.12, denialRate: 0.10 },
  { name: 'UHC', percentage: 0.08, denialRate: 0.14 },
  { name: 'Aetna', percentage: 0.05, denialRate: 0.12 },
  { name: 'Humana', percentage: 0.03, denialRate: 0.11 },
  { name: 'Commercial', percentage: 0.02, denialRate: 0.09 },
];

// Common diagnoses with DRG codes and typical LOS
const COMMON_DIAGNOSES = [
  // Medical diagnoses
  { description: 'Pneumonia', drgCode: '177', icdCode: 'J18.9', avgLOS: 4.5, cmi: 1.3, observationRate: 0.12 },
  { description: 'CHF', drgCode: '291', icdCode: 'I50.9', avgLOS: 4.8, cmi: 1.5, observationRate: 0.18 },
  { description: 'COPD Exacerbation', drgCode: '190', icdCode: 'J44.1', avgLOS: 4.2, cmi: 1.2, observationRate: 0.15 },
  { description: 'Acute MI', drgCode: '280', icdCode: 'I21.9', avgLOS: 3.8, cmi: 1.7, observationRate: 0.05 },
  { description: 'Sepsis', drgCode: '871', icdCode: 'A41.9', avgLOS: 6.2, cmi: 1.9, observationRate: 0.08 },
  { description: 'Stroke', drgCode: '064', icdCode: 'I63.9', avgLOS: 5.5, cmi: 1.6, observationRate: 0.06 },
  { description: 'Diabetes complications', drgCode: '637', icdCode: 'E11.9', avgLOS: 3.5, cmi: 1.1, observationRate: 0.25 },
  { description: 'Cellulitis', drgCode: '602', icdCode: 'L03.90', avgLOS: 3.8, cmi: 1.0, observationRate: 0.32 },
  { description: 'UTI', drgCode: '690', icdCode: 'N39.0', avgLOS: 3.2, cmi: 0.9, observationRate: 0.35 },
  { description: 'Chest Pain', drgCode: '313', icdCode: 'R06.02', avgLOS: 2.1, cmi: 0.8, observationRate: 0.45 },
  { description: 'Syncope', drgCode: '312', icdCode: 'R55', avgLOS: 2.3, cmi: 0.9, observationRate: 0.40 },
  { description: 'GI Bleeding', drgCode: '377', icdCode: 'K92.2', avgLOS: 3.9, cmi: 1.4, observationRate: 0.15 },
  { description: 'Kidney Injury', drgCode: '683', icdCode: 'N17.9', avgLOS: 4.1, cmi: 1.3, observationRate: 0.18 },
  { description: 'Appendicitis', drgCode: '338', icdCode: 'K35.9', avgLOS: 2.8, cmi: 1.1, observationRate: 0.08 },
  { description: 'Cholecystitis', drgCode: '419', icdCode: 'K80.20', avgLOS: 3.4, cmi: 1.2, observationRate: 0.12 },
];

// Comprehensive surgical procedures dataset - mix of IPO and non-IPO procedures
const SURGICAL_PROCEDURES = [
  // IPO Procedures (Medicare Inpatient Only List)
  { 
    description: 'CABG - Coronary Artery Bypass Graft', 
    drgCode: '231', 
    icdCode: 'I25.10',
    cptCode: '33533',
    avgLOS: 7.2, 
    cmi: 2.8, 
    observationRate: 0.0, // IPO - no observation
    isIPO: true,
    complexity: 'complex',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 1.0 // 100% require prior auth
  },
  { 
    description: 'Whipple Procedure - Pancreaticoduodenectomy', 
    drgCode: '405', 
    icdCode: 'C25.9',
    cptCode: '48150',
    avgLOS: 12.5, 
    cmi: 3.5, 
    observationRate: 0.0,
    isIPO: true,
    complexity: 'complex',
    approach: 'open',
    woundClass: 'clean_contaminated',
    anesthesia: 'general',
    priorAuthRate: 1.0
  },
  { 
    description: 'Liver Transplant', 
    drgCode: '006', 
    icdCode: 'K72.90',
    cptCode: '47135',
    avgLOS: 18.3, 
    cmi: 4.2, 
    observationRate: 0.0,
    isIPO: true,
    complexity: 'complex',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 1.0
  },
  { 
    description: 'Total Hip Replacement', 
    drgCode: '469', 
    icdCode: 'M16.10',
    cptCode: '27130',
    avgLOS: 3.2, 
    cmi: 1.8, 
    observationRate: 0.0,
    isIPO: true,
    complexity: 'major',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 1.0
  },
  { 
    description: 'Total Knee Replacement', 
    drgCode: '470', 
    icdCode: 'M17.10',
    cptCode: '27447',
    avgLOS: 3.5, 
    cmi: 1.9, 
    observationRate: 0.0,
    isIPO: true,
    complexity: 'major',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 1.0
  },
  { 
    description: 'Open Colectomy', 
    drgCode: '329', 
    icdCode: 'K57.30',
    cptCode: '44150',
    avgLOS: 6.8, 
    cmi: 2.1, 
    observationRate: 0.0,
    isIPO: true,
    complexity: 'major',
    approach: 'open',
    woundClass: 'clean_contaminated',
    anesthesia: 'general',
    priorAuthRate: 1.0
  },
  
  // Non-IPO Procedures (can be outpatient or inpatient based on risk)
  { 
    description: 'Laparoscopic Cholecystectomy', 
    drgCode: '419', 
    icdCode: 'K80.20',
    cptCode: '47562',
    avgLOS: 1.8, 
    cmi: 1.2, 
    observationRate: 0.35, // Can be observation
    isIPO: false,
    complexity: 'moderate',
    approach: 'laparoscopic',
    woundClass: 'clean_contaminated',
    anesthesia: 'general',
    priorAuthRate: 0.25 // 25% require prior auth based on risk
  },
  { 
    description: 'Laparoscopic Appendectomy', 
    drgCode: '338', 
    icdCode: 'K35.9',
    cptCode: '44970',
    avgLOS: 2.1, 
    cmi: 1.1, 
    observationRate: 0.30,
    isIPO: false,
    complexity: 'moderate',
    approach: 'laparoscopic',
    woundClass: 'clean_contaminated',
    anesthesia: 'general',
    priorAuthRate: 0.20
  },
  { 
    description: 'Laparoscopic Fundoplication', 
    drgCode: '326', 
    icdCode: 'K21.9',
    cptCode: '43280',
    avgLOS: 1.5, 
    cmi: 1.0, 
    observationRate: 0.40,
    isIPO: false,
    complexity: 'moderate',
    approach: 'laparoscopic',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.15
  },
  { 
    description: 'Inguinal Hernia Repair', 
    drgCode: '392', 
    icdCode: 'K40.90',
    cptCode: '49505',
    avgLOS: 1.2, 
    cmi: 0.9, 
    observationRate: 0.55,
    isIPO: false,
    complexity: 'moderate',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.10
  },
  { 
    description: 'Arthroscopic Knee Surgery', 
    drgCode: '510', 
    icdCode: 'M23.90',
    cptCode: '29881',
    avgLOS: 0.5, 
    cmi: 0.7, 
    observationRate: 0.75,
    isIPO: false,
    complexity: 'minor',
    approach: 'endoscopic',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.05
  },
  { 
    description: 'Breast Biopsy', 
    drgCode: '582', 
    icdCode: 'N60.00',
    cptCode: '19081',
    avgLOS: 0.2, 
    cmi: 0.6, 
    observationRate: 0.85,
    isIPO: false,
    complexity: 'minor',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'local',
    priorAuthRate: 0.02
  },
  { 
    description: 'Thyroidectomy', 
    drgCode: '626', 
    icdCode: 'E04.9',
    cptCode: '60240',
    avgLOS: 2.3, 
    cmi: 1.4, 
    observationRate: 0.25,
    isIPO: false,
    complexity: 'moderate',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.30
  },
  { 
    description: 'Carotid Endarterectomy', 
    drgCode: '036', 
    icdCode: 'I65.20',
    cptCode: '35301',
    avgLOS: 3.1, 
    cmi: 1.7, 
    observationRate: 0.10,
    isIPO: false,
    complexity: 'major',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.60
  },
  { 
    description: 'Lumbar Spinal Fusion', 
    drgCode: '453', 
    icdCode: 'M51.36',
    cptCode: '22612',
    avgLOS: 4.5, 
    cmi: 2.3, 
    observationRate: 0.05,
    isIPO: false,
    complexity: 'major',
    approach: 'open',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.75
  },
  { 
    description: 'Robotic Prostatectomy', 
    drgCode: '713', 
    icdCode: 'C61',
    cptCode: '55866',
    avgLOS: 2.8, 
    cmi: 1.6, 
    observationRate: 0.15,
    isIPO: false,
    complexity: 'major',
    approach: 'robotic',
    woundClass: 'clean',
    anesthesia: 'general',
    priorAuthRate: 0.45
  }
];

// Combined diagnoses for realistic hospital mix (60% medical, 40% surgical)
const ALL_DIAGNOSES = [
  ...COMMON_DIAGNOSES.map(d => ({ ...d, isSurgical: false })),
  ...SURGICAL_PROCEDURES.map(p => ({ ...p, isSurgical: true }))
];

// Seasonal patterns for admissions
const SEASONAL_MULTIPLIERS: Record<number, number> = {
  // Winter months higher for respiratory
  1: 1.25,  // January
  2: 1.20,  // February
  3: 1.10,  // March
  4: 0.95,  // April
  5: 0.90,  // May
  6: 0.85,  // June
  7: 0.88,  // July
  8: 0.90,  // August
  9: 0.95,  // September
  10: 1.05, // October
  11: 1.15, // November
  12: 1.22, // December
};

// Generate random patient names and identifiers
const generatePatientIdentifier = (index: number) => {
  const firstNames = ['John', 'Mary', 'Robert', 'Patricia', 'James', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth',
    'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Christopher', 'Karen',
    'Charles', 'Nancy', 'Daniel', 'Lisa', 'Matthew', 'Betty', 'Anthony', 'Helen', 'Mark', 'Sandra',
    'Donald', 'Donna', 'Steven', 'Carol', 'Paul', 'Ruth', 'Andrew', 'Sharon', 'Joshua', 'Michelle',
    'Kenneth', 'Laura', 'Kevin', 'Sarah', 'Brian', 'Kimberly', 'George', 'Deborah', 'Timothy', 'Dorothy'];
  
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
    'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
    'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
    'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
    'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];

  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
  
  return {
    firstName,
    lastName,
    fin: `KH${(index + 1000000).toString().substring(1)}`, // KH123456 format
    mrn: `${(index + 100000).toString().substring(1)}` // 12345 format
  };
};

// Generate random date within year
const generateRandomDate = (year: number, month?: number) => {
  const startDate = month ? new Date(year, month - 1, 1) : new Date(year, 0, 1);
  const endDate = month ? new Date(year, month, 0) : new Date(year + 1, 0, 1);
  const randomTime = startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime());
  return new Date(randomTime);
};

// Generate realistic LOS based on diagnosis
const generateLOS = (diagnosis: typeof COMMON_DIAGNOSES[0], isObservation: boolean = false): number => {
  if (isObservation) return Math.random() < 0.5 ? 1 : 2; // Observation mostly 1-2 days
  
  const baseLOS = diagnosis.avgLOS;
  const variation = baseLOS * 0.3; // 30% variation
  const los = baseLOS + (Math.random() - 0.5) * variation;
  return Math.max(1, Math.round(los));
};

// Generate one year of hospital data
export const generateHospitalYearData = (year: number = 2024) => {
  const patients: Patient[] = [];
  const tasks: Task[] = [];
  const p2pLogs: P2PActivityLog[] = [];
  const paNotes: PANoteEntry[] = [];
  const clinicalCriteria: ClinicalCriteria[] = [];

  let patientIndex = 0;
  let taskIndex = 0;
  let p2pIndex = 0;
  let noteIndex = 0;

  // Generate monthly data
  for (let month = 1; month <= 12; month++) {
    const monthlyMultiplier = SEASONAL_MULTIPLIERS[month];
    const monthlyDischarges = Math.round((HOSPITAL_CONFIG.totalDischargesPerYear / 12) * monthlyMultiplier);
    
    for (let i = 0; i < monthlyDischarges; i++) {
      const patientId = generatePatientIdentifier(patientIndex);
      const diagnosis = ALL_DIAGNOSES[Math.floor(Math.random() * ALL_DIAGNOSES.length)];
      const payer = PAYER_MIX[Math.floor(Math.random() * PAYER_MIX.length)];
      
      // Determine if observation status - IPO procedures cannot be observation
      const isIPO = 'isIPO' in diagnosis && diagnosis.isIPO;
      const isObservation = isIPO ? false : Math.random() < diagnosis.observationRate;
      const billingClass = isObservation ? 'OBS' : 'IP';
      
      // Generate admission and discharge dates
      const admissionDate = generateRandomDate(year, month);
      const los = generateLOS(diagnosis, isObservation);
      const dischargeDate = new Date(admissionDate.getTime() + los * 24 * 60 * 60 * 1000);
      
      // Generate age-appropriate demographics
      const age = Math.floor(Math.random() * 40) + 45; // 45-85 years old
      const birthYear = year - age;
      const dateOfBirth = new Date(birthYear, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
      
      // Create patient
      const isReadmissionCase = Math.random() < 0.12; // 12% readmission rate
      const patient: Patient = {
        fin: patientId.fin,
        mrn: patientId.mrn,
        firstName: patientId.firstName,
        lastName: patientId.lastName,
        dateOfBirth,
        admissionDate,
        dischargeDate,
        billingClass,
        lengthOfStay: los,
        insurance: payer.name,
        payerFlags: payer.name === 'Medicare' ? ['SNF_ELIGIBLE'] : [],
        currentStatus: 'DISCHARGED',
        room: `${Math.floor(Math.random() * 3) + 1}${Math.floor(Math.random() * 50) + 1}${['A', 'B', 'C'][Math.floor(Math.random() * 3)]}`,
        attendingPhysician: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones'][Math.floor(Math.random() * 5)]}`,
        diagnoses: [{
          type: 'CURRENT',
          description: diagnosis.description,
          drgCode: diagnosis.drgCode,
          icdCode: diagnosis.icdCode,
          isPrimary: true,
          ...('cptCode' in diagnosis && { cptCode: diagnosis.cptCode }),
          ...('complexity' in diagnosis && { complexity: diagnosis.complexity }),
          ...('approach' in diagnosis && { approach: diagnosis.approach }),
          ...('woundClass' in diagnosis && { woundClass: diagnosis.woundClass }),
          ...('anesthesia' in diagnosis && { anesthesia: diagnosis.anesthesia })
        }],
        problemList: [diagnosis.description],
        isReadmission: isReadmissionCase,
        ...(isReadmissionCase && { readmissionDays: Math.floor(Math.random() * 30) + 1 }),
        admissionType: Math.random() < 0.8 ? 'Emergency' : 'Elective'
      };

      patients.push(patient);

      // Generate various types of tasks (not just denials)
      const isDenied = Math.random() < (payer.denialRate * (isObservation ? 0.5 : 1.0));
      const isSurgical = 'isSurgical' in diagnosis && diagnosis.isSurgical;
      const priorAuthRate = 'priorAuthRate' in diagnosis ? Number(diagnosis.priorAuthRate) : 0;
      const requiresSurgicalPriorAuth = isSurgical && Math.random() < priorAuthRate;
      
      // Generate additional review tasks (not just denials)
      const needsLevelOfCareReview = Math.random() < 0.35; // 35% of cases need review
      const needsContinuedStayReview = isObservation && los > 2 && Math.random() < 0.60; // 60% of obs >2 days
      const needsProviderLiabilityReview = isDenied && Math.random() < 0.25; // 25% of denials
      const needsP2PQueue = Math.random() < 0.08; // 8% go to P2P queue
      const needsReadmissionReview = isReadmissionCase && Math.random() < 0.80; // 80% of readmissions
      
      // Generate surgical prior authorization tasks
      if (requiresSurgicalPriorAuth) {
        const surgicalTaskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}-surgical`;
        const isCompleted = Math.random() < 0.90;
        
        const surgicalTask: Task = {
          id: surgicalTaskId,
          patientFin: patient.fin,
          taskType: 'LEVEL_OF_CARE_REVIEW' as TaskType, // Using existing task type for now
          status: isCompleted ? 'COMPLETED' : 'PENDING',
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() - Math.random() * 24 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 24 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() - Math.random() * 12 * 60 * 60 * 1000) }),
          title: `Surgical Prior Auth - ${patient.firstName} ${patient.lastName}`,
          description: `Prior authorization required for ${diagnosis.description}`,
          urNotes: `${payer.name} requires prior authorization for ${diagnosis.description}. ${isIPO ? 'IPO procedure' : 'Expected LOS > 3 days'} triggers review.`,
          ...(isCompleted && { 
            paNotes: `${isIPO ? 'IPO procedure approved for IP status' : 'ACS risk assessment completed. Expected LOS justified.'} Prior authorization ${Math.random() < 0.85 ? 'approved' : 'requires additional review'}.` 
          }),
          ...(isCompleted && { 
            paOutcome: Math.random() < 0.85 ? 'INPATIENT' : 'OBSERVATION' 
          }),
          isInternal: false,
          reviewFlags: isIPO ? ['IPO_PROCEDURE'] : ['ACS_RISK_ASSESSMENT', 'SURGICAL_PRIOR_AUTH'],
          createdAt: new Date(admissionDate.getTime() - Math.random() * 24 * 60 * 60 * 1000),
          updatedAt: new Date(admissionDate.getTime() - Math.random() * 12 * 60 * 60 * 1000),
          ...(isCompleted && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' })
        };

        tasks.push(surgicalTask);
        taskIndex++;
      }

      // Generate Level of Care Review tasks
      if (needsLevelOfCareReview) {
        const locTaskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}-loc`;
        const isCompleted = Math.random() < 0.75;
        
        const locTask: Task = {
          id: locTaskId,
          patientFin: patient.fin,
          taskType: 'LEVEL_OF_CARE_REVIEW',
          status: isCompleted ? 'COMPLETED' : (Math.random() < 0.3 ? 'IN_PROGRESS' : 'PENDING'),
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() + Math.random() * 12 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 24 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() + (Math.random() * 18 + 6) * 60 * 60 * 1000) }),
          title: `Level of Care Review - ${patient.firstName} ${patient.lastName}`,
          description: `Review ${billingClass} appropriateness for ${diagnosis.description}`,
          urNotes: `Patient admitted for ${diagnosis.description}. Please review level of care appropriateness.`,
          ...(isCompleted && { 
            paNotes: `Reviewed medical records and clinical criteria. ${billingClass} level of care ${Math.random() < 0.8 ? 'appropriate' : 'questionable'} for current condition.` 
          }),
          ...(isCompleted && { 
            paOutcome: Math.random() < 0.8 ? (billingClass === 'IP' ? 'INPATIENT' : 'OBSERVATION') : (billingClass === 'IP' ? 'OBSERVATION' : 'INPATIENT') 
          }),
          isInternal: Math.random() < 0.2,
          reviewFlags: isObservation ? ['OBSERVATION_REVIEW'] : ['INPATIENT_REVIEW'],
          createdAt: new Date(admissionDate.getTime() + Math.random() * 6 * 60 * 60 * 1000),
          updatedAt: new Date(admissionDate.getTime() + Math.random() * 18 * 60 * 60 * 1000),
          ...(isCompleted && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' })
        };

        tasks.push(locTask);
        taskIndex++;
      }

      // Generate Continued Stay Review tasks
      if (needsContinuedStayReview) {
        const csrTaskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}-csr`;
        const isCompleted = Math.random() < 0.70;
        
        const csrTask: Task = {
          id: csrTaskId,
          patientFin: patient.fin,
          taskType: 'CONTINUED_STAY_REVIEW',
          status: isCompleted ? 'COMPLETED' : (Math.random() < 0.4 ? 'IN_PROGRESS' : 'PENDING'),
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() + 48 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 72 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() + (Math.random() * 24 + 48) * 60 * 60 * 1000) }),
          title: `Continued Stay Review - ${patient.firstName} ${patient.lastName}`,
          description: `Review continued ${billingClass} stay for ${diagnosis.description}`,
          urNotes: `Patient on ${billingClass} status for ${los} days. Review continued stay appropriateness.`,
          ...(isCompleted && { 
            paNotes: `Reviewed continued stay criteria. ${Math.random() < 0.7 ? 'Continued stay appropriate' : 'Recommend discharge planning'} for current condition.` 
          }),
          ...(isCompleted && { 
            paOutcome: Math.random() < 0.7 ? 'CONTINUE_STAY' : 'DISCHARGE_PLAN' 
          }),
          isInternal: Math.random() < 0.15,
          reviewFlags: ['CONTINUED_STAY', 'DISCHARGE_PLANNING'],
          createdAt: new Date(admissionDate.getTime() + 48 * 60 * 60 * 1000),
          updatedAt: new Date(admissionDate.getTime() + Math.random() * 24 * 60 * 60 * 1000 + 48 * 60 * 60 * 1000),
          ...(isCompleted && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' })
        };

        tasks.push(csrTask);
        taskIndex++;
      }

      // Generate Provider Liability Review tasks
      if (needsProviderLiabilityReview) {
        const plrTaskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}-plr`;
        const isCompleted = Math.random() < 0.60;
        
        const plrTask: Task = {
          id: plrTaskId,
          patientFin: patient.fin,
          taskType: 'PROVIDER_LIABILITY_REVIEW',
          status: isCompleted ? 'COMPLETED' : (Math.random() < 0.3 ? 'IN_PROGRESS' : 'PENDING'),
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() + 24 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 72 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() + (Math.random() * 48 + 24) * 60 * 60 * 1000) }),
          title: `Provider Liability Review - ${patient.firstName} ${patient.lastName}`,
          description: `Review potential provider liability for ${diagnosis.description}`,
          urNotes: `${payer.name} denial may result in provider liability. Review documentation and liability risk.`,
          ...(isCompleted && { 
            paNotes: `Reviewed provider liability risk. ${Math.random() < 0.6 ? 'Low liability risk' : 'Moderate liability risk'} identified.` 
          }),
          ...(isCompleted && { 
            paOutcome: Math.random() < 0.6 ? 'LOW_LIABILITY' : 'MODERATE_LIABILITY' 
          }),
          isInternal: Math.random() < 0.25,
          reviewFlags: ['PROVIDER_LIABILITY', 'DOCUMENTATION_REVIEW'],
          createdAt: new Date(admissionDate.getTime() + 24 * 60 * 60 * 1000),
          updatedAt: new Date(admissionDate.getTime() + Math.random() * 48 * 60 * 60 * 1000 + 24 * 60 * 60 * 1000),
          ...(isCompleted && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' })
        };

        tasks.push(plrTask);
        taskIndex++;
      }

      // Generate P2P Queue tasks
      if (needsP2PQueue) {
        const p2pTaskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}-p2p`;
        const isCompleted = Math.random() < 0.80;
        
        const p2pTask: Task = {
          id: p2pTaskId,
          patientFin: patient.fin,
          taskType: 'P2P_QUEUE',
          status: isCompleted ? 'COMPLETED' : (Math.random() < 0.4 ? 'IN_PROGRESS' : 'PENDING'),
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() + 12 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 48 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() + (Math.random() * 36 + 12) * 60 * 60 * 1000) }),
          title: `P2P Queue - ${patient.firstName} ${patient.lastName}`,
          description: `Peer-to-peer discussion scheduled for ${diagnosis.description}`,
          urNotes: `P2P requested with ${payer.name} medical director. Prepare clinical justification.`,
          ...(isCompleted && { 
            paNotes: `P2P completed. ${Math.random() < 0.42 ? 'Successful outcome' : 'Unsuccessful outcome'} achieved.` 
          }),
          ...(isCompleted && { 
            paOutcome: Math.random() < 0.42 ? 'P2P_SUCCESS' : 'P2P_UNSUCCESSFUL' 
          }),
          isInternal: false,
          reviewFlags: ['P2P_SCHEDULED', 'PAYER_COMMUNICATION'],
          createdAt: new Date(admissionDate.getTime() + 12 * 60 * 60 * 1000),
          updatedAt: new Date(admissionDate.getTime() + Math.random() * 36 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000),
          ...(isCompleted && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' })
        };

        tasks.push(p2pTask);
        taskIndex++;
      }

      // Generate Readmission Review tasks
      if (needsReadmissionReview) {
        const readmitTaskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}-readmit`;
        const isCompleted = Math.random() < 0.85;
        
        const readmitTask: Task = {
          id: readmitTaskId,
          patientFin: patient.fin,
          taskType: 'READMISSION_DENIAL_REVIEW',
          status: isCompleted ? 'COMPLETED' : (Math.random() < 0.2 ? 'IN_PROGRESS' : 'PENDING'),
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() + 6 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 24 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() + (Math.random() * 18 + 6) * 60 * 60 * 1000) }),
          title: `Readmission Review - ${patient.firstName} ${patient.lastName}`,
          description: `Review ${patient.readmissionDays}-day readmission for ${diagnosis.description}`,
          urNotes: `Patient readmitted within ${patient.readmissionDays} days. Review for relatedness and appropriateness.`,
          ...(isCompleted && { 
            paNotes: `Reviewed readmission case. ${Math.random() < 0.7 ? 'Unrelated' : 'Related'} to previous admission.` 
          }),
          ...(isCompleted && { 
            paOutcome: Math.random() < 0.7 ? 'UNRELATED_READMISSION' : 'RELATED_READMISSION' 
          }),
          isInternal: Math.random() < 0.3,
          reviewFlags: ['READMISSION_REVIEW', '30_DAY_READMIT'],
          createdAt: new Date(admissionDate.getTime() + 6 * 60 * 60 * 1000),
          updatedAt: new Date(admissionDate.getTime() + Math.random() * 18 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000),
          ...(isCompleted && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' })
        };

        tasks.push(readmitTask);
        taskIndex++;
      }
      
      // Generate denial tasks (existing logic)
      if (isDenied) {
        const denialTypes = ['STATUS_DENIAL_REVIEW', 'LEVEL_OF_CARE_REVIEW', 'CONTINUED_STAY_REVIEW'];
        const denialType = denialTypes[Math.floor(Math.random() * denialTypes.length)];
        
        const taskId = `task-${year}-${taskIndex.toString().padStart(6, '0')}`;
        const isCompleted = Math.random() < 0.85;
        const hasPaNotes = Math.random() < 0.85;
        const hasPaOutcome = Math.random() < 0.85;
        const hasCompletedBy = Math.random() < 0.85;
        
        const task: Task = {
          id: taskId,
          patientFin: patient.fin,
          taskType: denialType as TaskType,
          status: isCompleted ? 'COMPLETED' : 'PENDING',
          assignedBy: 'ur-nurse-001',
          assignedTo: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md',
          assignedDate: new Date(admissionDate.getTime() + Math.random() * 24 * 60 * 60 * 1000),
          dueDate: new Date(admissionDate.getTime() + 48 * 60 * 60 * 1000),
          ...(isCompleted && { completedDate: new Date(admissionDate.getTime() + (Math.random() * 24 + 2) * 60 * 60 * 1000) }),
          title: `${denialType.replace(/_/g, ' ')} - ${patient.firstName} ${patient.lastName}`,
          description: `Review ${billingClass} status for ${diagnosis.description}`,
          urNotes: `${payer.name} denied ${billingClass} level of care. Review documentation and determine appropriateness.`,
          ...(hasPaNotes && { paNotes: `Reviewed medical records. Documentation ${Math.random() < 0.7 ? 'supports' : 'does not support'} ${billingClass} level of care.` }),
          ...(hasPaOutcome && { paOutcome: Math.random() < 0.45 ? 'INITIATE_P2P' : 'ACCEPT_DENIAL' }),
          isInternal: Math.random() < 0.1,
          reviewFlags: [],
          createdAt: admissionDate,
          updatedAt: new Date(admissionDate.getTime() + Math.random() * 48 * 60 * 60 * 1000),
          ...(hasCompletedBy && { completedBy: Math.random() < 0.7 ? 'manoj-gurung-md' : 'yayra-musabek-md' }),
          denialInfo: {
            type: Math.random() < 0.6 ? 'CONCURRENT' : 'RETROSPECTIVE',
            reason: ['Level of care', 'Documentation', 'Medical necessity', 'Delay in discharge'][Math.floor(Math.random() * 4)],
            denialDays: Math.floor(Math.random() * 3) + 1,
            cmMartData: {
              patientFin: patient.fin,
              denialType: Math.random() < 0.6 ? 'CONCURRENT' : 'RETROSPECTIVE',
              denialReason: ['Level of care', 'Documentation', 'Medical necessity'][Math.floor(Math.random() * 3)],
              denialDays: Math.floor(Math.random() * 3) + 1,
              insurance: payer.name,
              drgCode: diagnosis.drgCode,
              lastUpdated: admissionDate
            },
            isAppealable: true,
            appealDeadline: new Date(dischargeDate.getTime() + 14 * 24 * 60 * 60 * 1000)
          }
        };

        tasks.push(task);

        // Generate P2P logs for cases that went to P2P
        if (task.paOutcome === 'INITIATE_P2P') {
          const p2pCaseId = `${year}${month.toString().padStart(2, '0')}${Math.floor(Math.random() * 31) + 1}-${p2pIndex.toString().padStart(3, '0')}`;
          
          // Higher success rate for P2P outcomes
          const p2pOutcomes = ['IP_APPROVED', 'IP_APPROVED', 'OVERTURNED', 'OVERTURNED', 'OBS_UPHELD', 'DENIED_NEXT_LEVEL', 'PHYSICIAN_UNAVAILABLE'];
          const p2pOutcome = p2pOutcomes[Math.floor(Math.random() * p2pOutcomes.length)];
          
          const p2pLog: P2PActivityLog = {
            id: `p2p-${year}-${p2pIndex.toString().padStart(6, '0')}`,
            caseId: p2pCaseId,
            patientFin: patient.fin,
            patientName: `${patient.firstName.substring(0, 1)}${patient.lastName.substring(0, 1)}`,
            denialType: task.denialInfo!.type,
            denialCategory: 'STATUS',
            p2pRequestedDate: new Date(task.assignedDate.getTime() + 24 * 60 * 60 * 1000),
            p2pRequestedTime: `${Math.floor(Math.random() * 12) + 8}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
            payerRepresentative: `Dr. ${['Wilson', 'Anderson', 'Taylor', 'Jackson', 'White'][Math.floor(Math.random() * 5)]}`,
            payerName: payer.name,
            outcome: p2pOutcome as P2PActivityOutcome,
            outcomeTimestamp: new Date(task.assignedDate.getTime() + (Math.random() * 24 + 24) * 60 * 60 * 1000),
            nextStep: p2pOutcome === 'IP_APPROVED' ? 'Bill as IP' : 
                     p2pOutcome === 'OBS_UPHELD' ? 'Create Code 44 appeal' :
                     p2pOutcome === 'OVERTURNED' ? 'Remove denial hold' :
                     p2pOutcome === 'DENIED_NEXT_LEVEL' ? 'Generate 2nd-level letter' :
                     'Reschedule P2P',
            notes: `P2P completed with ${payer.name} medical director. ${p2pOutcome === 'IP_APPROVED' ? 'Approved IP status' : 'Maintained denial'}.`,
            createdAt: task.assignedDate,
            updatedAt: new Date(task.assignedDate.getTime() + 48 * 60 * 60 * 1000),
            createdBy: task.assignedTo || 'manoj-gurung-md'
          };

          p2pLogs.push(p2pLog);
          p2pIndex++;
        }

        // Generate PA notes
        if (task.paNotes) {
          const useTemplate = Math.random() < 0.3;
          const paNote: PANoteEntry = {
            id: `pa-note-${year}-${noteIndex.toString().padStart(6, '0')}`,
            taskId: task.id,
            patientFin: patient.fin,
            physicianId: task.assignedTo || 'manoj-gurung-md',
            physicianName: task.assignedTo === 'yayra-musabek-md' ? 'Dr. Yayra Musabek' : 'Dr. Manoj Gurung',
            noteContent: task.paNotes,
            noteType: 'REVIEW',
            isTemplate: useTemplate,
            ...(useTemplate && { templateUsed: 'denial_review' }),
            createdAt: task.completedDate || task.updatedAt,
            updatedAt: task.completedDate || task.updatedAt,
            version: 1
          };

          paNotes.push(paNote);
          noteIndex++;
        }

        // Generate clinical criteria
        const criteria: ClinicalCriteria = {
          system: 'INTERQUAL',
          status: Math.random() < 0.7 ? 'MET' : 'NOT_MET',
          diagnosis: diagnosis.description,
          lastReviewDate: admissionDate,
          reviewedBy: 'UR Nurse',
          notes: `InterQual criteria ${Math.random() < 0.7 ? 'met' : 'not met'} for ${diagnosis.description}. ${billingClass} level of care ${Math.random() < 0.7 ? 'supported' : 'not supported'}.`
        };

        clinicalCriteria.push(criteria);
        taskIndex++;
      }

      patientIndex++;
    }
  }

  // Calculate summary metrics
  const totalObservations = patients.filter(p => p.billingClass === 'OBS').length;
  const totalInpatients = patients.filter(p => p.billingClass === 'IP').length;
  const totalDenials = tasks.length;
  const totalP2PSuccess = p2pLogs.filter(log => ['IP_APPROVED', 'OVERTURNED'].includes(log.outcome)).length;
  const totalP2P = p2pLogs.length;
  
  const actualObservationRate = totalObservations / patients.length;
  const actualDenialRate = totalDenials / patients.length;
  const actualOverturnRate = totalP2PSuccess / totalP2P;
  const actualP2PSuccessRate = totalP2PSuccess / totalP2P;
  
  const averageLOS = patients.reduce((sum, p) => sum + p.lengthOfStay, 0) / patients.length;
  const gmlosIndex = averageLOS / HOSPITAL_CONFIG.geometricMeanLOS;
  
  // Calculate CMI
  const totalCMI = patients.reduce((sum, p) => {
    const diagnosis = COMMON_DIAGNOSES.find(d => d.description === p.diagnoses[0].description);
    return sum + (diagnosis?.cmi || 1.0);
  }, 0);
  const averageCMI = totalCMI / patients.length;

  const summary = {
    totalPatients: patients.length,
    totalTasks: tasks.length,
    totalP2PLogs: p2pLogs.length,
    totalPANotes: paNotes.length,
    totalClinicalCriteria: clinicalCriteria.length,
    metrics: {
      observationRate: actualObservationRate,
      denialRate: actualDenialRate,
      overturnRate: actualOverturnRate,
      p2pSuccessRate: actualP2PSuccessRate,
      averageLOS: averageLOS,
      gmlosIndex: gmlosIndex,
      caseMixIndex: averageCMI,
      totalObservations: totalObservations,
      totalInpatients: totalInpatients,
      totalDenials: totalDenials,
      totalP2PSuccess: totalP2PSuccess,
      totalP2P: totalP2P
    }
  };

  return {
    patients,
    tasks,
    p2pLogs,
    paNotes,
    clinicalCriteria,
    summary
  };
};

// Generate sample data for 2024
export const hospitalYearData2024 = generateHospitalYearData(2024);
