import { Task, TaskType, TaskStatus, PAOutcome, Patient } from '@/types';

// Realistic patient scenarios with clinical reasoning
const CLINICAL_SCENARIOS = [
  // Level of Care Review scenarios
  {
    patient: {
      fin: 'FA12345671',
      mrn: '98765432',
      firstName: 'Eleanor',
      lastName: 'Thompson',
      dateOfBirth: new Date('1945-03-15'),
      admissionDate: new Date('2025-07-08'),
      billingClass: 'OBS' as const,
      lengthOfStay: 2,
      insurance: 'Medicare',
      payerFlags: ['SNF_ELIGIBLE'],
      currentStatus: 'ACTIVE' as const,
      room: '3A-205',
      attendingPhysician: 'Dr. Martinez',
      diagnoses: [
        {
          type: 'CURRENT' as const,
          description: 'Pneumonia, unspecified organism',
          drgCode: 'DRG 195',
          icdCode: 'J18.9',
          isPrimary: true
        },
        {
          type: 'CURRENT' as const,
          description: 'Chronic heart failure',
          drgCode: 'DRG 293',
          icdCode: 'I50.9',
          isPrimary: false
        }
      ],
      problemList: ['Pneumonia', 'CHF', 'Diabetes Type 2'],
      isReadmission: false,
      admissionType: 'Emergency'
    },
    task: {
      taskType: 'LEVEL_OF_CARE_REVIEW' as TaskType,
      title: 'Level of Care Review - Pneumonia with CHF',
      description: 'Patient admitted with pneumonia and CHF exacerbation. Currently on observation status. Requires IV antibiotics and diuresis.',
      urNotes: 'Patient meets IQ criteria for inpatient level of care. IV antibiotics required for pneumonia, IV diuretics for CHF management. Patient stable but requires continued monitoring. Expected LOS 3-4 days.',
      clinicalReasoning: 'Patient requires IV therapy and close monitoring. Pneumonia with CHF exacerbation warrants inpatient level of care per InterQual criteria.',
      denialRisk: 'LOW',
      complexityFactors: ['Multiple comorbidities', 'IV therapy required']
    }
  },
  {
    patient: {
      fin: 'FA12345672',
      mrn: '98765433',
      firstName: 'Robert',
      lastName: 'Chen',
      dateOfBirth: new Date('1962-11-22'),
      admissionDate: new Date('2025-07-09'),
      billingClass: 'IP' as const,
      lengthOfStay: 1,
      insurance: 'UHC',
      payerFlags: ['PRE_AUTH_REQUIRED'],
      currentStatus: 'ACTIVE' as const,
      room: '2B-112',
      attendingPhysician: 'Dr. Patel',
      diagnoses: [
        {
          type: 'CURRENT' as const,
          description: 'Chest pain, unspecified',
          drgCode: 'DRG 313',
          icdCode: 'R06.02',
          isPrimary: true
        }
      ],
      problemList: ['Chest pain', 'Rule out MI'],
      isReadmission: false,
      admissionType: 'Emergency'
    },
    task: {
      taskType: 'LEVEL_OF_CARE_REVIEW' as TaskType,
      title: 'Level of Care Review - Chest Pain Rule-out',
      description: 'Patient with chest pain, serial cardiac enzymes negative. Stress test scheduled for AM.',
      urNotes: 'Patient with atypical chest pain. Cardiac enzymes negative x2. EKG normal. Stress test scheduled for morning. Patient stable overnight.',
      clinicalReasoning: 'Borderline case - patient may not meet inpatient criteria if stress test negative. Consider observation level.',
      denialRisk: 'MEDIUM',
      complexityFactors: ['Borderline criteria', 'Awaiting diagnostic test']
    }
  },
  // Appeals & Denials scenarios
  {
    patient: {
      fin: 'FA12345673',
      mrn: '98765434',
      firstName: 'Maria',
      lastName: 'Rodriguez',
      dateOfBirth: new Date('1958-07-01'),
      admissionDate: new Date('2025-07-05'),
      dischargeDate: new Date('2025-07-08'),
      billingClass: 'IP' as const,
      lengthOfStay: 3,
      insurance: 'BCBS',
      payerFlags: ['RETROSPECTIVE_DENIAL'],
      currentStatus: 'DISCHARGED' as const,
      attendingPhysician: 'Dr. Kim',
      diagnoses: [
        {
          type: 'CURRENT' as const,
          description: 'Acute bronchitis',
          drgCode: 'DRG 202',
          icdCode: 'J20.9',
          isPrimary: true
        }
      ],
      problemList: ['Acute bronchitis', 'COPD exacerbation'],
      isReadmission: false,
      admissionType: 'Emergency'
    },
    task: {
      taskType: 'STATUS_DENIAL_REVIEW' as TaskType,
      title: 'Status Denial Review - Acute Bronchitis',
      description: 'BCBS retroactively denied inpatient stay for acute bronchitis. Claim that patient could have been treated outpatient.',
      urNotes: 'Insurance denied 3-day inpatient stay claiming observation level appropriate. Patient had severe COPD exacerbation requiring continuous nebulizers and steroid therapy.',
      clinicalReasoning: 'Patient required frequent nebulizer treatments and IV steroids. Clinical documentation supports inpatient level of care.',
      denialRisk: 'HIGH',
      complexityFactors: ['Retrospective denial', 'Weak documentation', 'Borderline criteria'],
      denialInfo: {
        type: 'RETROSPECTIVE' as const,
        reason: 'Level of care - observation more appropriate',
        denialDays: 3,
        cmMartData: {
          patientFin: 'FA12345673',
          denialType: 'RETROSPECTIVE' as const,
          denialReason: 'Level of care - observation more appropriate',
          denialDays: 3,
          insurance: 'BCBS',
          drgCode: 'DRG 202',
          lastUpdated: new Date('2025-07-09')
        },
        isAppealable: true,
        appealDeadline: new Date('2025-08-08')
      }
    }
  },
  // P2P scenarios  
  {
    patient: {
      fin: 'FA12345674',
      mrn: '98765435',
      firstName: 'James',
      lastName: 'Wilson',
      dateOfBirth: new Date('1951-12-10'),
      admissionDate: new Date('2025-07-03'),
      dischargeDate: new Date('2025-07-08'),
      billingClass: 'IP' as const,
      lengthOfStay: 5,
      insurance: 'Aetna',
      payerFlags: ['P2P_SCHEDULED'],
      currentStatus: 'DISCHARGED' as const,
      attendingPhysician: 'Dr. Thompson',
      diagnoses: [
        {
          type: 'CURRENT' as const,
          description: 'Sepsis, unspecified organism',
          drgCode: 'DRG 871',
          icdCode: 'A41.9',
          isPrimary: true
        }
      ],
      problemList: ['Sepsis', 'Acute kidney injury', 'Diabetes'],
      isReadmission: false,
      admissionType: 'Emergency'
    },
    task: {
      taskType: 'P2P_QUEUE' as TaskType,
      title: 'P2P Review - Sepsis with AKI',
      description: 'P2P scheduled with Dr. Anderson (Aetna) regarding 5-day sepsis admission. Insurance questioning length of stay.',
      urNotes: 'P2P scheduled for 2:00 PM today. Patient had documented sepsis with AKI requiring IV antibiotics and fluid resuscitation. Strong clinical documentation available.',
      clinicalReasoning: 'Well-documented sepsis case with clear clinical indicators. Patient required intensive monitoring and IV therapy.',
      denialRisk: 'LOW',
      complexityFactors: ['Strong documentation', 'Clear clinical indicators'],
      p2pInfo: {
        status: 'QUEUED' as const,
        scheduledDate: new Date('2025-07-10T14:00:00'),
        attendingPhysician: 'Dr. Thompson',
        insuranceMedicalDirector: 'Dr. Anderson',
        isCompleted: false
      }
    }
  },
  // Readmission scenarios
  {
    patient: {
      fin: 'FA12345675',
      mrn: '98765436',
      firstName: 'Betty',
      lastName: 'Johnson',
      dateOfBirth: new Date('1939-08-20'),
      admissionDate: new Date('2025-07-07'),
      billingClass: 'IP' as const,
      lengthOfStay: 3,
      insurance: 'Medicare',
      payerFlags: ['READMISSION_30_DAY'],
      currentStatus: 'ACTIVE' as const,
      room: '4C-301',
      attendingPhysician: 'Dr. Lee',
      diagnoses: [
        {
          type: 'CURRENT' as const,
          description: 'Acute heart failure',
          drgCode: 'DRG 291',
          icdCode: 'I50.9',
          isPrimary: true
        },
        {
          type: 'PRIOR' as const,
          description: 'Acute heart failure',
          drgCode: 'DRG 291',
          icdCode: 'I50.9',
          isPrimary: true
        }
      ],
      problemList: ['CHF', 'Hypertension', 'Diabetes'],
      isReadmission: true,
      readmissionDays: 12,
      admissionType: 'Emergency'
    },
    task: {
      taskType: 'READMISSION_DENIAL_REVIEW' as TaskType,
      title: 'Readmission Denial Review - CHF',
      description: 'Medicare questioning readmission for CHF within 30 days. Previous discharge 12 days ago.',
      urNotes: 'Patient readmitted 12 days post-discharge with acute CHF exacerbation. Different precipitating factors - medication noncompliance vs. previous admission due to dietary indiscretion.',
      clinicalReasoning: 'Readmission appears unrelated to previous stay. Different precipitating factors documented.',
      denialRisk: 'MEDIUM',
      complexityFactors: ['30-day readmission', 'Same DRG', 'Different precipitating factors']
    }
  },
  // Provider Liability scenarios
  {
    patient: {
      fin: 'FA12345676',
      mrn: '98765437',
      firstName: 'William',
      lastName: 'Davis',
      dateOfBirth: new Date('1955-04-03'),
      admissionDate: new Date('2025-07-06'),
      billingClass: 'IP' as const,
      lengthOfStay: 4,
      insurance: 'Medicare',
      payerFlags: ['PROVIDER_LIABILITY'],
      currentStatus: 'ACTIVE' as const,
      room: '1A-108',
      attendingPhysician: 'Dr. Brown',
      diagnoses: [
        {
          type: 'CURRENT' as const,
          description: 'Urinary tract infection',
          drgCode: 'DRG 689',
          icdCode: 'N39.0',
          isPrimary: true
        }
      ],
      problemList: ['UTI', 'Delirium', 'Dementia'],
      isReadmission: false,
      admissionType: 'Emergency'
    },
    task: {
      taskType: 'PROVIDER_LIABILITY_REVIEW' as TaskType,
      title: 'Provider Liability Review - UTI/Delirium',
      description: 'Provider liability concern for continued stay. Patient medically stable for discharge but family unavailable for safe discharge planning.',
      urNotes: 'Patient medically stable, UTI treated. However, baseline dementia with delirium makes safe discharge challenging. Family unavailable for discharge planning. Social work involved.',
      clinicalReasoning: 'Medical condition resolved but safe discharge planning delayed due to social factors.',
      denialRisk: 'HIGH',
      complexityFactors: ['Social factors', 'Discharge planning delay', 'Provider liability risk']
    }
  }
];

