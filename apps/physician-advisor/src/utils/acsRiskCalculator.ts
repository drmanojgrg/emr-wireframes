/**
 * ACS Risk Calculator Integration
 * Based on https://riskcalculator.facs.org/RiskCalculator/PatientInfo.jsp
 * 
 * This utility integrates with the American College of Surgeons (ACS) Risk Calculator
 * to assess surgical risk and determine appropriate level of care for non-IPO procedures.
 */

export interface ACSRiskFactors {
  // Patient Demographics
  age: number;
  sex: 'male' | 'female';
  
  // Physical Status
  functionalStatus: 'independent' | 'partially_dependent' | 'totally_dependent';
  emergencyCase: boolean;
  asa: 1 | 2 | 3 | 4 | 5; // ASA Physical Status
  
  // Comorbidities
  diabetes: 'none' | 'oral' | 'insulin';
  smoking: boolean;
  dyspnea: 'none' | 'moderate' | 'at_rest';
  ventilator: boolean;
  copd: boolean;
  ascites: boolean;
  chf: boolean;
  hypertension: boolean;
  renalFailure: boolean;
  dialysis: boolean;
  steroid: boolean;
  weightLoss: boolean;
  bleedingDisorder: boolean;
  
  // Laboratory Values
  hematocrit?: number;
  wbc?: number;
  platelets?: number;
  bun?: number;
  creatinine?: number;
  albumin?: number;
  bilirubin?: number;
  sgot?: number;
  alkalinePhosphatase?: number;
  sodium?: number;
  
  // Procedure Information
  cptCode: string;
  procedureDescription: string;
  woundClass: 'clean' | 'clean_contaminated' | 'contaminated' | 'dirty';
  
  // Surgical Approach
  approach: 'open' | 'laparoscopic' | 'robotic' | 'endoscopic';
  
  // Anesthesia
  anesthesia: 'general' | 'neuraxial' | 'regional' | 'local' | 'mac';
}

export interface ACSRiskResults {
  // Major Complications
  seriousComplication: number; // %
  anyComplication: number; // %
  pneumonia: number; // %
  cardiacComplications: number; // %
  ssi: number; // %
  uti: number; // %
  vte: number; // %
  renalFailure: number; // %
  returnToOR: number; // %
  
  // Outcomes
  mortality: number; // %
  morbidity: number; // %
  
  // Length of Stay
  expectedLOS: number; // days
  prolongedLOS: number; // % chance of >75th percentile LOS
  
  // Discharge Disposition
  dischargeToPAC: number; // % chance of discharge to post-acute care
  
  // Risk Categories
  riskCategory: 'low' | 'moderate' | 'high' | 'very_high';
  
  // Recommendations
  recommendedLevel: 'outpatient' | 'observation' | 'inpatient' | 'intensive_care';
  
  // Calculated at
  calculatedAt: Date;
}

export interface SurgicalPriorAuthDecision {
  // Initial Checks
  ipoCheck: {
    isIPO: boolean;
    requiresInpatient: boolean;
    procedures: string[];
  };
  
  // Risk Assessment
  riskAssessment?: ACSRiskResults;
  
  // Prior Auth Decision
  priorAuthRequired: boolean;
  priorAuthReason: string[];
  
  // Level of Care Recommendation
  recommendedLevel: 'outpatient' | 'observation' | 'inpatient' | 'intensive_care';
  
  // PA Review Required
  paReviewRequired: boolean;
  paReviewReason: string[];
  
  // Overall Decision
  decision: 'approved' | 'denied' | 'requires_review' | 'requires_modification';
  
  // Next Steps
  nextSteps: string[];
  
  // Calculated at
  calculatedAt: Date;
}

/**
 * Mock ACS Risk Calculator
 * In production, this would integrate with the actual ACS API
 */
