// Comprehensive Hospital Data Generator
// 1000 patients with 100% PA involvement - realistic scenarios

import { Patient, Task, P2PActivityLog, PANoteEntry, ClinicalCriteria, TaskType, P2PActivityOutcome } from '@/types';

// Billing and Claims Status
interface BillingStatus {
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
}

// Hospital Configuration for comprehensive PA involvement
const HOSPITAL_CONFIG = {
  totalPatients: 500, // Reduced from 1000
  paInvolvementRate: 1.0, // 100% PA involvement
  activeTasksRate: 0.20, // 20% active tasks
  completedCasesRate: 0.80, // 80% completed with PA notes
  appealRate: 0.35, // 35% of cases go to appeals
  appealWinRate: 0.42, // 42% appeals successful
  p2pRate: 0.28, // 28% require P2P
  p2pSuccessRate: 0.38, // 38% P2P success
  denialRate: 0.45, // 45% have denials
  readmissionRate: 0.12, // 12% readmissions
  monthsOfData: 3, // 3 months instead of full year
};

// Enhanced payer mix with specific PA requirements
const PAYER_MIX = [
  { name: 'Medicare', percentage: 0.42, denialRate: 0.15, p2pRate: 0.12, appealRate: 0.25 },
  { name: 'Medicaid', percentage: 0.25, denialRate: 0.35, p2pRate: 0.28, appealRate: 0.40 },
  { name: 'UHC', percentage: 0.12, denialRate: 0.45, p2pRate: 0.35, appealRate: 0.50 },
  { name: 'Anthem', percentage: 0.08, denialRate: 0.40, p2pRate: 0.30, appealRate: 0.45 },
  { name: 'Aetna', percentage: 0.06, denialRate: 0.38, p2pRate: 0.25, appealRate: 0.42 },
  { name: 'Humana', percentage: 0.04, denialRate: 0.32, p2pRate: 0.22, appealRate: 0.38 },
  { name: 'BCBS', percentage: 0.03, denialRate: 0.30, p2pRate: 0.20, appealRate: 0.35 },
];

