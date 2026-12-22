// UR Workflow Business Rules and Configuration
// Place in src/config/urWorkflowRules.ts

export interface WorkflowRule {
  id: string;
  name: string;
  description: string;
  trigger: string;
  conditions: string[];
  actions: string[];
  priority: 'high' | 'medium' | 'low';
  deadline?: number; // hours
  assignTo: string[];
  metrics?: string[];
}

export const ED_ENTRY_RULES: WorkflowRule[] = [
  {
    id: 'obs-auto-screen',
    name: 'OBS Order Auto-Screen',
    description: 'All new OBS orders automatically trigger IQ/MCG screening',
    trigger: 'NEW_OBS_ORDER',
    conditions: [
      'order_type = "OBSERVATION"',
      'admission_status = "NEW"'
    ],
    actions: [
      'AUTO_RUN_MCG_SCREEN',
      'CREATE_REVIEW_TASK',
      'SET_DEADLINE_4_HOURS'
    ],
    priority: 'high',
    deadline: 4,
    assignTo: ['UR_TEAM'],
    metrics: ['screening_completion_time', 'mcg_results']
  },
  {
    id: 'ip-borderline-prioritize',
    name: 'IP Borderline Case Prioritization',
    description: 'Screened IP class cases - prioritize clinical borderline cases',
    trigger: 'IP_CLASSIFICATION_REVIEW',
    conditions: [
      'admission_type = "INPATIENT"',
      'mcg_result = "BORDERLINE" OR clinical_score < threshold'
    ],
    actions: [
      'ESCALATE_PRIORITY',
      'ASSIGN_SENIOR_UR',
      'FLAG_FOR_PA_REVIEW'
    ],
    priority: 'high',
    deadline: 6,
    assignTo: ['SENIOR_UR', 'PA_TEAM'],
    metrics: ['borderline_case_percentage', 'classification_accuracy']
  },
  {
    id: 'status-assignment-goal',
    name: 'Correct Status Assignment',
    description: 'Ensure proper OBS vs IP status assignment based on criteria',
    trigger: 'STATUS_DETERMINATION_REQUIRED',
    conditions: [
      'screening_complete = true',
      'criteria_assessment_done = true'
    ],
    actions: [
      'VALIDATE_CRITERIA_MATCH',
      'CONFIRM_STATUS_ASSIGNMENT',
      'NOTIFY_CLINICAL_TEAM'
    ],
    priority: 'medium',
    deadline: 8,
    assignTo: ['UR_NURSE'],
    metrics: ['status_accuracy_rate', 'criteria_compliance']
  }
];

export const CONTINUED_STAY_RULES: WorkflowRule[] = [
  {
    id: 'obs-red-conversion',
    name: 'OBS Red Flag Conversion',
    description: 'OBS Red cases - goal to convert if criteria met',
    trigger: 'OBS_RED_FLAG',
    conditions: [
      'status = "OBSERVATION"',
      'los_hours > 48',
      'blitz_report_flag = "RED"'
    ],
    actions: [
      'URGENT_PA_REVIEW',
      'ASSESS_IP_CONVERSION',
      'DOCUMENT_DECISION_RATIONALE'
    ],
    priority: 'high',
    deadline: 2,
    assignTo: ['PA_TEAM'],
    metrics: ['conversion_rate', 'red_flag_resolution_time']
  },
  {
    id: 'ip-day1-yellow',
    name: 'IP Day 1 Yellow Alert',
    description: 'IP Day 1 Yellow - ongoing medical necessity monitoring',
    trigger: 'IP_DAY1_REVIEW',
    conditions: [
      'status = "INPATIENT"',
      'los_days = 1',
      'alert_level = "YELLOW"'
    ],
    actions: [
      'SCHEDULE_CONTINUED_STAY_REVIEW',
      'ASSESS_MEDICAL_NECESSITY',
      'SET_FOLLOW_UP_SCHEDULE'
    ],
    priority: 'medium',
    deadline: 8,
    assignTo: ['UR_TEAM'],
    metrics: ['day1_review_completion', 'medical_necessity_compliance']
  },
  {
    id: 'imminent-discharge-2mn',
    name: 'Imminent Discharge 2-Midnight Rule',
    description: 'Medicare cases - ensure 2-MN requirement met or Code 44 applied',
    trigger: 'IMMINENT_DISCHARGE',
    conditions: [
      'payer = "MEDICARE"',
      'discharge_planned = true',
      'los_hours < 48'
    ],
    actions: [
      'VALIDATE_2MN_COMPLIANCE',
      'APPLY_CODE44_IF_NEEDED',
      'DOCUMENT_RATIONALE'
    ],
    priority: 'high',
    deadline: 4,
    assignTo: ['UR_NURSE', 'CASE_MANAGER'],
    metrics: ['2mn_compliance_rate', 'code44_application_rate']
  },
  {
    id: 'blitz-report-source',
    name: 'Real-Time Blitz Report Processing',
    description: 'Process real-time patient list from blitz report',
    trigger: 'BLITZ_REPORT_UPDATE',
    conditions: [
      'blitz_report_available = true',
      'patient_status_changed = true'
    ],
    actions: [
      'UPDATE_PATIENT_PRIORITIES',
      'REFRESH_TASK_QUEUE',
      'NOTIFY_ASSIGNED_STAFF'
    ],
    priority: 'medium',
    deadline: 1,
    assignTo: ['SYSTEM_AUTOMATED'],
    metrics: ['blitz_processing_time', 'priority_accuracy']
  }
];

