import { Task, TaskType, TaskStatus, PAOutcome } from '@/types';

export const generatePhysicianTasks = (physicianId: string): Task[] => {
  const baseDate = new Date('2025-07-10');
  
  // Different task patterns for each physician
  const physicianTaskPatterns = {
    'yayra-musabek': {
      specialty: 'Hospitalist',
      taskCount: 8,
      commonOutcomes: ['INPATIENT', 'CONTINUED_STAY_APPROPRIATE', 'ACCEPT_DENIAL'],
      patientPrefix: 'YM',
    },
    'pooja-verma': {
      specialty: 'Emergency Medicine',
      taskCount: 12,
      commonOutcomes: ['OBSERVATION', 'INITIATE_P2P', 'DENIAL_OVERTURNED'],
      patientPrefix: 'PV',
    },
    'ahmad-muammar': {
      specialty: 'Critical Care',
      taskCount: 6,
      commonOutcomes: ['INPATIENT', 'ADMINISTRATIVE_NECESSARY_DAYS', 'ACCEPT_PROVIDER_LIABILITY'],
      patientPrefix: 'AM',
    },
    'manoj-gurung': {
      specialty: 'Hospitalist',
      taskCount: 10,
      commonOutcomes: ['CONTINUED_STAY_APPROPRIATE', 'DOWNGRADE_TO_OBSERVATION', 'NEXT_LEVEL_APPEAL'],
      patientPrefix: 'MG',
    },
  };

  const pattern = physicianTaskPatterns[physicianId as keyof typeof physicianTaskPatterns];
  if (!pattern) return [];

  const tasks: Task[] = [];
  
  // Generate tasks based on physician specialty
  for (let i = 0; i < pattern.taskCount; i++) {
    const taskDate = new Date(baseDate);
    taskDate.setDate(baseDate.getDate() - Math.floor(Math.random() * 7)); // Last 7 days
    
    const taskTypes = [
      'LEVEL_OF_CARE_REVIEW',
      'CONTINUED_STAY_REVIEW',
      'PROVIDER_LIABILITY_REVIEW',
      'STATUS_DENIAL_REVIEW',
      'READMISSION_DENIAL_REVIEW',
      'P2P_QUEUE'
    ];
    
    const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
    const patientNames = [
      'Smith, John', 'Johnson, Mary', 'Williams, David', 'Brown, Lisa',
      'Davis, Michael', 'Miller, Sarah', 'Wilson, Robert', 'Moore, Jennifer',
      'Taylor, Christopher', 'Anderson, Michelle', 'Thomas, Daniel', 'Jackson, Amanda'
    ];
    
    const insuranceTypes = ['Medicare', 'Medicaid', 'BCBS', 'UHC', 'Aetna', 'Cigna'];
    const statuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
    
    const task: Task = {
      id: `${pattern.patientPrefix}-${i + 1}`,
      patientFin: `${pattern.patientPrefix}${Math.floor(Math.random() * 1000000)}`,
      taskType: taskType as TaskType,
      status: statuses[Math.floor(Math.random() * statuses.length)] as TaskStatus,
      assignedBy: 'ur-nurse-1',
      assignedDate: taskDate,
      title: getTaskTitle(taskType),
      description: getTaskDescription(taskType),
      urNotes: getURNotes(),
      paNotes: Math.random() > 0.5 ? getPANotes() : undefined,
      paOutcome: Math.random() > 0.3 ? pattern.commonOutcomes[Math.floor(Math.random() * pattern.commonOutcomes.length)] as PAOutcome : undefined,
      isInternal: Math.random() > 0.8,
      reviewFlags: Math.random() > 0.9 ? ['COMPLEX_CASE'] : [],
      createdAt: taskDate,
      updatedAt: taskDate,
      completedBy: Math.random() > 0.5 ? physicianId : undefined,
      completedDate: Math.random() > 0.5 ? new Date(taskDate.getTime() + Math.random() * 24 * 60 * 60 * 1000) : undefined,
    };

    // Add denial info for appeals/denial tasks
    if (taskType === 'APPEALS_DENIAL_REVIEW') {
      task.denialInfo = {
        type: Math.random() > 0.5 ? 'CONCURRENT' : 'RETROSPECTIVE',
        reason: getDenialReason(),
        denialDays: Math.floor(Math.random() * 10) + 1,
        cmMartData: {
          patientFin: task.patientFin,
          denialType: Math.random() > 0.5 ? 'CONCURRENT' : 'RETROSPECTIVE',
          denialReason: getDenialReason(),
          denialDays: Math.floor(Math.random() * 10) + 1,
          insurance: insuranceTypes[Math.floor(Math.random() * insuranceTypes.length)],
          drgCode: `DRG-${Math.floor(Math.random() * 999)}`,
          lastUpdated: taskDate,
        },
        isAppealable: Math.random() > 0.3,
      };
    }

    // Add P2P info for P2P tasks
    if (taskType === 'P2P_QUEUE') {
      task.p2pInfo = {
        status: Math.random() > 0.5 ? 'COMPLETED' : 'QUEUED',
        attendingPhysician: `Dr. ${patientNames[Math.floor(Math.random() * patientNames.length)].split(',')[0]}`,
        insuranceMedicalDirector: `Dr. ${patientNames[Math.floor(Math.random() * patientNames.length)].split(',')[0]}`,
        isCompleted: Math.random() > 0.5,
        outcome: Math.random() > 0.5 ? 'DENIAL_OVERTURNED' : 'DENIAL_UPHELD_FORMAL_APPEAL',
        scheduledDate: taskDate,
        completedDate: Math.random() > 0.5 ? new Date(taskDate.getTime() + Math.random() * 24 * 60 * 60 * 1000) : undefined,
      };
    }

    tasks.push(task);
  }

  return tasks;
};