// Common diagnoses with PA involvement patterns
const DIAGNOSES_WITH_PA = [
  { 
    description: 'CHF Exacerbation', 
    drgCode: '291', 
    icdCode: 'I50.9', 
    avgLOS: 4.8, 
    cmi: 1.5,
    observationRate: 0.18,
    denialRate: 0.35,
    appealSuccess: 0.45,
    commonDenialReasons: ['Level of care', 'Documentation incomplete', 'Discharge delay'],
    paOutcomes: ['INPATIENT', 'OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'Pneumonia', 
    drgCode: '177', 
    icdCode: 'J18.9', 
    avgLOS: 4.5, 
    cmi: 1.3,
    observationRate: 0.22,
    denialRate: 0.28,
    appealSuccess: 0.40,
    commonDenialReasons: ['Medical necessity', 'Documentation gaps', 'Home care appropriate'],
    paOutcomes: ['INPATIENT', 'OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'COPD Exacerbation', 
    drgCode: '190', 
    icdCode: 'J44.1', 
    avgLOS: 4.2, 
    cmi: 1.2,
    observationRate: 0.25,
    denialRate: 0.42,
    appealSuccess: 0.38,
    commonDenialReasons: ['Level of care', 'Outpatient management', 'Stable condition'],
    paOutcomes: ['INPATIENT', 'OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'Chest Pain', 
    drgCode: '313', 
    icdCode: 'R06.02', 
    avgLOS: 2.1, 
    cmi: 0.8,
    observationRate: 0.65,
    denialRate: 0.55,
    appealSuccess: 0.25,
    commonDenialReasons: ['Observation appropriate', 'Rule out complete', 'Stable vitals'],
    paOutcomes: ['OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'Syncope', 
    drgCode: '312', 
    icdCode: 'R55', 
    avgLOS: 2.3, 
    cmi: 0.9,
    observationRate: 0.60,
    denialRate: 0.48,
    appealSuccess: 0.30,
    commonDenialReasons: ['Observation sufficient', 'No cardiac cause', 'Stable discharge'],
    paOutcomes: ['OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'Sepsis', 
    drgCode: '871', 
    icdCode: 'A41.9', 
    avgLOS: 6.2, 
    cmi: 1.9,
    observationRate: 0.05,
    denialRate: 0.20,
    appealSuccess: 0.65,
    commonDenialReasons: ['Documentation timing', 'Severity markers', 'ICU necessity'],
    paOutcomes: ['INPATIENT', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'Cellulitis', 
    drgCode: '602', 
    icdCode: 'L03.90', 
    avgLOS: 3.8, 
    cmi: 1.0,
    observationRate: 0.45,
    denialRate: 0.50,
    appealSuccess: 0.35,
    commonDenialReasons: ['Oral antibiotics', 'Outpatient IV', 'Stable condition'],
    paOutcomes: ['OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'GI Bleeding', 
    drgCode: '377', 
    icdCode: 'K92.2', 
    avgLOS: 3.9, 
    cmi: 1.4,
    observationRate: 0.30,
    denialRate: 0.32,
    appealSuccess: 0.48,
    commonDenialReasons: ['Stable vitals', 'No active bleeding', 'Outpatient follow-up'],
    paOutcomes: ['INPATIENT', 'OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'UTI', 
    drgCode: '690', 
    icdCode: 'N39.0', 
    avgLOS: 3.2, 
    cmi: 0.9,
    observationRate: 0.55,
    denialRate: 0.60,
    appealSuccess: 0.20,
    commonDenialReasons: ['Oral antibiotics', 'Uncomplicated', 'Home care'],
    paOutcomes: ['OBSERVATION', 'ACCEPT_DENIAL', 'INITIATE_P2P']
  },
  { 
    description: 'Acute MI', 
    drgCode: '280', 
    icdCode: 'I21.9', 
    avgLOS: 3.8, 
    cmi: 1.7,
    observationRate: 0.08,
    denialRate: 0.12,
    appealSuccess: 0.75,
    commonDenialReasons: ['Procedure timing', 'Cardiac cath delay', 'Stable troponins'],
    paOutcomes: ['INPATIENT', 'INITIATE_P2P', 'ACCEPT_DENIAL']
  }
];

// PA Note templates based on common scenarios
const PA_NOTE_TEMPLATES = {
  INPATIENT_APPROPRIATE: [
    "Reviewed medical records and clinical documentation. Patient meets inpatient criteria based on severity of illness and intensity of services required. Clinical deterioration documented with need for IV medications and continuous monitoring.",
    "Patient requires inpatient level of care. Complex medical management needed with multiple comorbidities. Reviewed nursing notes and physician documentation supporting IP status.",
    "Clinical criteria met for inpatient admission. Patient demonstrated unstable vital signs and required intensive monitoring. Documentation supports medical necessity for IP level of care."
  ],
  OBSERVATION_APPROPRIATE: [
    "After careful review, observation status is appropriate for this patient. Stable clinical condition with need for monitoring but not intensive inpatient services. Recommend continued observation with discharge planning.",
    "Patient meets observation criteria. Clinical status stable but requires extended monitoring. No evidence of significant deterioration warranting inpatient upgrade.",
    "Observation level of care supported by clinical documentation. Patient stable with minimal intervention requirements. Appropriate for observation status with timely discharge planning."
  ],
  DENIAL_ACCEPTED: [
    "After thorough review of medical records, unable to support inpatient level of care. Documentation does not demonstrate medical necessity for IP admission. Recommend accepting payer denial and implementing discharge planning.",
    "Clinical review does not support inpatient criteria. Patient stable with no evidence of deterioration. Outpatient management appropriate. Recommend accepting denial and arranging follow-up care.",
    "Medical records review indicates observation or outpatient management would be appropriate. Insufficient documentation to support inpatient medical necessity. Recommend accepting payer determination."
  ],
  P2P_PREPARATION: [
    "Preparing for P2P discussion with payer medical director. Reviewed clinical documentation and identified key points supporting medical necessity. Clinical deterioration documented on [date] with need for IV therapy and monitoring.",
    "P2P scheduled with payer. Strong clinical case for inpatient status based on severity markers and intensity of services. Prepared documentation package with timeline of clinical events.",
    "Ready for peer-to-peer discussion. Clinical criteria clearly met with documented evidence of medical necessity. Patient required continuous monitoring and IV medications throughout stay."
  ],
  APPEAL_PREPARATION: [
    "Preparing case for formal appeal. Strong clinical documentation supports medical necessity for inpatient admission. Expert clinical opinion supports appropriateness of care level.",
    "Case prepared for next level appeal. Comprehensive medical record review demonstrates clear medical necessity. Additional clinical documentation obtained to support appeal.",
    "Appeal documentation complete. Clinical criteria clearly met with supporting evidence. Strong case for reversal of denial based on medical necessity and standard of care."
  ]
};

// Appeal letter examples (realistic scenarios)
const APPEAL_LETTER_EXAMPLES = [
  {
    patientScenario: "CHF Exacerbation - Medicare Denial",
    letterContent: `Dear Medicare Medical Director,

I am writing to appeal the denial of inpatient admission for Mr. John Smith (DOB: 03/15/1940) admitted on 07/08/2025 for CHF exacerbation.

Clinical Presentation:
- Patient presented with acute decompensated heart failure
- BNP elevated at 2,450 (normal <100)
- Bilateral pulmonary edema on chest X-ray
- Oxygen saturation 88% on room air, requiring supplemental oxygen
- IV diuretics required for volume overload

The patient clearly met inpatient criteria based on:
1. Severity of illness - acute cardiac decompensation
2. Intensity of services - IV diuretics, continuous monitoring
3. Clinical instability - hypoxemia requiring oxygen therapy

This case meets Medicare guidelines for inpatient admission per LCD policy. I respectfully request reversal of this denial.

Sincerely,
Dr. Manoj Gurung, MD
Physician Advisor`
  },
  {
    patientScenario: "Pneumonia - UHC Denial",
    letterContent: `Dear UHC Medical Director,

I am appealing the denial of inpatient status for Mrs. Mary Johnson (DOB: 05/22/1965) admitted 07/05/2025 for community-acquired pneumonia.

Clinical Justification:
- CURB-65 score of 3 (confusion, elevated BUN, respiratory rate >30)
- Bilateral infiltrates on chest imaging
- Hypoxemia requiring oxygen therapy
- Sepsis criteria met with fever, tachycardia, elevated lactate

The patient required:
- IV antibiotics for severe pneumonia
- Continuous oxygen monitoring
- Fluid resuscitation for sepsis
- Close monitoring for respiratory failure

This clearly meets inpatient criteria per clinical guidelines. The patient's condition required intensive monitoring and IV therapy that could not be provided in an outpatient setting.

I request immediate reversal of this denial.

Best regards,
Dr. Ahmad Muammar, MD
Physician Advisor`
  }
];

// Generate patient identifier
function generatePatientId(index: number): { fin: string; mrn: string; firstName: string; lastName: string } {
  const firstNames = ['John', 'Mary', 'James', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  
  return {
    fin: `KH${(index + 100000).toString()}`,
    mrn: `${(index + 1000000).toString()}`,
    firstName: firstNames[index % firstNames.length],
    lastName: lastNames[Math.floor(index / firstNames.length) % lastNames.length]
  };
}

// Generate random date within last 3 months
function generateRandomDate(): Date {
  const now = new Date();
  const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return new Date(threeMonthsAgo.getTime() + Math.random() * (endDate.getTime() - threeMonthsAgo.getTime()));
}

// Generate LOS based on diagnosis and billing class
function generateLOS(diagnosis: { avgLOS: number }, isObservation: boolean): number {
  const baseLOS = isObservation ? Math.min(diagnosis.avgLOS * 0.6, 3) : diagnosis.avgLOS;
  const variation = baseLOS * 0.3;
  return Math.max(1, Math.round(baseLOS + (Math.random() - 0.5) * variation));
}

// Main data generation function
export function generateComprehensiveHospitalData() {
  const patients: Patient[] = [];
  const tasks: Task[] = [];
  const p2pLogs: P2PActivityLog[] = [];
  const paNotes: PANoteEntry[] = [];
  const clinicalCriteria: ClinicalCriteria[] = [];
  const appealLetters: Array<{
    id: string;
    patientFin: string;
    patientName: string;
    diagnosis: string;
    payer: string;
    letterContent: string;
    status: 'WON' | 'LOST';
    submittedDate: Date;
    responseDate: Date;
    createdBy: string;
  }> = [];

  let taskIndex = 0;
  let p2pIndex = 0;
  let noteIndex = 0;
  let appealIndex = 0;

  for (let i = 0; i < HOSPITAL_CONFIG.totalPatients; i++) {
    const patientId = generatePatientId(i);
    const diagnosis = DIAGNOSES_WITH_PA[Math.floor(Math.random() * DIAGNOSES_WITH_PA.length)];
    const payer = PAYER_MIX[Math.floor(Math.random() * PAYER_MIX.length)];
    
    // Determine billing status and outcomes
    const isObservation = Math.random() < diagnosis.observationRate;
    const originalBillingClass = isObservation ? 'OBS' : 'IP';
    const hasReadmission = Math.random() < HOSPITAL_CONFIG.readmissionRate;
    const hasDenial = Math.random() < (diagnosis.denialRate * payer.denialRate);
    const hasAppeal = hasDenial && Math.random() < (diagnosis.appealSuccess * payer.appealRate);
    const hasP2P = hasDenial && Math.random() < (diagnosis.denialRate * payer.p2pRate);
    
    // Generate admission details
    const admissionDate = generateRandomDate();
    const los = generateLOS(diagnosis, isObservation);
    const dischargeDate = new Date(admissionDate.getTime() + los * 24 * 60 * 60 * 1000);
    
    // Determine final billing status based on outcomes
    let finalBillingClass = originalBillingClass;
    
    if (hasAppeal) {
      const appealWon = Math.random() < HOSPITAL_CONFIG.appealWinRate;
      if (appealWon) {
        finalBillingClass = 'IP';
      }
    } else if (hasP2P) {
      const p2pSuccess = Math.random() < HOSPITAL_CONFIG.p2pSuccessRate;
      if (p2pSuccess) {
        finalBillingClass = 'IP';
      }
    }
    
    // Create patient with billing status
    const claimSubmissionDate = new Date(dischargeDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000);
    const isPendingBilling = Math.random() < 0.25; // 25% pending billing
    const isAdjudicated = !isPendingBilling && Math.random() < 0.70; // 70% of non-pending are adjudicated
    
    const billingStatus: BillingStatus = {
      claimStatus: isPendingBilling ? 'PENDING_SUBMISSION' : 
                   isAdjudicated ? 'ADJUDICATED' : 
                   Math.random() < 0.5 ? 'SUBMITTED' : 'UNDER_REVIEW',
      claimSubmissionDate: isPendingBilling ? undefined : claimSubmissionDate,
      adjudicationDate: isAdjudicated ? new Date(claimSubmissionDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000) : undefined,
      claimAmount: los * 2500 + Math.random() * 5000, // Realistic claim amounts
      paidAmount: isAdjudicated ? (los * 2500 + Math.random() * 5000) * 0.8 : undefined,
      deniedAmount: hasDenial ? (los * 2500 + Math.random() * 5000) * 0.2 : undefined,
      appealSubmitted: hasAppeal,
      appealStatus: hasAppeal ? (Math.random() < 0.42 ? 'APPROVED' : 'DENIED') : undefined,
      rcmFlags: [
        ...(isPendingBilling ? ['PENDING_SUBMISSION'] : []),
        ...(hasDenial ? ['DENIAL_REVIEW'] : []),
        ...(hasAppeal ? ['APPEAL_SUBMITTED'] : []),
        ...(hasP2P ? ['P2P_REQUIRED'] : [])
      ],
      lastUpdated: new Date()
    };
    
    const patient: Patient = {
      fin: patientId.fin,
      mrn: patientId.mrn,
      firstName: patientId.firstName,
      lastName: patientId.lastName,
      dateOfBirth: new Date(1930 + Math.floor(Math.random() * 70), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      admissionDate,
      dischargeDate,
      billingClass: finalBillingClass as 'IP' | 'OBS',
      lengthOfStay: los,
      insurance: payer.name,
      payerFlags: payer.name === 'Medicare' ? ['SNF_ELIGIBLE'] : [],
      currentStatus: 'DISCHARGED',
      room: `${Math.floor(Math.random() * 5) + 1}${Math.floor(Math.random() * 20) + 1}${['A', 'B'][Math.floor(Math.random() * 2)]}`,
      attendingPhysician: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown', 'Davis'][Math.floor(Math.random() * 5)]}`,
      diagnoses: [{
        type: 'CURRENT',
        description: diagnosis.description,
        drgCode: diagnosis.drgCode,
        icdCode: diagnosis.icdCode,
        isPrimary: true
      }],
      problemList: [diagnosis.description],
      isReadmission: hasReadmission,
      ...(hasReadmission && { readmissionDays: Math.floor(Math.random() * 30) + 1 }),
      admissionType: Math.random() < 0.7 ? 'Emergency' : 'Elective',
      billingStatus // Add billing status to patient
    };

    patients.push(patient);

    // Generate PA involvement scenarios
    const hasActiveTask = Math.random() < HOSPITAL_CONFIG.activeTasksRate;
    const hasCompletedCase = !hasActiveTask || Math.random() < HOSPITAL_CONFIG.completedCasesRate;

    // Generate tasks based on scenarios
    if (hasActiveTask) {
      // 20% have active tasks
      const taskTypes: TaskType[] = ['LEVEL_OF_CARE_REVIEW', 'STATUS_DENIAL_REVIEW', 'CONTINUED_STAY_REVIEW', 'P2P_QUEUE'];
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      
      const task: Task = {
        id: `task-2024-${taskIndex.toString().padStart(6, '0')}`,
        patientFin: patient.fin,
        taskType,
        status: Math.random() < 0.7 ? 'PENDING' : 'IN_PROGRESS',
        assignedBy: 'ur-nurse-001',
        assignedTo: Math.random() < 0.6 ? 'manoj-gurung-md' : 'ahmad-muammar-md',
        assignedDate: new Date(admissionDate.getTime() + Math.random() * 24 * 60 * 60 * 1000),
        dueDate: new Date(admissionDate.getTime() + 48 * 60 * 60 * 1000),
        title: `${taskType.replace(/_/g, ' ')} - ${patient.firstName} ${patient.lastName}`,
        description: `Review ${originalBillingClass} status for ${diagnosis.description}`,
        urNotes: `${payer.name} ${hasDenial ? 'denied' : 'reviewing'} ${originalBillingClass} level of care. ${diagnosis.commonDenialReasons[Math.floor(Math.random() * diagnosis.commonDenialReasons.length)]}.`,
        isInternal: Math.random() < 0.15,
        reviewFlags: hasDenial ? ['DENIAL_REVIEW'] : ['ROUTINE_REVIEW'],
        createdAt: admissionDate,
        updatedAt: new Date(admissionDate.getTime() + Math.random() * 24 * 60 * 60 * 1000),
        ...(hasDenial && {
          denialInfo: {
            type: Math.random() < 0.6 ? 'CONCURRENT' : 'RETROSPECTIVE',
            reason: diagnosis.commonDenialReasons[Math.floor(Math.random() * diagnosis.commonDenialReasons.length)],
            denialDays: Math.floor(Math.random() * 3) + 1,
            cmMartData: {
              patientFin: patient.fin,
              denialType: Math.random() < 0.6 ? 'CONCURRENT' : 'RETROSPECTIVE',
              denialReason: diagnosis.commonDenialReasons[Math.floor(Math.random() * diagnosis.commonDenialReasons.length)],
              denialDays: Math.floor(Math.random() * 3) + 1,
              insurance: payer.name,
              drgCode: diagnosis.drgCode,
              lastUpdated: admissionDate
            },
            isAppealable: true,
            appealDeadline: new Date(dischargeDate.getTime() + 14 * 24 * 60 * 60 * 1000)
          }
        })
      };

      tasks.push(task);
      taskIndex++;
    }

    if (hasCompletedCase) {
      // 80% have completed PA notes
      const noteType = hasDenial ? 
        (hasAppeal ? 'APPEAL_PREPARATION' : 'DENIAL_ACCEPTED') : 
        (finalBillingClass === 'IP' ? 'INPATIENT_APPROPRIATE' : 'OBSERVATION_APPROPRIATE');
      
      const templates = PA_NOTE_TEMPLATES[noteType as keyof typeof PA_NOTE_TEMPLATES];
      const noteContent = templates[Math.floor(Math.random() * templates.length)];
      
      const paNote: PANoteEntry = {
        id: `pa-note-2024-${noteIndex.toString().padStart(6, '0')}`,
        taskId: `task-2024-${taskIndex.toString().padStart(6, '0')}`,
        patientFin: patient.fin,
        physicianId: Math.random() < 0.6 ? 'manoj-gurung-md' : 'ahmad-muammar-md',
        physicianName: Math.random() < 0.6 ? 'Dr. Manoj Gurung' : 'Dr. Ahmad Muammar',
        noteContent,
        noteType: 'REVIEW',
        isTemplate: Math.random() < 0.3,
        createdAt: new Date(admissionDate.getTime() + (Math.random() * 24 + 6) * 60 * 60 * 1000),
        updatedAt: new Date(admissionDate.getTime() + (Math.random() * 24 + 6) * 60 * 60 * 1000),
        version: 1
      };

      paNotes.push(paNote);
      noteIndex++;
    }

    // Generate P2P logs for cases that went to P2P
    if (hasP2P) {
      const p2pOutcomes = ['IP_APPROVED', 'OBS_UPHELD', 'DENIED_NEXT_LEVEL', 'PHYSICIAN_UNAVAILABLE'];
      const p2pOutcome = p2pOutcomes[Math.floor(Math.random() * p2pOutcomes.length)];
      
      const p2pLog: P2PActivityLog = {
        id: `p2p-2024-${p2pIndex.toString().padStart(6, '0')}`,
        caseId: `2024${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        patientFin: patient.fin,
        patientName: `${patient.firstName.substring(0, 1)}${patient.lastName.substring(0, 1)}`,
        denialType: Math.random() < 0.6 ? 'CONCURRENT' : 'RETROSPECTIVE',
        denialCategory: 'STATUS',
        p2pRequestedDate: new Date(admissionDate.getTime() + 24 * 60 * 60 * 1000),
        p2pRequestedTime: `${Math.floor(Math.random() * 8) + 8}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
        payerRepresentative: `Dr. ${['Wilson', 'Anderson', 'Taylor', 'Jackson', 'White'][Math.floor(Math.random() * 5)]}`,
        payerName: payer.name,
        outcome: p2pOutcome as P2PActivityOutcome,
        outcomeTimestamp: new Date(admissionDate.getTime() + (Math.random() * 24 + 24) * 60 * 60 * 1000),
        nextStep: p2pOutcome === 'IP_APPROVED' ? 'Bill as IP' : 
                 p2pOutcome === 'OBS_UPHELD' ? 'Create Code 44 appeal' :
                 p2pOutcome === 'DENIED_NEXT_LEVEL' ? 'Generate appeal letter' :
                 'Reschedule P2P',
        notes: `P2P completed with ${payer.name} medical director. ${p2pOutcome === 'IP_APPROVED' ? 'Successful outcome' : 'Unsuccessful outcome'}.`,
        createdAt: admissionDate,
        updatedAt: new Date(admissionDate.getTime() + 48 * 60 * 60 * 1000),
        createdBy: Math.random() < 0.6 ? 'manoj-gurung-md' : 'ahmad-muammar-md'
      };

      p2pLogs.push(p2pLog);
      p2pIndex++;
    }

    // Generate appeal letters for cases that went to appeals
    if (hasAppeal) {
      const appealLetter = {
        id: `appeal-2024-${appealIndex.toString().padStart(6, '0')}`,
        patientFin: patient.fin,
        patientName: `${patient.firstName} ${patient.lastName}`,
        diagnosis: diagnosis.description,
        payer: payer.name,
        letterContent: APPEAL_LETTER_EXAMPLES[Math.floor(Math.random() * APPEAL_LETTER_EXAMPLES.length)].letterContent,
        status: Math.random() < HOSPITAL_CONFIG.appealWinRate ? 'WON' : 'LOST' as 'WON' | 'LOST',
        submittedDate: new Date(dischargeDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000),
        responseDate: new Date(dischargeDate.getTime() + (Math.random() * 21 + 14) * 24 * 60 * 60 * 1000),
        createdBy: Math.random() < 0.6 ? 'manoj-gurung-md' : 'ahmad-muammar-md'
      };

      appealLetters.push(appealLetter);
      appealIndex++;
    }

    // Generate clinical criteria
    const criteria: ClinicalCriteria = {
      system: Math.random() < 0.7 ? 'INTERQUAL' : 'MCG',
      status: hasDenial ? 'NOT_MET' : (Math.random() < 0.8 ? 'MET' : 'UNABLE_TO_DETERMINE'),
      diagnosis: diagnosis.description,
      lastReviewDate: admissionDate,
      reviewedBy: 'UR Nurse',
      notes: `${Math.random() < 0.7 ? 'InterQual' : 'MCG'} criteria ${hasDenial ? 'not met' : 'met'} for ${diagnosis.description}. ${originalBillingClass} level of care ${hasDenial ? 'not supported' : 'supported'}.`
    };

    clinicalCriteria.push(criteria);
  }

  // Calculate comprehensive metrics
  const totalActiveIP = patients.filter(p => p.billingClass === 'IP').length;
  const totalActiveOBS = patients.filter(p => p.billingClass === 'OBS').length;
  const totalDenials = tasks.filter(t => t.denialInfo).length;
  const totalAppeals = appealLetters.length;
  const totalP2P = p2pLogs.length;
  const appealWins = appealLetters.filter(a => a.status === 'WON').length;
  const p2pSuccess = p2pLogs.filter(log => log.outcome === 'IP_APPROVED').length;

  const summary = {
    totalPatients: patients.length,
    totalTasks: tasks.length,
    totalP2PLogs: p2pLogs.length,
    totalPANotes: paNotes.length,
    totalClinicalCriteria: clinicalCriteria.length,
    totalAppealLetters: appealLetters.length,
    metrics: {
      paInvolvementRate: 1.0, // 100% as designed
      activeTasksRate: tasks.length / patients.length,
      completedCasesRate: paNotes.length / patients.length,
      denialRate: totalDenials / patients.length,
      appealRate: totalAppeals / patients.length,
      appealWinRate: appealWins / totalAppeals,
      p2pRate: totalP2P / patients.length,
      p2pSuccessRate: p2pSuccess / totalP2P,
      observationRate: totalActiveOBS / patients.length,
      inpatientRate: totalActiveIP / patients.length,
      readmissionRate: patients.filter(p => p.isReadmission).length / patients.length,
      averageLOS: patients.reduce((sum, p) => sum + p.lengthOfStay, 0) / patients.length
    }
  };

  return {
    patients,
    tasks,
    p2pLogs,
    paNotes,
    clinicalCriteria,
    appealLetters,
    summary
  };
}

// Generate the comprehensive dataset
export const comprehensiveHospitalData = generateComprehensiveHospitalData();

// Export for easy access
export default comprehensiveHospitalData;