// Generate realistic tasks based on clinical scenarios
export const generateRealisticTasks = (physicianId: string): Task[] => {
  const baseDate = new Date('2025-07-10');
  const tasks: Task[] = [];

  // Create tasks based on clinical scenarios
  CLINICAL_SCENARIOS.forEach((scenario, index) => {
    const taskDate = new Date(baseDate);
    taskDate.setDate(baseDate.getDate() - Math.floor(Math.random() * 7));

    const task: Task = {
      id: `${scenario.patient.fin}-${index}`,
      patientFin: scenario.patient.fin,
      taskType: scenario.task.taskType,
      status: getRealisticStatus(scenario.task.taskType),
      assignedBy: 'ur-nurse-' + Math.ceil(Math.random() * 3),
      assignedDate: taskDate,
      title: scenario.task.title,
      description: scenario.task.description,
      urNotes: scenario.task.urNotes,
      paNotes: getRealisticPANotes(scenario.task.taskType),
      paOutcome: getRealisticOutcome(scenario.task.taskType),
      isInternal: scenario.task.denialRisk === 'HIGH',
      reviewFlags: getRealisticFlags(scenario.task),
      createdAt: taskDate,
      updatedAt: taskDate,
      completedBy: Math.random() > 0.6 ? physicianId : undefined,
      completedDate: Math.random() > 0.6 ? new Date(taskDate.getTime() + Math.random() * 48 * 60 * 60 * 1000) : undefined,
      denialInfo: scenario.task.denialInfo,
      p2pInfo: scenario.task.p2pInfo
    };

    tasks.push(task);
  });

  return tasks;
};

