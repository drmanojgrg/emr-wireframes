// Enhanced KPI definitions with comprehensive tooltip information

export interface KPIDefinition {
  id: string;
  title: string;
  target: string;
  description: string;
  benchmark: {
    excellent: string;
    good: string;
    acceptable: string;
    warning: string;
    critical: string;
  };
  whatItMeans: string;
  whyItMatters: string;
  watchOutFor: string[];
  actions: string[];
  formula?: string;
  dataSource?: string;
  frequency: 'real-time' | 'daily' | 'weekly' | 'monthly';
  priority: 'critical' | 'high' | 'medium' | 'low';
  category: 'financial' | 'quality' | 'operational' | 'compliance';
  trend: {
    goodDirection: 'increase' | 'decrease' | 'stable';
    timeframe: string;
  };
  context: {
    medicare?: string;
    medicaid?: string;
    commercial?: string;
    special?: string;
    quality?: string;
  };
}

export interface KPITooltipData {
  definition: KPIDefinition;
  currentValue?: number | string;
  targetValue?: number | string;
  status?: 'excellent' | 'good' | 'acceptable' | 'warning' | 'critical';
  trend?: 'up' | 'down' | 'stable';
  lastUpdated?: Date;
}

// Comprehensive KPI Database
export const KPI_DEFINITIONS: Record<string, KPIDefinition> = {
  'observation-rate': {
    id: 'observation-rate',
    title: 'Observation Rate',
    target: '18-22%',
    description: 'Percentage of total admissions placed in observation status vs inpatient status',
    benchmark: {
      excellent: '18-22%',
      good: '15-25%',
      acceptable: '12-28%',
      warning: '10-30%',
      critical: '<10% or >30%'
    },
    whatItMeans: 'The proportion of patients admitted to observation status rather than full inpatient admission. This reflects appropriate utilization of hospital services.',
    whyItMatters: 'Directly impacts revenue, compliance, and patient care. Too high reduces revenue and patient protection; too low increases denials and audit risk.',
    watchOutFor: [
      'Medicare 2-midnight rule violations',
      'Payer-specific observation requirements',
      'Increased readmission rates from premature discharge',
      'Patient satisfaction issues with observation status',
      'Revenue impact from reduced inpatient reimbursement'
    ],
    actions: [
      'Review daily observation census and trends',
      'Monitor payer-specific patterns',
      'Ensure 2MN rule compliance for Medicare Advantage',
      'Track observation to inpatient conversions',
      'Analyze denial patterns by payer'
    ],
    formula: '(Observation Admissions ÷ Total Admissions) × 100',
    dataSource: 'ADT System, Care Management Mart',
    frequency: 'daily',
    priority: 'high',
    category: 'financial',
    trend: {
      goodDirection: 'stable',
      timeframe: 'Rolling 30-day average'
    },
    context: {
      medicare: 'Must comply with 2-midnight rule and Medicare guidelines',
      medicaid: 'State-specific requirements may apply',
      commercial: 'Varies by payer contract and authorization requirements'
    }
  },
  
  'denial-rate': {
    id: 'denial-rate',
    title: 'Denial Rate',
    target: '<5%',
    description: 'Percentage of claims initially denied by payers, primarily for inpatient vs observation status decisions',
    benchmark: {
      excellent: '<3%',
      good: '3-5%',
      acceptable: '5-8%',
      warning: '8-12%',
      critical: '>12%'
    },
    whatItMeans: 'The rate at which insurance payers initially deny claims, usually due to level of care disagreements between observation and inpatient status.',
    whyItMatters: 'High denial rates significantly impact cash flow, require extensive appeals processes, and indicate potential compliance issues.',
    watchOutFor: [
      'Payer-specific denial patterns',
      'Systematic denials indicating policy changes',
      'Increased retrospective denials',
      'DRG-specific denial trends',
      'Geographic or facility-specific patterns'
    ],
    actions: [
      'Track denial reasons by payer and DRG',
      'Monitor overturn success rates',
      'Implement proactive peer-to-peer programs',
      'Escalate systematic issues to leadership',
      'Review and update internal guidelines'
    ],
    formula: '(Denied Claims ÷ Total Claims Submitted) × 100',
    dataSource: 'Claims Management System, Denial Mart',
    frequency: 'daily',
    priority: 'critical',
    category: 'financial',
    trend: {
      goodDirection: 'decrease',
      timeframe: 'Rolling 30-day average'
    },
    context: {
      medicare: '2MN rule compliance critical for Medicare Advantage',
      commercial: 'Varies significantly by payer contract terms'
    }
  },

  'p2p-overturn-rate': {
    id: 'p2p-overturn-rate',
    title: 'P2P Overturn Rate',
    target: '60-70%',
    description: 'Percentage of peer-to-peer discussions that result in overturning initial denials',
    benchmark: {
      excellent: '>70%',
      good: '60-70%',
      acceptable: '50-60%',
      warning: '40-50%',
      critical: '<40%'
    },
    whatItMeans: 'Success rate of physician-to-physician conversations in convincing payers to reverse denial decisions.',
    whyItMatters: 'High overturn rates indicate effective clinical communication and appropriate care decisions. Low rates may suggest documentation or clinical issues.',
    watchOutFor: [
      'Declining success rates with specific payers',
      'Physician-specific performance variations',
      'Documentation quality issues',
      'Changes in payer medical directors',
      'Case complexity vs. success rate correlation'
    ],
    actions: [
      'Track performance by individual physician',
      'Provide P2P training and best practices',
      'Monitor payer-specific success rates',
      'Document P2P outcomes for pattern analysis',
      'Share successful case strategies across team'
    ],
    formula: '(Successful P2P Overturns ÷ Total P2P Attempts) × 100',
    dataSource: 'P2P Tracking System, Appeals Database',
    frequency: 'daily',
    priority: 'high',
    category: 'operational',
    trend: {
      goodDirection: 'increase',
      timeframe: 'Monthly trending'
    },
    context: {
      medicare: 'CMS guidelines influence success rates',
      commercial: 'Varies by payer medical director preferences'
    }
  },

  'appeal-overturn-rate': {
    id: 'appeal-overturn-rate',
    title: 'Appeal Overturn Rate',
    target: '≥50%',
    description: 'Percentage of formal appeals that successfully reverse denial decisions',
    benchmark: {
      excellent: '>70%',
      good: '60-70%',
      acceptable: '50-60%',
      warning: '40-50%',
      critical: '<40%'
    },
    whatItMeans: 'Success rate of formal appeal processes in overturning initial claim denials.',
    whyItMatters: 'Indicates quality of documentation, appropriateness of care decisions, and effectiveness of appeal strategies.',
    watchOutFor: [
      'Time-consuming appeal processes',
      'Payer-specific appeal success patterns',
      'Documentation quality issues',
      'Appeal level success rates (1st, 2nd, 3rd)',
      'Cost-effectiveness of appeal efforts'
    ],
    actions: [
      'Analyze successful appeal strategies',
      'Improve initial documentation quality',
      'Track appeal timelines and costs',
      'Identify patterns in successful appeals',
      'Train staff on effective appeal writing'
    ],
    formula: '(Successful Appeals ÷ Total Appeals Filed) × 100',
    dataSource: 'Appeals Management System',
    frequency: 'monthly',
    priority: 'high',
    category: 'financial',
    trend: {
      goodDirection: 'increase',
      timeframe: 'Quarterly analysis'
    },
    context: {
      medicare: 'Medicare appeal timelines and requirements',
      commercial: 'Varies by contract and state regulations'
    }
  },

  'case-mix-index': {
    id: 'case-mix-index',
    title: 'Case Mix Index (CMI)',
    target: '>1.5',
    description: 'Average relative weight of hospital DRGs, reflecting patient complexity and severity',
    benchmark: {
      excellent: '>1.8',
      good: '1.6-1.8',
      acceptable: '1.4-1.6',
      warning: '1.2-1.4',
      critical: '<1.2'
    },
    whatItMeans: 'Measures the average complexity and resource intensity of patients treated, directly affecting reimbursement rates.',
    whyItMatters: 'Higher CMI increases reimbursement per case and reflects appropriate documentation of patient severity and complexity.',
    watchOutFor: [
      'Declining CMI trends indicating under-documentation',
      'Artificial CMI inflation through inappropriate coding',
      'Service line variations in CMI performance',
      'Impact of observation rate on CMI calculation',
      'Seasonal variations in patient complexity'
    ],
    actions: [
      'Review CDI/UR flagged cases daily',
      'Focus on accurate diagnosis capture',
      'Issue timely clinical documentation queries',
      'Monitor DRG assignment accuracy',
      'Track CC/MCC capture rates'
    ],
    formula: 'Sum of DRG weights ÷ Number of discharges',
    dataSource: 'Case Mix Reports, DRG Assignment System',
    frequency: 'monthly',
    priority: 'high',
    category: 'financial',
    trend: {
      goodDirection: 'increase',
      timeframe: 'Monthly with quarterly deep dive'
    },
    context: {
      medicare: 'Medicare severity DRG (MS-DRG) system',
      medicaid: 'May use different DRG grouping methodology'
    }
  },

  'readmission-rate': {
    id: 'readmission-rate',
    title: '30-Day Readmission Rate',
    target: '<15%',
    description: 'Percentage of patients readmitted within 30 days of discharge',
    benchmark: {
      excellent: '<10%',
      good: '10-13%',
      acceptable: '13-16%',
      warning: '16-20%',
      critical: '>20%'
    },
    whatItMeans: 'Rate of unplanned readmissions within 30 days, indicating quality of care and discharge planning effectiveness.',
    whyItMatters: 'High readmission rates result in financial penalties, quality score impacts, and indicate potential care quality issues.',
    watchOutFor: [
      'CMS penalty thresholds and benchmarks',
      'Diagnosis-specific readmission patterns',
      'Premature discharge from observation status',
      'Inadequate discharge planning',
      'Social determinants affecting readmissions'
    ],
    actions: [
      'Monitor high-risk diagnoses (CHF, COPD, MI)',
      'Implement readmission prevention protocols',
      'Enhance discharge planning processes',
      'Track prior readmission history',
      'Balance UR decisions with quality impact'
    ],
    formula: '(30-day Readmissions ÷ Index Admissions) × 100',
    dataSource: 'Quality Reporting System, CMS Hospital Compare',
    frequency: 'monthly',
    priority: 'high',
    category: 'quality',
    trend: {
      goodDirection: 'decrease',
      timeframe: 'Rolling 12-month average'
    },
    context: {
      medicare: 'Subject to CMS readmission reduction program penalties',
      quality: 'Impacts Hospital Consumer Assessment scores'
    }
  },

  'length-of-stay': {
    id: 'length-of-stay',
    title: 'Average Length of Stay',
    target: 'At or below ALOS benchmark',
    description: 'Average number of days patients stay in the hospital',
    benchmark: {
      excellent: '10% below ALOS',
      good: '5% below to 5% above ALOS',
      acceptable: '5-10% above ALOS',
      warning: '10-15% above ALOS',
      critical: '>15% above ALOS'
    },
    whatItMeans: 'Average duration of hospital stays, indicating efficiency of care delivery and discharge planning.',
    whyItMatters: 'Impacts bed utilization, costs, and revenue. Extended stays may indicate care delays or discharge barriers.',
    watchOutFor: [
      'Service line variations in LOS performance',
      'Discharge planning delays',
      'Social factors affecting discharge',
      'Clinical complications extending stays',
      'Weekend discharge patterns'
    ],
    actions: [
      'Daily multidisciplinary rounds',
      'Early discharge planning initiation',
      'Monitor discharge barriers',
      'Track geometric mean LOS trends',
      'Analyze outlier cases'
    ],
    formula: 'Total Patient Days ÷ Number of Discharges',
    dataSource: 'ADT System, Length of Stay Reports',
    frequency: 'daily',
    priority: 'medium',
    category: 'operational',
    trend: {
      goodDirection: 'decrease',
      timeframe: 'Monthly with daily monitoring'
    },
    context: {
      medicare: 'Impacts MS-DRG reimbursement calculations',
      quality: 'May affect patient satisfaction scores'
    }
  },

  'cc-mcc-capture': {
    id: 'cc-mcc-capture',
    title: 'CC/MCC Capture Rate',
    target: '>85%',
    description: 'Percentage of eligible complications and comorbidities properly documented and coded',
    benchmark: {
      excellent: '>90%',
      good: '85-90%',
      acceptable: '80-85%',
      warning: '75-80%',
      critical: '<75%'
    },
    whatItMeans: 'How effectively the hospital captures and documents patient complications and comorbidities that affect DRG assignment.',
    whyItMatters: 'Proper CC/MCC capture significantly increases reimbursement and accurately reflects patient complexity.',
    watchOutFor: [
      'Missed documentation opportunities',
      'Late query responses from physicians',
      'Inconsistent documentation practices',
      'Coding accuracy issues',
      'Revenue impact of missed CCs/MCCs'
    ],
    actions: [
      'Real-time CDI review and queries',
      'Physician education on documentation',
      'AI-assisted CC/MCC identification',
      'Monitor query response rates',
      'Track revenue impact of captured CCs/MCCs'
    ],
    formula: '(Documented CCs/MCCs ÷ Total Eligible CCs/MCCs) × 100',
    dataSource: 'CDI System, Coding Database',
    frequency: 'weekly',
    priority: 'high',
    category: 'financial',
    trend: {
      goodDirection: 'increase',
      timeframe: 'Monthly with weekly monitoring'
    },
    context: {
      medicare: 'MS-DRG system recognizes specific CC/MCC categories',
      commercial: 'May vary by payer contract terms'
    }
  }
};

// Helper functions for KPI status determination
export const getKPIStatus = (value: number, kpiId: string): 'excellent' | 'good' | 'acceptable' | 'warning' | 'critical' => {
  // This would contain logic to determine status based on value and benchmark ranges
  // Implementation would parse benchmark strings and compare values
  return 'good'; // Placeholder
};

export const getKPIColor = (status: string): string => {
  switch (status) {
    case 'excellent': return 'green';
    case 'good': return 'blue';
    case 'acceptable': return 'yellow';
    case 'warning': return 'orange';
    case 'critical': return 'red';
    default: return 'gray';
  }
};
