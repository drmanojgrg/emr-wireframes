/**
 * Medicare Inpatient Only List Checker
 * 
 * This utility checks if procedures require inpatient admission per Medicare rules.
 * Based on CMS-1797-F final rule and annual updates.
 * 
 * Key Rules:
 * - Procedures on the IPO list MUST be billed as inpatient
 * - Observation status is NOT allowed for these procedures
 * - Violation can result in claim denials and audit findings
 */

export interface IPOProcedure {
  code: string;
  description: string;
  category: string;
  effectiveDate: string;
  notes?: string;
}

export interface IPOCheckResult {
  isInpatientOnly: boolean;
  matchedProcedures: IPOProcedure[];
  recommendations: string[];
  alertLevel: 'none' | 'warning' | 'critical';
}

// Sample of most common Medicare Inpatient Only procedures
// In production, this would be loaded from a database with annual updates
export const MEDICARE_INPATIENT_ONLY_PROCEDURES: IPOProcedure[] = [
  // Cardiac Procedures
  {
    code: '33533',
    description: 'Coronary artery bypass, using arterial graft(s); single arterial graft',
    category: 'Cardiac Surgery',
    effectiveDate: '2024-01-01',
    notes: 'All CABG procedures require inpatient status'
  },
  {
    code: '33534',
    description: 'Coronary artery bypass, using arterial graft(s); 2 coronary arterial grafts',
    category: 'Cardiac Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '33535',
    description: 'Coronary artery bypass, using arterial graft(s); 3 coronary arterial grafts',
    category: 'Cardiac Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '33536',
    description: 'Coronary artery bypass, using arterial graft(s); 4 or more coronary arterial grafts',
    category: 'Cardiac Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '33405',
    description: 'Replacement, aortic valve, with cardiopulmonary bypass',
    category: 'Cardiac Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '33426',
    description: 'Valvuloplasty, mitral valve, with cardiopulmonary bypass',
    category: 'Cardiac Surgery',
    effectiveDate: '2024-01-01'
  },

  // Orthopedic Procedures
  {
    code: '27447',
    description: 'Arthroplasty, knee, condyle and plateau; medial AND lateral compartments with or without patella resurfacing (total knee arthroplasty)',
    category: 'Orthopedic Surgery',
    effectiveDate: '2024-01-01',
    notes: 'Total knee replacement requires inpatient status'
  },
  {
    code: '27130',
    description: 'Arthroplasty, acetabular and proximal femoral prosthetic replacement (total hip arthroplasty), with or without autograft or allograft',
    category: 'Orthopedic Surgery',
    effectiveDate: '2024-01-01',
    notes: 'Total hip replacement requires inpatient status'
  },
  {
    code: '22612',
    description: 'Arthrodesis, posterior or posterolateral technique, single level; lumbar (with lateral transverse technique, when performed)',
    category: 'Spinal Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '22630',
    description: 'Arthrodesis, posterior interbody technique, including laminectomy and/or diskectomy to prepare interspace (other than for decompression), single interspace; lumbar',
    category: 'Spinal Surgery',
    effectiveDate: '2024-01-01'
  },

  // Neurological Procedures
  {
    code: '61510',
    description: 'Craniectomy, trephination, bone flap craniotomy; for excision of brain tumor, supratentorial, except meningioma',
    category: 'Neurosurgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '61312',
    description: 'Craniectomy or craniotomy for evacuation of hematoma, supratentorial; extradural or subdural',
    category: 'Neurosurgery',
    effectiveDate: '2024-01-01'
  },

  // Vascular Procedures
  {
    code: '35701',
    description: 'Exploration (not followed by surgical repair), with or without lysis of artery; carotid artery',
    category: 'Vascular Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '35301',
    description: 'Thromboendarterectomy, including patch graft, if performed; carotid, vertebral, subclavian, by neck incision',
    category: 'Vascular Surgery',
    effectiveDate: '2024-01-01'
  },

  // Gastrointestinal Procedures
  {
    code: '43775',
    description: 'Laparoscopy, surgical, gastric restrictive procedure; longitudinal gastrectomy (ie, sleeve gastrectomy)',
    category: 'Bariatric Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '43644',
    description: 'Laparoscopy, surgical, gastric restrictive procedure; with gastric bypass and Roux-en-Y gastroenterostomy',
    category: 'Bariatric Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '48150',
    description: 'Pancreatectomy, proximal subtotal with total duodenectomy, partial gastrectomy, choledochoenterostomy and gastrojejunostomy (Whipple-type procedure)',
    category: 'General Surgery',
    effectiveDate: '2024-01-01'
  },

  // Transplant Procedures
  {
    code: '50360',
    description: 'Renal allotransplantation, implantation of graft; without recipient nephrectomy',
    category: 'Transplant Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '47135',
    description: 'Liver allotransplantation; orthotopic, partial or whole, from deceased donor (each additional segment)',
    category: 'Transplant Surgery',
    effectiveDate: '2024-01-01'
  },

  // Pulmonary Procedures
  {
    code: '32480',
    description: 'Removal of lung, other than pneumonectomy; single lobe (lobectomy)',
    category: 'Thoracic Surgery',
    effectiveDate: '2024-01-01'
  },
  {
    code: '32440',
    description: 'Removal of lung, pneumonectomy',
    category: 'Thoracic Surgery',
    effectiveDate: '2024-01-01'
  }
];