// Generate realistic patient data
export const getRealisticPatient = (fin: string): Patient => {
  const scenario = CLINICAL_SCENARIOS.find(s => s.patient.fin === fin);
  if (scenario) {
    return scenario.patient;
  }

  // Default patient if not found
  return {
    fin: fin,
    mrn: `MRN${Math.floor(Math.random() * 1000000)}`,
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: new Date('1965-01-01'),
    admissionDate: new Date('2025-07-09'),
    billingClass: 'IP',
    lengthOfStay: 2,
    insurance: 'Medicare',
    payerFlags: [],
    currentStatus: 'ACTIVE',
    room: '2A-101',
    attendingPhysician: 'Dr. Smith',
    diagnoses: [],
    problemList: [],
    isReadmission: false,
    admissionType: 'Emergency'
  };
};

// Helper functions for realistic data generation
function getRealisticStatus(taskType: TaskType): TaskStatus {
  const statusDistribution: Partial<Record<TaskType, TaskStatus[]>> = {
    'LEVEL_OF_CARE_REVIEW': ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
    'CONTINUED_STAY_REVIEW': ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
    'PROVIDER_LIABILITY_REVIEW': ['PENDING', 'IN_PROGRESS', 'REQUIRES_FOLLOWUP'],
    'STATUS_DENIAL_REVIEW': ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
    'READMISSION_DENIAL_REVIEW': ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
    'P2P_QUEUE': ['PENDING', 'IN_PROGRESS', 'REQUIRES_FOLLOWUP'],
    'LETTER_REVIEW': ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
    'CDI_REVIEW': ['PENDING', 'IN_PROGRESS', 'COMPLETED']
  };

  const statuses = statusDistribution[taskType] || ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
  return statuses[Math.floor(Math.random() * statuses.length)] as TaskStatus;
}

