import React, { useState, useEffect } from 'react';
import { Calculator, AlertTriangle, CheckCircle, Clock, FileText, Activity, User, Stethoscope } from 'lucide-react';
import MedicareIPOChecker from '@/components/medicare/MedicareIPOChecker';
import { IPOCheckResult } from '@/utils/medicareInpatientOnlyList';
import {
  ACSRiskFactors,
  ACSRiskResults,
  SurgicalPriorAuthDecision,
  calculateACSRisk,
  evaluateSurgicalPriorAuth,
  generateACSRiskFactors
} from '@/utils/acsRiskCalculator';

interface ComprehensiveSurgicalPriorAuthProps {
  patientData?: Record<string, unknown>;
  procedureData?: Record<string, unknown>;
  onDecisionComplete?: (decision: SurgicalPriorAuthDecision) => void;
  className?: string;
}

export default function ComprehensiveSurgicalPriorAuth({
  patientData = {},
  procedureData = {},
  onDecisionComplete,
  className = ''
}: ComprehensiveSurgicalPriorAuthProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [ipoResult, setIPOResult] = useState<IPOCheckResult | null>(null);
  const [riskFactors, setRiskFactors] = useState<ACSRiskFactors | null>(null);
  const [riskResults, setRiskResults] = useState<ACSRiskResults | null>(null);
  const [finalDecision, setFinalDecision] = useState<SurgicalPriorAuthDecision | null>(null);
  const [loading, setLoading] = useState(false);

  // Initialize risk factors from patient and procedure data
  useEffect(() => {
    if (Object.keys(patientData).length > 0 && Object.keys(procedureData).length > 0) {
      const factors = generateACSRiskFactors(patientData, procedureData);
      setRiskFactors(factors);
    }
  }, [patientData, procedureData]);

  // Handle IPO check completion
  const handleIPOResult = (result: IPOCheckResult) => {
    setIPOResult(result);
    if (result.isInpatientOnly) {
      // Skip ACS calculation for IPO procedures
      setCurrentStep(4);
      generateFinalDecision(result, null);
    } else {
      setCurrentStep(2);
    }
  };

  // Handle ACS risk calculation
  const handleCalculateRisk = () => {
    if (!riskFactors) return;
    
    setLoading(true);
    setTimeout(() => {
      const results = calculateACSRisk(riskFactors);
      setRiskResults(results);
      setCurrentStep(3);
      setLoading(false);
    }, 1500); // Simulate API call delay
  };

  // Generate final decision
  const generateFinalDecision = (ipo: IPOCheckResult, risk: ACSRiskResults | null) => {
    if (!riskFactors) return;

    const ipoCheck = {
      isIPO: ipo.isInpatientOnly,
      requiresInpatient: ipo.isInpatientOnly,
      procedures: ipo.matchedProcedures.map(p => p.code)
    };

    const decision = evaluateSurgicalPriorAuth(riskFactors, ipoCheck);
    if (risk) {
      decision.riskAssessment = risk;
    }

    setFinalDecision(decision);
    setCurrentStep(4);
    onDecisionComplete?.(decision);
  };

  // Complete workflow
  const handleCompleteWorkflow = () => {
    if (ipoResult && riskResults) {
      generateFinalDecision(ipoResult, riskResults);
    }
  };

  const getStepStatus = (step: number) => {
    if (step < currentStep) return 'completed';
    if (step === currentStep) return 'current';
    return 'pending';
  };

  const getStepIcon = (step: number, status: string) => {
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-500" />;
    return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Workflow Steps */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Surgical Prior Authorization Workflow
        </h2>
        
        <div className="flex items-center justify-between mb-8">
          {[
            { id: 1, name: 'IPO Check', icon: <AlertTriangle className="w-4 h-4" /> },
            { id: 2, name: 'ACS Risk Assessment', icon: <Calculator className="w-4 h-4" /> },
            { id: 3, name: 'Rules Analysis', icon: <Activity className="w-4 h-4" /> },
            { id: 4, name: 'Final Decision', icon: <FileText className="w-4 h-4" /> }
          ].map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                getStepStatus(step.id) === 'completed' ? 'bg-green-100 border-green-500' :
                getStepStatus(step.id) === 'current' ? 'bg-blue-100 border-blue-500' :
                'bg-gray-100 border-gray-300'
              }`}>
                {getStepIcon(step.id, getStepStatus(step.id))}
              </div>
              <div className="ml-3">
                <p className={`text-sm font-medium ${
                  getStepStatus(step.id) === 'completed' ? 'text-green-600' :
                  getStepStatus(step.id) === 'current' ? 'text-blue-600' :
                  'text-gray-400'
                }`}>
                  {step.name}
                </p>
              </div>
              {index < 3 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  getStepStatus(step.id + 1) !== 'pending' ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Medicare IPO Check */}
      {currentStep >= 1 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
            Step 1: Medicare Inpatient Only List Check
          </h3>
          <MedicareIPOChecker
            procedureCodes={procedureData.cptCode ? [procedureData.cptCode as string] : []}
            onIPOAlert={handleIPOResult}
            showSearch={false}
            className="w-full"
          />
        </div>
      )}

      {/* Step 2: ACS Risk Assessment */}
      {currentStep >= 2 && !ipoResult?.isInpatientOnly && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <Calculator className="w-5 h-5 mr-2 text-blue-600" />
            Step 2: ACS Risk Calculator Assessment
          </h3>
          
          {riskFactors && (
            <div className="space-y-6">
              {/* Patient Risk Factors */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Patient Demographics
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>Age: {riskFactors.age} years</div>
                    <div>Sex: {riskFactors.sex}</div>
                    <div>ASA: {riskFactors.asa}</div>
                    <div>Emergency: {riskFactors.emergencyCase ? 'Yes' : 'No'}</div>
                  </div>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2 flex items-center">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Comorbidities
                  </h4>
                  <div className="space-y-2 text-sm">
                    {riskFactors.chf && <div>• CHF</div>}
                    {riskFactors.copd && <div>• COPD</div>}
                    {riskFactors.diabetes !== 'none' && <div>• Diabetes ({riskFactors.diabetes})</div>}
                    {riskFactors.renalFailure && <div>• Renal Failure</div>}
                    {riskFactors.smoking && <div>• Smoking</div>}
                    {!riskFactors.chf && !riskFactors.copd && riskFactors.diabetes === 'none' && 
                     !riskFactors.renalFailure && !riskFactors.smoking && <div>None documented</div>}
                  </div>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2 flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    Procedure Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>CPT: {riskFactors.cptCode}</div>
                    <div>Approach: {riskFactors.approach}</div>
                    <div>Wound Class: {riskFactors.woundClass}</div>
                    <div>Anesthesia: {riskFactors.anesthesia}</div>
                  </div>
                </div>
              </div>
              
              {/* Calculate Risk Button */}
              {!riskResults && (
                <div className="text-center">
                  <button
                    onClick={handleCalculateRisk}
                    disabled={loading}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      loading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {loading ? (
                      <>
                        <Clock className="w-4 h-4 inline mr-2 animate-spin" />
                        Calculating Risk...
                      </>
                    ) : (
                      <>
                        <Calculator className="w-4 h-4 inline mr-2" />
                        Calculate ACS Risk
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Step 3: Risk Results */}
      {riskResults && currentStep >= 3 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-purple-600" />
            Step 3: Risk Assessment Results
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-red-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-red-600">
                {riskResults.seriousComplication.toFixed(1)}%
              </div>
              <div className="text-sm text-red-800">Serious Complications</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-orange-600">
                {riskResults.mortality.toFixed(1)}%
              </div>
              <div className="text-sm text-orange-800">Mortality Risk</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">
                {riskResults.expectedLOS.toFixed(1)}
              </div>
              <div className="text-sm text-blue-800">Expected LOS (days)</div>
            </div>
            <div className={`p-4 rounded-lg text-center ${
              riskResults.riskCategory === 'low' ? 'bg-green-50' :
              riskResults.riskCategory === 'moderate' ? 'bg-yellow-50' :
              riskResults.riskCategory === 'high' ? 'bg-orange-50' : 'bg-red-50'
            }`}>
              <div className={`text-2xl font-bold ${
                riskResults.riskCategory === 'low' ? 'text-green-600' :
                riskResults.riskCategory === 'moderate' ? 'text-yellow-600' :
                riskResults.riskCategory === 'high' ? 'text-orange-600' : 'text-red-600'
              }`}>
                {riskResults.riskCategory.toUpperCase()}
              </div>
              <div className={`text-sm ${
                riskResults.riskCategory === 'low' ? 'text-green-800' :
                riskResults.riskCategory === 'moderate' ? 'text-yellow-800' :
                riskResults.riskCategory === 'high' ? 'text-orange-800' : 'text-red-800'
              }`}>
                Risk Category
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h4 className="font-medium text-blue-900 mb-2">ACS Recommendation</h4>
            <p className="text-blue-800">
              Recommended Level of Care: <strong>{riskResults.recommendedLevel.toUpperCase()}</strong>
            </p>
            {riskResults.expectedLOS > 3 && (
              <p className="text-blue-800 mt-1">
                ⚠️ Expected LOS &gt; 3 days - Prior authorization required
              </p>
            )}
          </div>
          
          {!finalDecision && (
            <div className="text-center">
              <button
                onClick={handleCompleteWorkflow}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-all"
              >
                <Activity className="w-4 h-4 inline mr-2" />
                Complete Analysis
              </button>
            </div>
          )}
        </div>
      )}

      {/* Step 4: Final Decision */}
      {finalDecision && currentStep >= 4 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-green-600" />
            Step 4: Prior Authorization Decision
          </h3>
          
          <div className={`p-6 rounded-lg border-l-4 ${
            finalDecision.decision === 'approved' ? 'bg-green-50 border-green-500' :
            finalDecision.decision === 'requires_review' ? 'bg-yellow-50 border-yellow-500' :
            'bg-red-50 border-red-500'
          }`}>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                {finalDecision.decision === 'approved' ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <AlertTriangle className="h-6 w-6 text-yellow-500" />
                )}
              </div>
              <div className="ml-3 flex-1">
                <h4 className={`text-lg font-semibold ${
                  finalDecision.decision === 'approved' ? 'text-green-800' :
                  finalDecision.decision === 'requires_review' ? 'text-yellow-800' :
                  'text-red-800'
                }`}>
                  {finalDecision.decision === 'approved' ? 'APPROVED' :
                   finalDecision.decision === 'requires_review' ? 'REQUIRES PA REVIEW' :
                   'DENIED'}
                </h4>
                
                <div className="mt-4 space-y-4">
                  <div>
                    <h5 className="font-medium text-gray-900">Recommended Level of Care:</h5>
                    <p className="text-gray-700">{finalDecision.recommendedLevel.toUpperCase()}</p>
                  </div>
                  
                  {finalDecision.priorAuthRequired && (
                    <div>
                      <h5 className="font-medium text-gray-900">Prior Authorization Reasons:</h5>
                      <ul className="list-disc list-inside text-gray-700">
                        {finalDecision.priorAuthReason.map((reason, index) => (
                          <li key={index}>{reason}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {finalDecision.paReviewRequired && (
                    <div>
                      <h5 className="font-medium text-gray-900">PA Review Required:</h5>
                      <ul className="list-disc list-inside text-gray-700">
                        {finalDecision.paReviewReason.map((reason, index) => (
                          <li key={index}>{reason}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div>
                    <h5 className="font-medium text-gray-900">Next Steps:</h5>
                    <ul className="list-disc list-inside text-gray-700">
                      {finalDecision.nextSteps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