function getTaskTitle(taskType: string): string {
  switch (taskType) {
    case 'LEVEL_OF_CARE_REVIEW':
      return 'Level of Care/Patient Class Review';
    case 'CONTINUED_STAY_REVIEW':
      return 'Continued Stay Review';
    case 'PROVIDER_LIABILITY_REVIEW':
      return 'Provider Liability Review';
    case 'STATUS_DENIAL_REVIEW':
      return 'Status Denial Review';
    case 'READMISSION_DENIAL_REVIEW':
      return 'Readmission Denial Review';
    case 'P2P_QUEUE':
      return 'P2P in Queue';
    default:
      return 'General Review';
  }
}

function getTaskDescription(taskType: string): string {
  const descriptions = {
    'LEVEL_OF_CARE_REVIEW': [
      'Patient status review required for appropriate level of care determination',
      'Admission criteria review for continued inpatient status',
      'Observation vs inpatient level determination needed'
    ],
    'CONTINUED_STAY_REVIEW': [
      'Continued stay appropriateness review',
      'Daily review for continued medical necessity',
      'Discharge planning evaluation required'
    ],
    'PROVIDER_LIABILITY_REVIEW': [
      'Provider liability assessment for admission delay',
      'Review of provider decision-making process',
      'Liability determination for care delays'
    ],
    'STATUS_DENIAL_REVIEW': [
      'Status denial review - retrospective denial analysis required',
      'Concurrent denial review for patient in-house',
      'Insurance denial review and appeal consideration'
    ],
    'READMISSION_DENIAL_REVIEW': [
      'Readmission denial review - evaluate readmission necessity',
      'Review of readmission within 30 days',
      'Readmission denial appeal consideration'
    ],
    'P2P_QUEUE': [
      'Peer-to-peer review scheduled with insurance medical director',
      'Direct physician communication required for complex case',
      'Insurance medical director consultation needed'
    ]
  };

  const typeDescriptions = descriptions[taskType as keyof typeof descriptions] || ['General review required'];
  return typeDescriptions[Math.floor(Math.random() * typeDescriptions.length)];
}

function getURNotes(): string {
  const notes = [
    'Patient meets criteria for current level of care',
    'IV antibiotics required, discharge planning initiated',
    'Complex case requiring specialist consultation',
    'SNF placement needed, social work involved',
    'Readmission risk assessment completed',
    'Family meeting scheduled for discharge planning',
    'Insurance authorization pending',
    'Clinical documentation review completed',
    'Discharge criteria not yet met',
    'Stable for discharge with home services'
  ];

  return notes[Math.floor(Math.random() * notes.length)];
}

function getPANotes(): string {
  const notes = [
    'Reviewed case, criteria met for continued stay',
    'Appropriate level of care, no changes needed',
    'Recommend discharge planning acceleration',
    'Insurance denial appears inappropriate',
    'P2P scheduled with medical director',
    'Provider liability not established',
    'Case complexity requires ongoing review',
    'Discharge barriers identified and addressed',
    'Appeal recommended based on medical necessity',
    'Continued monitoring required'
  ];

  return notes[Math.floor(Math.random() * notes.length)];
}

function getDenialReason(): string {
  const reasons = [
    'Delay in discharge',
    'Level of care inappropriate',
    'Lack of clinical documentation',
    'Readmission within 30 days',
    'Late notification',
    'No prior authorization',
    'Medical necessity not established',
    'Alternative care setting appropriate'
  ];

  return reasons[Math.floor(Math.random() * reasons.length)];
}