function getRealisticOutcome(taskType: TaskType): PAOutcome | undefined {
  if (Math.random() < 0.4) return undefined; // 40% chance of no outcome yet

  const outcomeDistribution: Partial<Record<TaskType, PAOutcome[]>> = {
    'LEVEL_OF_CARE_REVIEW': ['INPATIENT', 'OBSERVATION', 'DOWNGRADE_TO_OBSERVATION_CODE_44'],
    'CONTINUED_STAY_REVIEW': ['CONTINUED_STAY_APPROPRIATE', 'CONTINUED_STAY_NOT_APPROPRIATE'],
    'PROVIDER_LIABILITY_REVIEW': ['ACCEPT_PROVIDER_LIABILITY', 'NO_PROVIDER_LIABILITY'],
    'STATUS_DENIAL_REVIEW': ['ACCEPT_DENIAL', 'INITIATE_P2P', 'NEXT_LEVEL_APPEAL'],
    'READMISSION_DENIAL_REVIEW': ['ACCEPT_DENIAL', 'INITIATE_P2P'],
    'P2P_QUEUE': ['P2P_DENIAL_OVERTURNED', 'P2P_DENIAL_UPHELD_RECOMMEND_APPEAL'],
    'LETTER_REVIEW': ['ACCEPT_DENIAL', 'INITIATE_P2P'],
    'CDI_REVIEW': ['ACCEPT_DENIAL', 'INITIATE_P2P']
  };

  const outcomes = outcomeDistribution[taskType];
  if (!outcomes) return undefined;
  return outcomes[Math.floor(Math.random() * outcomes.length)] as PAOutcome;
}