export function calculateACSRisk(factors: ACSRiskFactors): ACSRiskResults {
  // Base risk calculations (simplified mock)
  let baseRisk = 0;
  
  // Age factor
  if (factors.age > 80) baseRisk += 15;
  else if (factors.age > 70) baseRisk += 10;
  else if (factors.age > 60) baseRisk += 5;
  
  // ASA factor
  baseRisk += factors.asa * 3;
  
  // Emergency case
  if (factors.emergencyCase) baseRisk += 10;
  
  // Comorbidities
  if (factors.chf) baseRisk += 8;
  if (factors.copd) baseRisk += 6;
  if (factors.diabetes === 'insulin') baseRisk += 4;
  if (factors.renalFailure) baseRisk += 7;
  if (factors.dialysis) baseRisk += 10;
  if (factors.smoking) baseRisk += 3;
  if (factors.steroid) baseRisk += 4;
  if (factors.weightLoss) baseRisk += 5;
  if (factors.bleedingDisorder) baseRisk += 3;
  if (factors.ventilator) baseRisk += 15;
  if (factors.ascites) baseRisk += 6;
  
  // Functional status
  if (factors.functionalStatus === 'totally_dependent') baseRisk += 10;
  else if (factors.functionalStatus === 'partially_dependent') baseRisk += 5;
  
  // Wound class
  if (factors.woundClass === 'dirty') baseRisk += 8;
  else if (factors.woundClass === 'contaminated') baseRisk += 5;
  else if (factors.woundClass === 'clean_contaminated') baseRisk += 2;
  
  // Calculate individual risk components
  const seriousComplication = Math.min(baseRisk, 40);
  const anyComplication = Math.min(baseRisk * 1.5, 60);
  const mortality = Math.min(baseRisk * 0.3, 12);
  
  // Expected LOS calculation
  let expectedLOS = 1;
  if (factors.emergencyCase) expectedLOS += 1;
  if (factors.asa >= 3) expectedLOS += 1;
  if (factors.age > 70) expectedLOS += 0.5;
  if (factors.chf || factors.copd || factors.renalFailure) expectedLOS += 1;
  
  // Procedure-specific LOS adjustments
  const procedureComplexity = getProcedureComplexity(factors.cptCode);
  expectedLOS += procedureComplexity.baseLOS;
  
  // Risk category
  let riskCategory: 'low' | 'moderate' | 'high' | 'very_high';
  if (seriousComplication < 5) riskCategory = 'low';
  else if (seriousComplication < 15) riskCategory = 'moderate';
  else if (seriousComplication < 30) riskCategory = 'high';
  else riskCategory = 'very_high';
  
  // Level of care recommendation
  let recommendedLevel: 'outpatient' | 'observation' | 'inpatient' | 'intensive_care';
  if (expectedLOS < 1 && riskCategory === 'low') recommendedLevel = 'outpatient';
  else if (expectedLOS <= 2 && riskCategory !== 'very_high') recommendedLevel = 'observation';
  else if (riskCategory === 'very_high' || factors.asa >= 4) recommendedLevel = 'intensive_care';
  else recommendedLevel = 'inpatient';
  
  return {
    seriousComplication,
    anyComplication,
    pneumonia: Math.min(baseRisk * 0.2, 8),
    cardiacComplications: Math.min(baseRisk * 0.15, 6),
    ssi: Math.min(baseRisk * 0.25, 10),
    uti: Math.min(baseRisk * 0.1, 4),
    vte: Math.min(baseRisk * 0.05, 2),
    renalFailure: Math.min(baseRisk * 0.08, 3),
    returnToOR: Math.min(baseRisk * 0.12, 5),
    mortality,
    morbidity: anyComplication,
    expectedLOS,
    prolongedLOS: Math.min(baseRisk * 0.8, 32),
    dischargeToPAC: Math.min(baseRisk * 1.2, 48),
    riskCategory,
    recommendedLevel,
    calculatedAt: new Date()
  };
}

/**
 * Get procedure complexity information
 */
