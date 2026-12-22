// Centralized KPI System for  UR-PA
// Comprehensive data structure considering full hospital workflow context

export type RoleCategory = 'UR' | 'PA' | 'SHARED';
export type FunctionalCategory = 'financial' | 'operational' | 'quality' | 'compliance';
export type KPITrend = 'up' | 'down' | 'neutral';
export type KPIStatus = 'excellent' | 'good' | 'acceptable' | 'warning' | 'critical';

export interface CentralKPIDefinition {
  id: string;
  title: string;
  description: string;
  
  // Role-based categorization
  roleCategory: RoleCategory;
  
  // Functional categorization
  functionalCategory: FunctionalCategory;
  
  // Current performance
  currentValue: number | string;
  target: string;
  trend: KPITrend;
  status: KPIStatus;
  
  // Detailed information for hover tooltips
  tooltip: {
    whatItMeans: string;
    whyItMatters: string;
    benchmarks: {
      excellent: string;
      good: string;
      acceptable: string;
      warning: string;
      critical: string;
    };
    watchOutFor: string[];
    actionItems: string[];
    contextualInfo: {
      medicare?: string;
      medicaid?: string;
      commercial?: string;
      hospitalSpecific?: string;
    };
    formula?: string;
    dataSource: string;
    updateFrequency: string;
  };
  
  // Visual representation
  icon: string;
  color: string;
  subtitle?: string;
  
  // Hospital-specific context
  hospitalContext: {
    departmentImpact: string[];
    workflowIntegration: string;
    escalationPath: string;
    stakeholders: string[];
  };
}