function getRealisticPANotes(taskType: TaskType): string | undefined {
  if (Math.random() < 0.5) return undefined; // 50% chance of no PA notes yet

  const noteTemplates: Partial<Record<TaskType, string[]>> = {
    'LEVEL_OF_CARE_REVIEW': [
      'Patient meets IP criteria per InterQual. IV therapy and monitoring required.',
      'Reviewed clinical documentation. OBS level appropriate given current status.',
      'Borderline case - patient stable but requires continued observation.'
    ],
    'CONTINUED_STAY_REVIEW': [
      'Continued stay medically necessary. Patient requires ongoing IV therapy.',
      'Patient stable for discharge. Awaiting SNF placement.',
      'Medical condition resolved. Safe discharge planning in progress.'
    ],
    'PROVIDER_LIABILITY_REVIEW': [
      'Provider liability accepted. Delay due to social factors beyond medical necessity.',
      'No provider liability. Discharge delay due to appropriate medical care.',
      'Complex case requiring additional review. Family meeting scheduled.'
    ],
    'STATUS_DENIAL_REVIEW': [
      'Denial appears inappropriate. Strong clinical documentation supports IP level.',
      'Reviewed case - denial may be justified. Consider P2P for clarification.',
      'Recommend appeal. Clear medical necessity documented.'
    ],
    'READMISSION_DENIAL_REVIEW': [
      'Readmission appears unrelated to previous stay. Different precipitating factors.',
      'Questionable readmission. Similar presentation to previous admission.',
      'Recommend P2P to clarify readmission relationship.'
    ],
    'P2P_QUEUE': [
      'P2P completed. Insurance MD agreed with our assessment.',
      'P2P pending. Strong clinical documentation prepared.',
      'P2P scheduled for tomorrow. Confident in case strength.'
    ],
    'LETTER_REVIEW': [
      'Provider liability letter reviewed. Appropriate documentation provided.',
      'Letter review completed. Response letter drafted.',
      'Complex letter requiring additional clinical review.'
    ],
    'CDI_REVIEW': [
      'CDI review completed. Documentation supports current coding.',
      'CDI query needed for clarification of diagnosis.',
      'CDI review pending additional physician documentation.'
    ]
  };

  const notes = noteTemplates[taskType];
  if (!notes) return undefined;
  return notes[Math.floor(Math.random() * notes.length)];
}

function getRealisticFlags(taskInfo: { denialRisk?: string; complexityFactors?: string[] }): string[] {
  const flags: string[] = [];
  
  if (taskInfo.denialRisk === 'HIGH') {
    flags.push('HIGH_DENIAL_RISK');
  }
  
  if (taskInfo.complexityFactors?.includes('Multiple comorbidities')) {
    flags.push('COMPLEX_CASE');
  }
  
  if (taskInfo.complexityFactors?.includes('Retrospective denial')) {
    flags.push('RETROSPECTIVE_REVIEW');
  }
  
  if (taskInfo.complexityFactors?.includes('30-day readmission')) {
    flags.push('READMISSION_30_DAY');
  }

  return flags;
}