export const DENIALS_WORKFLOW_RULES: WorkflowRule[] = [
  {
    id: 'denial-arrival-processing',
    name: 'Denial Arrival Processing',
    description: 'Process denial from EDI/portal/fax to Appeals WQ',
    trigger: 'DENIAL_RECEIVED',
    conditions: [
      'denial_source IN ("EDI", "PORTAL", "FAX")',
      'denial_valid = true'
    ],
    actions: [
      'ROUTE_TO_APPEALS_WQ',
      'CREATE_DENIAL_RECORD',
      'ASSIGN_INITIAL_REVIEWER'
    ],
    priority: 'high',
    deadline: 2,
    assignTo: ['APPEALS_TEAM'],
    metrics: ['denial_processing_time', 'routing_accuracy']
  },
  {
    id: 'denial-record-creation',
    name: 'Denial Record Creation and Confirmation',
    description: 'UR nurse opens encounter and creates/confirms denial record',
    trigger: 'ENCOUNTER_OPENED',
    conditions: [
      'encounter_type = "DENIAL_REVIEW"',
      'assigned_to = "UR_NURSE"'
    ],
    actions: [
      'DETERMINE_DENIAL_TYPE', // LOC vs Medical Necessity
      'SET_DENIAL_LEVEL', // initial vs post-service
      'CAPTURE_CLOCK_DEADLINE',
      'RECORD_PAYER_REF_NUMBER',
      'DOCUMENT_REASON_CODES',
      'SET_FOLLOWUP_TICKER'
    ],
    priority: 'high',
    deadline: 4,
    assignTo: ['UR_NURSE'],
    metrics: ['record_completion_time', 'data_accuracy']
  },
  {
    id: 'p2p-routing',
    name: 'P2P Case Routing',
    description: 'Route P2P cases to PA or hospitalist with tracking',
    trigger: 'P2P_REQUIRED',
    conditions: [
      'denial_type = "MEDICAL_NECESSITY"',
      'p2p_requested = true'
    ],
    actions: [
      'ROUTE_TO_PA_OR_HOSPITALIST',
      'CREATE_TRACKING_LOG_ENTRY',
      'SCHEDULE_P2P_CALL',
      'SET_OUTCOME_TRACKING'
    ],
    priority: 'high',
    deadline: 24,
    assignTo: ['PA_TEAM', 'HOSPITALIST'],
    metrics: ['p2p_scheduling_time', 'outcome_tracking_completion']
  },
  {
    id: 'denial-metrics-tracking',
    name: 'Denial Metrics Data Collection',
    description: 'Track denial overturn % and appeal submission % by payer',
    trigger: 'DENIAL_OUTCOME_FINAL',
    conditions: [
      'outcome IN ("OVERTURNED", "UPHELD", "APPEALED")',
      'final_status = true'
    ],
    actions: [
      'UPDATE_OVERTURN_METRICS',
      'UPDATE_APPEAL_SUBMISSION_METRICS',
      'CATEGORIZE_BY_PAYER',
      'GENERATE_PERFORMANCE_REPORT'
    ],
    priority: 'medium',
    deadline: 8,
    assignTo: ['DATA_ANALYST'],
    metrics: ['denial_overturn_percentage', 'appeal_submission_percentage']
  }
];