// Centralized KPI Data Store
export const CENTRAL_KPI_DATA: CentralKPIDefinition[] = [
  // ================================
  // SHARED KPIs (Both UR and PA)
  // ================================
  {
    id: 'observation-rate',
    title: 'Observation Rate',
    description: 'Percentage of total admissions placed in observation vs inpatient status',
    roleCategory: 'SHARED',
    functionalCategory: 'financial',
    currentValue: 21.5,
    target: '18-22%',
    trend: 'up',
    status: 'good',
    tooltip: {
      whatItMeans: 'Percentage of total admissions placed in observation vs inpatient - critical for revenue optimization and compliance.',
      whyItMatters: 'Too High (Above 22%): May reduce revenue and give less protection/appeal rights to patients. Too Low (Under 18%): Increases denials and may trigger compliance audits (especially for IP stay under 48hrs). May also decrease CMI. At Target (18-22%): Optimal balance between revenue protection and compliance.',
      benchmarks: {
        excellent: '19-21% (Optimal balance)',
        good: '18-22% (Target range)',
        acceptable: '16-24% (Acceptable variance)',
        warning: '14-26% (Monitor closely)',
        critical: 'Below 14% or Above 26% (Immediate action required)'
      },
      watchOutFor: [
        'Revenue reduction from excessive observation placement',
        'Compliance audit triggers from under-utilization',
        'Loss of patient appeal rights with observation status',
        'CMI impact from status decisions'
      ],
      actionItems: [
        'Review daily Blitz data and flag outliers',
        'Monitor trends weekly for pattern identification',
        'Track payer-specific observation requirements',
        'Ensure 2MN rule compliance for Medicare Advantage and Medicare'
      ],
      contextualInfo: {
        medicare: 'Must comply with 2-midnight rule and CMS guidelines',
        medicaid: 'State-specific requirements may apply',
        commercial: 'Varies by payer contract and authorization requirements',
        hospitalSpecific: ' target aligns with national benchmarks'
      },
      formula: '(Observation Admissions ÷ Total Admissions) × 100',
      dataSource: 'ADT System, Care Management Mart, Blitz Data',
      updateFrequency: 'Real-time updates from ADT feeds'
    },
    icon: 'Eye',
    color: 'blue',
    subtitle: '15 patients today',
    hospitalContext: {
      departmentImpact: ['Emergency Department', 'Case Management', 'Revenue Cycle', 'Clinical Documentation'],
      workflowIntegration: 'Integrated with Blitz data OBS Red tracking and smart triggers',
      escalationPath: 'UR → PA → Medical Director → CMO',
      stakeholders: ['UR Team', 'PA Team', 'Case Managers', 'Emergency Physicians', 'Hospitalists']
    }
  },

  {
    id: 'denial-rate',
    title: 'Denial Rate',
    description: 'The gray-zone fight of IP vs Observation status decisions',
    roleCategory: 'SHARED',
    functionalCategory: 'financial',
    currentValue: '3.2%',
    target: 'Under 5%',
    trend: 'down',
    status: 'excellent',
    tooltip: {
      whatItMeans: 'The percentage of cases denied by payers, primarily focused on inpatient vs observation status decisions.',
      whyItMatters: 'High Rate (Above 5%): High denial rates erode revenue and require extensive appeals process. Low Rate (Under 5%): Optimal performance - minimized revenue loss and administrative burden. Trending Analysis: Track payer-specific trends and monitor overturn success rates.',
      benchmarks: {
        excellent: 'Under 3% (Outstanding performance)',
        good: '3-5% (Target range)',
        acceptable: '5-7% (Acceptable but monitor)',
        warning: '7-10% (Requires intervention)',
        critical: 'Above 10% (Immediate action required)'
      },
      watchOutFor: [
        'Payer-specific denial patterns',
        'Medicare Advantage 2MN rule violations',
        'DRG-specific denial trends',
        'Appeals overturn rate declining'
      ],
      actionItems: [
        'Track payer-specific denial trends',
        'Monitor overturn success rates by reviewer',
        'Escalate systemic issues to administration',
        'Apply Medicare Advantage 2MN hospital level of care requirement rule',
        'Create DRG denials trend analysis',
        'Use reason for upheld denial for intervention strategies'
      ],
      contextualInfo: {
        medicare: 'Medicare Advantage plans should follow 2MN hospital level of care requirement rule',
        commercial: 'Varies significantly by payer contract terms',
        hospitalSpecific: ' tracks by individual payer contracts'
      },
      formula: '(Denied Cases / Total Cases Reviewed) × 100',
      dataSource: 'Payer Denial Reports, Appeals Database',
      updateFrequency: 'Daily updates'
    },
    icon: 'XCircle',
    color: 'red',
    subtitle: 'Rolling 30-day average',
    hospitalContext: {
      departmentImpact: ['UR', 'PA', 'Appeals', 'Finance', 'Case Management'],
      workflowIntegration: 'Medicare Advantage plans should follow 2MN hospital level of care requirement rule',
      escalationPath: 'UR Staff → PA → Appeals → Administration',
      stakeholders: ['UR Team', 'Physician Advisors', 'Appeals Coordinators', 'Finance']
    }
  },

  // ================================
  // UR-SPECIFIC KPIs
  // ================================
  {
    id: 'ur-reviews-completed',
    title: 'UR Reviews Completed',
    description: 'Daily completion rate of utilization review assessments',
    roleCategory: 'UR',
    functionalCategory: 'operational',
    currentValue: 12,
    target: '15-20 daily',
    trend: 'up',
    status: 'acceptable',
    tooltip: {
      whatItMeans: 'Number of completed utilization reviews performed by UR team including initial screenings, continued stay reviews, and status determinations.',
      whyItMatters: 'Ensures timely patient flow, prevents delays in care transitions, and maintains compliance with regulatory requirements.',
      benchmarks: {
        excellent: '>18 daily',
        good: '15-18 daily',
        acceptable: '12-15 daily',
        warning: '8-12 daily',
        critical: '<8 daily'
      },
      watchOutFor: [
        'Backlog of pending reviews',
        'Missed admission screening windows',
        'Weekend and holiday coverage gaps',
        'High acuity patient load affecting review time'
      ],
      actionItems: [
        'Prioritize by patient acuity and LOS',
        'Use Blitz data smart triggers for workflow optimization',
        'Coordinate with case management for discharge planning',
        'Escalate complex cases to PA team promptly'
      ],
      contextualInfo: {
        hospitalSpecific: ' UR team target based on 145 average daily census',
        medicare: 'CMS requires timely review for continued stay determinations',
        commercial: 'Payer-specific review requirements may vary'
      },
      formula: 'Count of completed UR reviews per day',
      dataSource: 'UR Workflow System, Task Management Database',
      updateFrequency: 'Real-time updates as reviews are completed'
    },
    icon: 'CheckCircle',
    color: 'blue',
    subtitle: 'Target: 15-20 daily',
    hospitalContext: {
      departmentImpact: ['UR Department', 'Case Management', 'Clinical Units', 'Bed Management'],
      workflowIntegration: 'Integrated with Blitz data triggers and AMS routing system',
      escalationPath: 'UR Team → UR Manager → PA Team → Medical Director',
      stakeholders: ['UR RNs', 'UR Manager', 'Case Managers', 'Unit Managers']
    }
  },

  {
    id: 'blitz-smart-triggers',
    title: 'Smart Triggers Processed',
    description: 'Automated triggers from Blitz data requiring UR intervention',
    roleCategory: 'UR',
    functionalCategory: 'operational',
    currentValue: 8,
    target: '5-12 daily',
    trend: 'neutral',
    status: 'good',
    tooltip: {
      whatItMeans: 'Number of automated alerts generated from Blitz data analysis requiring immediate UR attention, including IPO violations and risk factors.',
      whyItMatters: 'Enables proactive intervention before denials occur and ensures appropriate level of care determinations.',
      benchmarks: {
        excellent: '5-8 daily',
        good: '8-12 daily',
        acceptable: '12-15 daily',
        warning: '15-20 daily',
        critical: '>20 daily'
      },
      watchOutFor: [
        'IPO list violations requiring immediate review',
        'Non-IPO risk factors indicating potential denials',
        'Medicare 2MN rule proximity alerts',
        'Payer-specific authorization requirements'
      ],
      actionItems: [
        'Prioritize IPO violations for immediate review',
        'Route appropriate cases to PA team',
        'Document clinical justification promptly',
        'Coordinate with attending physicians for status clarification'
      ],
      contextualInfo: {
        hospitalSpecific: ' Blitz data integration provides real-time smart triggers',
        medicare: 'IPO compliance critical for Medicare reimbursement',
        commercial: 'Payer-specific triggers based on contract requirements'
      },
      formula: 'Count of Blitz-generated alerts requiring UR action',
      dataSource: 'Blitz Data System, Smart Trigger Engine',
      updateFrequency: 'Real-time updates every 15 minutes'
    },
    icon: 'Zap',
    color: 'orange',
    subtitle: 'From Blitz data analysis',
    hospitalContext: {
      departmentImpact: ['UR Department', 'IT Systems', 'Clinical Documentation', 'PA Team'],
      workflowIntegration: 'Central component of Blitz data workflow with AMS routing',
      escalationPath: 'Smart Trigger → UR Review → PA Consultation → Physician Collaboration',
      stakeholders: ['UR Team', 'PA Team', 'IT Support', 'Clinical Staff']
    }
  },

  // ================================
  // PA-SPECIFIC KPIs
  // ================================
  {
    id: 'p2p-overturn-rate',
    title: 'P2P Overturn Rate',
    description: 'Success rate of peer-to-peer discussions in overturning denials',
    roleCategory: 'PA',
    functionalCategory: 'operational',
    currentValue: 68,
    target: '60-70%',
    trend: 'up',
    status: 'good',
    tooltip: {
      whatItMeans: 'Percentage of peer-to-peer phone calls that successfully convince payers to reverse initial denial decisions.',
      whyItMatters: 'High overturn rates indicate effective clinical communication and appropriate care decisions. Directly impacts revenue recovery.',
      benchmarks: {
        excellent: '>70%',
        good: '60-70%',
        acceptable: '50-60%',
        warning: '40-50%',
        critical: '<40%'
      },
      watchOutFor: [
        'Declining success rates with specific payers',
        'PA-specific performance variations',
        'Documentation quality issues affecting success',
        'Changes in payer medical director policies'
      ],
      actionItems: [
        'Track performance by individual PA',
        'Provide P2P training and best practices sharing',
        'Monitor payer-specific success patterns',
        'Document successful strategies for team learning'
      ],
      contextualInfo: {
        medicare: 'CMS guidelines influence P2P success rates',
        commercial: 'Success varies by payer medical director preferences',
        hospitalSpecific: ' PAs maintain detailed P2P outcome tracking'
      },
      formula: '(Successful P2P Overturns ÷ Total P2P Attempts) × 100',
      dataSource: 'P2P Tracking System, Appeals Database',
      updateFrequency: 'Updated immediately after each P2P call'
    },
    icon: 'Phone',
    color: 'green',
    subtitle: 'Monthly performance',
    hospitalContext: {
      departmentImpact: ['PA Team', 'Revenue Cycle', 'UR Department', 'Medical Staff'],
      workflowIntegration: 'Integrated with denial tracking and appeal workflow systems',
      escalationPath: 'P2P Call → Appeal Process → External Review → Legal Review',
      stakeholders: ['Physician Advisors', 'Medical Directors', 'Revenue Cycle Team', 'Legal Counsel']
    }
  },

  {
    id: 'pa-response-time',
    title: 'PA Response Time',
    description: 'Average time for PA to respond to UR requests',
    roleCategory: 'PA',
    functionalCategory: 'operational',
    currentValue: 2.3,
    target: '<4 hours',
    trend: 'down',
    status: 'good',
    tooltip: {
      whatItMeans: 'Average time from UR request submission to PA review completion for complex cases requiring physician advisor input.',
      whyItMatters: 'Timely PA response prevents delays in patient care decisions and maintains efficient hospital operations.',
      benchmarks: {
        excellent: '<2 hours',
        good: '2-4 hours',
        acceptable: '4-6 hours',
        warning: '6-8 hours',
        critical: '>8 hours'
      },
      watchOutFor: [
        'Accumulating backlog of pending reviews',
        'After-hours and weekend coverage gaps',
        'Complex cases requiring extensive research',
        'Multiple payer requirements delaying decisions'
      ],
      actionItems: [
        'Prioritize urgent cases by clinical acuity',
        'Implement PA call schedule for coverage',
        'Streamline common case review processes',
        'Provide decision support tools and guidelines'
      ],
      contextualInfo: {
        hospitalSpecific: ' AMS routing system tracks PA response times',
        medicare: 'CMS timely review requirements apply',
        commercial: 'Payer-specific review timeframes may vary'
      },
      formula: 'Average time from UR request to PA response completion',
      dataSource: 'AMS Routing System, PA Workflow Tracker',
      updateFrequency: 'Real-time tracking with hourly updates'
    },
    icon: 'Clock',
    color: 'green',
    subtitle: 'To UR requests',
    hospitalContext: {
      departmentImpact: ['PA Team', 'UR Department', 'Clinical Units', 'Case Management'],
      workflowIntegration: 'Core component of AMS routing and outcome tracking system',
      escalationPath: 'UR Request → PA Review → Clinical Consultation → Medical Director',
      stakeholders: ['Physician Advisors', 'UR Team', 'Medical Directors', 'Department Chiefs']
    }
  },

  // ================================
  // QUALITY KPIs
  // ================================
  {
    id: 'documentation-quality',
    title: 'Clinical Documentation Score',
    description: 'Quality score of clinical documentation supporting level of care decisions',
    roleCategory: 'SHARED',
    functionalCategory: 'quality',
    currentValue: 87,
    target: '>85%',
    trend: 'up',
    status: 'good',
    tooltip: {
      whatItMeans: 'Composite score measuring completeness, accuracy, and timeliness of clinical documentation supporting utilization review decisions.',
      whyItMatters: 'High-quality documentation is essential for successful appeals, regulatory compliance, and appropriate reimbursement.',
      benchmarks: {
        excellent: '>90%',
        good: '85-90%',
        acceptable: '80-85%',
        warning: '75-80%',
        critical: '<75%'
      },
      watchOutFor: [
        'Incomplete physician documentation',
        'Missing nursing assessments',
        'Delayed documentation entries',
        'Inconsistent clinical reasoning documentation'
      ],
      actionItems: [
        'Provide targeted physician education on documentation requirements',
        'Implement real-time documentation quality alerts',
        'Conduct regular documentation audits',
        'Share successful documentation examples'
      ],
      contextualInfo: {
        medicare: 'CMS requires comprehensive documentation for level of care justification',
        commercial: 'Payer-specific documentation requirements vary',
        hospitalSpecific: ' CDI program supports documentation improvement'
      },
      formula: 'Weighted score based on completeness, accuracy, and timeliness metrics',
      dataSource: 'Clinical Documentation Improvement System, Medical Records',
      updateFrequency: 'Weekly calculation with monthly trending'
    },
    icon: 'FileText',
    color: 'blue',
    subtitle: 'CDI program score',
    hospitalContext: {
      departmentImpact: ['Medical Staff', 'Nursing', 'CDI Team', 'UR/PA Teams', 'HIM Department'],
      workflowIntegration: 'Supports all UR/PA decision-making and appeal processes',
      escalationPath: 'CDI Review → Physician Education → Department Chief → Medical Director',
      stakeholders: ['Physicians', 'Nurses', 'CDI Specialists', 'UR/PA Teams', 'HIM Director']
    }
  },

  // ================================
  // COMPLIANCE KPIs
  // ================================
  {
    id: 'medicare-ipo-compliance',
    title: 'Medicare IPO Compliance',
    description: 'Compliance rate with Medicare Inpatient-Only procedure list',
    roleCategory: 'SHARED',
    functionalCategory: 'compliance',
    currentValue: 98.5,
    target: '>95%',
    trend: 'up',
    status: 'excellent',
    tooltip: {
      whatItMeans: 'Percentage of Medicare IPO procedures correctly billed as inpatient rather than observation or outpatient.',
      whyItMatters: 'IPO violations result in automatic denials and potential audit flags from Medicare contractors.',
      benchmarks: {
        excellent: '>98%',
        good: '95-98%',
        acceptable: '90-95%',
        warning: '85-90%',
        critical: '<85%'
      },
      watchOutFor: [
        'New procedures added to IPO list',
        'Physician ordering patterns not aligned with IPO requirements',
        'Emergency department IPO procedure identification',
        'Scheduled procedure pre-authorization compliance'
      ],
      actionItems: [
        'Implement real-time IPO alerts in ordering systems',
        'Educate physicians on IPO list updates',
        'Monitor surgical scheduling for IPO procedures',
        'Track and trend IPO violations by department'
      ],
      contextualInfo: {
        medicare: 'CMS maintains and updates IPO list quarterly',
        hospitalSpecific: ' Blitz data includes IPO violation triggers'
      },
      formula: '(Correctly Billed IPO Procedures ÷ Total IPO Procedures) × 100',
      dataSource: 'Medicare IPO List, Claims Data, Blitz Data System',
      updateFrequency: 'Real-time monitoring with daily compliance reports'
    },
    icon: 'Shield',
    color: 'green',
    subtitle: 'IPO list compliance',
    hospitalContext: {
      departmentImpact: ['Surgical Services', 'UR Department', 'Revenue Cycle', 'Medical Staff'],
      workflowIntegration: 'Integrated with Blitz data smart triggers and surgical scheduling',
      escalationPath: 'IPO Violation → UR Review → PA Consultation → Surgical Director',
      stakeholders: ['Surgeons', 'UR Team', 'PA Team', 'Revenue Cycle Staff', 'Compliance Officer']
    }
  }
];

// Helper functions for filtering KPIs
export const getKPIsByRole = (role: RoleCategory): CentralKPIDefinition[] => {
  return CENTRAL_KPI_DATA.filter(kpi => kpi.roleCategory === role || kpi.roleCategory === 'SHARED');
};

export const getKPIsByFunctionalCategory = (category: FunctionalCategory): CentralKPIDefinition[] => {
  return CENTRAL_KPI_DATA.filter(kpi => kpi.functionalCategory === category);
};

export const getKPIsByRoleAndCategory = (role: RoleCategory, category: FunctionalCategory): CentralKPIDefinition[] => {
  return CENTRAL_KPI_DATA.filter(kpi => 
    (kpi.roleCategory === role || kpi.roleCategory === 'SHARED') && 
    kpi.functionalCategory === category
  );
};

export const getKPIById = (id: string): CentralKPIDefinition | undefined => {
  return CENTRAL_KPI_DATA.find(kpi => kpi.id === id);
};

// KPI status calculation helper
export const calculateKPIStatus = (currentValue: number | string, benchmarks: any): KPIStatus => {
  // Implementation would depend on specific KPI logic
  // This is a simplified version
  return 'good';
};

// Export for type checking
export type CentralKPIData = typeof CENTRAL_KPI_DATA;