function getProcedureComplexity(cptCode: string): {
  baseLOS: number;
  complexity: 'minor' | 'moderate' | 'major' | 'complex';
  requiresICU: boolean;
} {
  // Common procedure classifications
  const procedures: Record<string, {
    baseLOS: number;
    complexity: 'minor' | 'moderate' | 'major' | 'complex';
    requiresICU: boolean;
  }> = {
    // Minor procedures
    '19081': { baseLOS: 0, complexity: 'minor', requiresICU: false }, // Breast biopsy
    '29881': { baseLOS: 0, complexity: 'minor', requiresICU: false }, // Arthroscopy
    '47562': { baseLOS: 1, complexity: 'moderate', requiresICU: false }, // Laparoscopic cholecystectomy
    
    // Moderate procedures
    '44970': { baseLOS: 2, complexity: 'moderate', requiresICU: false }, // Laparoscopic appendectomy
    '43280': { baseLOS: 1, complexity: 'moderate', requiresICU: false }, // Laparoscopic fundoplication
    '49505': { baseLOS: 1, complexity: 'moderate', requiresICU: false }, // Hernia repair
    
    // Major procedures
    '27447': { baseLOS: 3, complexity: 'major', requiresICU: false }, // Total knee replacement
    '27130': { baseLOS: 3, complexity: 'major', requiresICU: false }, // Total hip replacement
    '44150': { baseLOS: 5, complexity: 'major', requiresICU: false }, // Colectomy
    
    // Complex procedures
    '33533': { baseLOS: 7, complexity: 'complex', requiresICU: true }, // CABG
    '48150': { baseLOS: 10, complexity: 'complex', requiresICU: true }, // Whipple procedure
    '47135': { baseLOS: 14, complexity: 'complex', requiresICU: true }, // Liver transplant
  };
  
  return procedures[cptCode] || { baseLOS: 2, complexity: 'moderate', requiresICU: false };
}

/**
 * Main surgical prior authorization decision engine
 */
export function evaluateSurgicalPriorAuth(
  factors: ACSRiskFactors,
  ipoCheck: { isIPO: boolean; requiresInpatient: boolean; procedures: string[] }
): SurgicalPriorAuthDecision {
  const decision: SurgicalPriorAuthDecision = {
    ipoCheck,
    priorAuthRequired: false,
    priorAuthReason: [],
    recommendedLevel: 'outpatient',
    paReviewRequired: false,
    paReviewReason: [],
    decision: 'approved',
    nextSteps: [],
    calculatedAt: new Date()
  };
  
  // Step 1: IPO Check (already completed)
  if (ipoCheck.isIPO) {
    decision.priorAuthRequired = true;
    decision.priorAuthReason.push('Procedure on Medicare Inpatient Only List');
    decision.recommendedLevel = 'inpatient';
    decision.nextSteps.push('Approve inpatient admission - Medicare IPO requirement');
    decision.decision = 'approved';
    return decision;
  }
  
  // Step 2: ACS Risk Assessment for non-IPO procedures
  const riskResults = calculateACSRisk(factors);
  decision.riskAssessment = riskResults;
  
  // Step 3: Expected LOS Analysis
  if (riskResults.expectedLOS > 3) {
    decision.priorAuthRequired = true;
    decision.priorAuthReason.push(`Expected LOS > 3 days (${riskResults.expectedLOS.toFixed(1)} days)`);
  }
  
  // Step 4: Rules-based Checks
  const rulesChecks = performRulesBasedChecks(factors, riskResults);
  decision.priorAuthRequired = decision.priorAuthRequired || rulesChecks.requiresPriorAuth;
  decision.priorAuthReason.push(...rulesChecks.reasons);
  
  // Step 5: PA Review Requirements
  const paReviewChecks = checkPAReviewRequirements(factors, riskResults);
  decision.paReviewRequired = paReviewChecks.required;
  decision.paReviewReason = paReviewChecks.reasons;
  
  // Step 6: Final Level of Care Decision
  decision.recommendedLevel = riskResults.recommendedLevel;
  
  // Step 7: Overall Decision
  if (decision.paReviewRequired) {
    decision.decision = 'requires_review';
    decision.nextSteps.push('Send to PA for clinical review');
  } else if (decision.priorAuthRequired) {
    decision.decision = 'approved';
    decision.nextSteps.push(`Approve ${decision.recommendedLevel} level of care`);
  } else {
    decision.decision = 'approved';
    decision.nextSteps.push('Approve outpatient procedure');
  }
  
  return decision;
}

/**
 * Rules-based checks for prior authorization
 */