export const SURGERY_WORKFLOW_RULES: WorkflowRule[] = [
  {
    id: 'preop-auth-verification',
    name: 'Pre-Op Authorization Verification',
    description: 'Verify authorization present and status matches (IP vs OBS)',
    trigger: 'SURGERY_SCHEDULED',
    conditions: [
      'surgery_status = "SCHEDULED"',
      'preop_phase = true'
    ],
    actions: [
      'VERIFY_AUTHORIZATION_PRESENT',
      'VALIDATE_STATUS_MATCH',
      'CHECK_MEDICARE_IP_LIST',
      'DOCUMENT_VERIFICATION_RESULT'
    ],
    priority: 'high',
    deadline: 2,
    assignTo: ['UR_TEAM', 'PREAUTH_SPECIALIST'],
    metrics: ['verification_completion_time', 'authorization_accuracy']
  },
  {
    id: 'obs-los-risk-assessment',
    name: 'OBS LOS > 2MN Risk Assessment',
    description: 'OBS surgical cases with expected LOS > 2MN for upgrade consideration',
    trigger: 'OBS_SURGERY_RISK_CHECK',
    conditions: [
      'status = "OBSERVATION"',
      'surgery_scheduled = true',
      'expected_los_hours > 48'
    ],
    actions: [
      'RUN_RISK_ASSESSMENT_TOOL',
      'EVALUATE_UPGRADE_CRITERIA',
      'CONSIDER_HOUSING_CHANGE_IMPACT',
      'ESCALATE_IF_WARRANTED'
    ],
    priority: 'high',
    deadline: 4,
    assignTo: ['PA_TEAM'],
    metrics: ['risk_assessment_accuracy', 'upgrade_recommendation_rate']
  },
  {
    id: 'postop-cpt-review',
    name: 'Post-Op CPT Review',
    description: 'Ensure intra-operative changes are captured in CPT codes',
    trigger: 'SURGERY_COMPLETED',
    conditions: [
      'surgery_status = "COMPLETED"',
      'postop_phase = true'
    ],
    actions: [
      'REVIEW_INTRAOP_CHANGES',
      'VALIDATE_CPT_ACCURACY',
      'DOCUMENT_PROCEDURE_CHANGES',
      'UPDATE_AUTHORIZATION_IF_NEEDED'
    ],
    priority: 'medium',
    deadline: 8,
    assignTo: ['CODING_SPECIALIST', 'UR_TEAM'],
    metrics: ['cpt_review_completion_time', 'coding_accuracy']
  },
  {
    id: 'surgery-volume-metrics',
    name: 'Surgery Volume Metrics Tracking',
    description: 'Track reviews per day baseline and targets',
    trigger: 'DAILY_METRICS_UPDATE',
    conditions: [
      'time = "END_OF_DAY"',
      'surgery_reviews_completed > 0'
    ],
    actions: [
      'CALCULATE_DAILY_VOLUME',
      'COMPARE_TO_BASELINE',
      'ASSESS_TARGET_ACHIEVEMENT',
      'GENERATE_VOLUME_REPORT'
    ],
    priority: 'low',
    deadline: 24,
    assignTo: ['DATA_ANALYST'],
    metrics: ['daily_review_volume', 'target_achievement_rate']
  }
];

export const READMISSION_DENIAL_RULES: WorkflowRule[] = [
  {
    id: 'readmission-denial-trigger',
    name: 'Readmission Denial Processing',
    description: 'Handle readmission-specific denials with 30-day tracking',
    trigger: 'READMISSION_DENIAL_RECEIVED',
    conditions: [
      'denial_type = "READMISSION"',
      'readmission_window_days <= 30'
    ],
    actions: [
      'LINK_TO_PREVIOUS_ADMISSION',
      'ASSESS_RELATEDNESS',
      'EVALUATE_DISCHARGE_PLANNING',
      'DOCUMENT_CLINICAL_RATIONALE'
    ],
    priority: 'high',
    deadline: 6,
    assignTo: ['PA_TEAM', 'CASE_MANAGER'],
    metrics: ['readmission_denial_rate', 'relatedness_assessment_accuracy']
  }
];

// Workflow execution priority matrix
export const WORKFLOW_PRIORITY_MATRIX = {
  'OVERDUE_TASKS': {
    priority: 'critical',
    escalation: 'immediate',
    notifications: ['SUPERVISOR', 'MANAGER']
  },
  'HIGH_PRIORITY_NEW': {
    priority: 'high',
    escalation: '2_hours',
    notifications: ['ASSIGNED_STAFF']
  },
  'MEDIUM_PRIORITY': {
    priority: 'medium',
    escalation: '8_hours',
    notifications: ['ASSIGNED_STAFF']
  },
  'LOW_PRIORITY': {
    priority: 'low',
    escalation: '24_hours',
    notifications: []
  }
};

// Performance metrics configuration
export const WORKFLOW_METRICS = {
  'ED_ENTRY': [
    'mcg_screening_completion_rate',
    'status_assignment_accuracy',
    'borderline_case_identification_rate'
  ],
  'CONTINUED_STAY': [
    'obs_red_conversion_rate',
    'day1_review_completion_rate',
    '2mn_compliance_rate'
  ],
  'DENIALS': [
    'denial_overturn_percentage',
    'appeal_submission_percentage',
    'p2p_success_rate'
  ],
  'SURGERY': [
    'authorization_verification_rate',
    'cpt_review_accuracy',
    'daily_volume_achievement'
  ]
};

export default {
  ED_ENTRY_RULES,
  CONTINUED_STAY_RULES,
  DENIALS_WORKFLOW_RULES,
  SURGERY_WORKFLOW_RULES,
  READMISSION_DENIAL_RULES,
  WORKFLOW_PRIORITY_MATRIX,
  WORKFLOW_METRICS
};