/**
 * Check if procedure codes require inpatient admission per Medicare IPO list
 */
export function checkMedicareInpatientOnly(procedureCodes: string[]): IPOCheckResult {
  const matchedProcedures: IPOProcedure[] = [];
  
  // Check each procedure code against the IPO list
  procedureCodes.forEach(code => {
    const cleanCode = code.replace(/[^0-9]/g, ''); // Remove non-numeric characters
    const match = MEDICARE_INPATIENT_ONLY_PROCEDURES.find(proc => 
      proc.code === cleanCode || proc.code === code
    );
    
    if (match) {
      matchedProcedures.push(match);
    }
  });

  const isInpatientOnly = matchedProcedures.length > 0;
  const recommendations: string[] = [];
  let alertLevel: 'none' | 'warning' | 'critical' = 'none';

  if (isInpatientOnly) {
    alertLevel = 'critical';
    recommendations.push('⚠️ CRITICAL: Procedure(s) on Medicare Inpatient Only List');
    recommendations.push('✅ REQUIRED: Patient must be admitted as INPATIENT');
    recommendations.push('❌ PROHIBITED: Observation status not allowed');
    recommendations.push('📋 ACTION: Verify admission orders reflect inpatient status');
    recommendations.push('🔍 COMPLIANCE: Document medical necessity for inpatient care');
    
    if (matchedProcedures.some(proc => proc.category === 'Cardiac Surgery')) {
      recommendations.push('💡 TIP: Cardiac procedures typically require 23-hour rule compliance');
    }
    
    if (matchedProcedures.some(proc => proc.category === 'Orthopedic Surgery')) {
      recommendations.push('💡 TIP: Orthopedic procedures may require pre-certification');
    }
  }

  return {
    isInpatientOnly,
    matchedProcedures,
    recommendations,
    alertLevel
  };
}

/**
 * Get procedure category statistics
 */
export function getIPOCategoryStats() {
  const categoryStats = MEDICARE_INPATIENT_ONLY_PROCEDURES.reduce((stats, proc) => {
    stats[proc.category] = (stats[proc.category] || 0) + 1;
    return stats;
  }, {} as Record<string, number>);

  return {
    totalProcedures: MEDICARE_INPATIENT_ONLY_PROCEDURES.length,
    categories: Object.keys(categoryStats).length,
    categoryBreakdown: categoryStats
  };
}

/**
 * Search IPO procedures by description or category
 */
export function searchIPOProcedures(searchTerm: string): IPOProcedure[] {
  const term = searchTerm.toLowerCase();
  return MEDICARE_INPATIENT_ONLY_PROCEDURES.filter(proc => 
    proc.description.toLowerCase().includes(term) ||
    proc.category.toLowerCase().includes(term) ||
    proc.code.includes(term)
  );
}

/**
 * Get procedures by category
 */
export function getIPOProceduresByCategory(category: string): IPOProcedure[] {
  return MEDICARE_INPATIENT_ONLY_PROCEDURES.filter(proc => 
    proc.category === category
  );
}

/**
 * Format IPO check result for display
 */
export function formatIPOCheckResult(result: IPOCheckResult): string {
  if (!result.isInpatientOnly) {
    return 'No Medicare Inpatient Only procedures detected. Standard admission criteria apply.';
  }

  const procedureList = result.matchedProcedures
    .map(proc => `• ${proc.code}: ${proc.description}`)
    .join('\n');

  return `Medicare Inpatient Only Alert:\n\n${procedureList}\n\n${result.recommendations.join('\n')}`;
}