function performRulesBasedChecks(
  factors: ACSRiskFactors,
  riskResults: ACSRiskResults
): { requiresPriorAuth: boolean; reasons: string[] } {
  const reasons: string[] = [];
  let requiresPriorAuth = false;
  
  // High-risk patient criteria
  if (factors.asa >= 4) {
    requiresPriorAuth = true;
    reasons.push('ASA Physical Status ≥4');
  }
  
  if (factors.emergencyCase) {
    requiresPriorAuth = true;
    reasons.push('Emergency surgical case');
  }
  
  if (riskResults.seriousComplication > 20) {
    requiresPriorAuth = true;
    reasons.push(`High complication risk (${riskResults.seriousComplication.toFixed(1)}%)`);
  }
  
  if (riskResults.mortality > 5) {
    requiresPriorAuth = true;
    reasons.push(`High mortality risk (${riskResults.mortality.toFixed(1)}%)`);
  }
  
  // Comorbidity-based rules
  if (factors.chf && factors.copd) {
    requiresPriorAuth = true;
    reasons.push('Multiple cardiopulmonary comorbidities');
  }
  
  if (factors.dialysis) {
    requiresPriorAuth = true;
    reasons.push('Patient on dialysis');
  }
  
  if (factors.functionalStatus === 'totally_dependent') {
    requiresPriorAuth = true;
    reasons.push('Totally dependent functional status');
  }
  
  return { requiresPriorAuth, reasons };
}

/**
 * Check if PA review is required for discrepancies
 */
function checkPAReviewRequirements(
  factors: ACSRiskFactors,
  riskResults: ACSRiskResults
): { required: boolean; reasons: string[] } {
  const reasons: string[] = [];
  let required = false;
  
  // Discrepancy checks
  if (riskResults.recommendedLevel === 'inpatient' && riskResults.expectedLOS < 2) {
    required = true;
    reasons.push('Discrepancy: Inpatient recommendation with short expected LOS');
  }
  
  if (riskResults.recommendedLevel === 'outpatient' && riskResults.seriousComplication > 15) {
    required = true;
    reasons.push('Discrepancy: Outpatient recommendation with high complication risk');
  }
  
  if (factors.age > 80 && riskResults.recommendedLevel === 'outpatient') {
    required = true;
    reasons.push('Discrepancy: Age >80 with outpatient recommendation');
  }
  
  // Complex cases requiring PA review
  if (riskResults.riskCategory === 'very_high') {
    required = true;
    reasons.push('Very high risk case requires PA review');
  }
  
  if (factors.cptCode === '48150' || factors.cptCode === '47135') {
    required = true;
    reasons.push('Complex procedure requires PA review');
  }
  
  return { required, reasons };
}

/**
 * Generate ACS Risk factors from patient data
 */
export function generateACSRiskFactors(
  patientData: Record<string, unknown>,
  procedureData: Record<string, unknown>
): ACSRiskFactors {
  return {
    age: (patientData.age as number) || 65,
    sex: (patientData.sex as 'male' | 'female') || 'female',
    functionalStatus: (patientData.functionalStatus as 'independent' | 'partially_dependent' | 'totally_dependent') || 'independent',
    emergencyCase: (patientData.emergencyCase as boolean) || false,
    asa: (patientData.asa as 1 | 2 | 3 | 4 | 5) || 2,
    diabetes: (patientData.diabetes as 'none' | 'oral' | 'insulin') || 'none',
    smoking: (patientData.smoking as boolean) || false,
    dyspnea: (patientData.dyspnea as 'none' | 'moderate' | 'at_rest') || 'none',
    ventilator: (patientData.ventilator as boolean) || false,
    copd: (patientData.copd as boolean) || false,
    ascites: (patientData.ascites as boolean) || false,
    chf: (patientData.chf as boolean) || false,
    hypertension: (patientData.hypertension as boolean) || false,
    renalFailure: (patientData.renalFailure as boolean) || false,
    dialysis: (patientData.dialysis as boolean) || false,
    steroid: (patientData.steroid as boolean) || false,
    weightLoss: (patientData.weightLoss as boolean) || false,
    bleedingDisorder: (patientData.bleedingDisorder as boolean) || false,
    cptCode: (procedureData.cptCode as string) || '',
    procedureDescription: (procedureData.description as string) || '',
    woundClass: (procedureData.woundClass as 'clean' | 'clean_contaminated' | 'contaminated' | 'dirty') || 'clean',
    approach: (procedureData.approach as 'open' | 'laparoscopic' | 'robotic' | 'endoscopic') || 'open',
    anesthesia: (procedureData.anesthesia as 'general' | 'neuraxial' | 'regional' | 'local' | 'mac') || 'general'
  };
}
