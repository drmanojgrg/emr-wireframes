'use client';

import React, { useState } from 'react';
import { RotateCcw, Database, FileText, ChevronRight } from 'lucide-react';
import ComprehensiveSurgicalPriorAuth from '@/components/surgery/ComprehensiveSurgicalPriorAuth';
import { SurgicalPriorAuthDecision } from '@/utils/acsRiskCalculator';

interface SurgicalPriorAuthTesterProps {
  className?: string;
}

// Test cases mixing IPO and non-IPO procedures
const TEST_CASES = [
  {
    id: 'ipo-cabg',
    name: 'IPO - CABG (High Risk)',
    patient: {
      firstName: 'John',
      lastName: 'Smith',
      age: 67,
      sex: 'male',
      mrn: '123456',
      emergencyCase: false,
      asa: 3,
      chf: true,
      diabetes: 'insulin',
      smoking: true,
      hypertension: true,
      functionalStatus: 'independent'
    },
    procedure: {
      cptCode: '33533',
      description: 'CABG - Coronary Artery Bypass Graft',
      woundClass: 'clean',
      approach: 'open',
      anesthesia: 'general'
    },
    expectedFlow: 'IPO → Auto-approve IP → No ACS needed'
  },
  {
    id: 'non-ipo-lap-chole',
    name: 'Non-IPO - Lap Cholecystectomy (Low Risk)',
    patient: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      age: 42,
      sex: 'female',
      mrn: '234567',
      emergencyCase: false,
      asa: 2,
      chf: false,
      diabetes: 'none',
      smoking: false,
      hypertension: false,
      functionalStatus: 'independent'
    },
    procedure: {
      cptCode: '47562',
      description: 'Laparoscopic Cholecystectomy',
      woundClass: 'clean_contaminated',
      approach: 'laparoscopic',
      anesthesia: 'general'
    },
    expectedFlow: 'Not IPO → ACS Risk → Expected LOS < 3 → Outpatient/Obs'
  },
  {
    id: 'non-ipo-spine-fusion',
    name: 'Non-IPO - Spine Fusion (High Risk)',
    patient: {
      firstName: 'Robert',
      lastName: 'Williams',
      age: 72,
      sex: 'male',
      mrn: '345678',
      emergencyCase: false,
      asa: 3,
      chf: false,
      diabetes: 'oral',
      smoking: false,
      hypertension: true,
      copd: true,
      functionalStatus: 'partially_dependent'
    },
    procedure: {
      cptCode: '22612',
      description: 'Lumbar Spinal Fusion',
      woundClass: 'clean',
      approach: 'open',
      anesthesia: 'general'
    },
    expectedFlow: 'Not IPO → ACS Risk → Expected LOS > 3 → Prior Auth → PA Review'
  },
  {
    id: 'non-ipo-emergency-append',
    name: 'Emergency Appendectomy (Rules Check)',
    patient: {
      firstName: 'Maria',
      lastName: 'Garcia',
      age: 28,
      sex: 'female',
      mrn: '456789',
      emergencyCase: true,
      asa: 2,
      chf: false,
      diabetes: 'none',
      smoking: false,
      hypertension: false,
      functionalStatus: 'independent'
    },
    procedure: {
      cptCode: '44970',
      description: 'Laparoscopic Appendectomy',
      woundClass: 'clean_contaminated',
      approach: 'laparoscopic',
      anesthesia: 'general'
    },
    expectedFlow: 'Not IPO → ACS Risk → Emergency case → Prior Auth → PA Review'
  },
  {
    id: 'ipo-total-knee',
    name: 'IPO - Total Knee Replacement',
    patient: {
      firstName: 'David',
      lastName: 'Brown',
      age: 68,
      sex: 'male',
      mrn: '567890',
      emergencyCase: false,
      asa: 2,
      chf: false,
      diabetes: 'none',
      smoking: false,
      hypertension: true,
      functionalStatus: 'independent'
    },
    procedure: {
      cptCode: '27447',
      description: 'Total Knee Replacement',
      woundClass: 'clean',
      approach: 'open',
      anesthesia: 'general'
    },
    expectedFlow: 'IPO → Auto-approve IP → No ACS needed'
  }
];

export default function SurgicalPriorAuthTester({ className = '' }: SurgicalPriorAuthTesterProps) {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [lastDecision, setLastDecision] = useState<SurgicalPriorAuthDecision | null>(null);
  const [isTestingMode, setIsTestingMode] = useState(false);

  const handleCaseSelect = (caseId: string) => {
    setSelectedCase(caseId);
    setLastDecision(null);
  };

  const handleDecisionComplete = (decision: SurgicalPriorAuthDecision) => {
    setLastDecision(decision);
  };

  const handleReset = () => {
    setSelectedCase(null);
    setLastDecision(null);
  };

  const selectedTestCase = TEST_CASES.find(tc => tc.id === selectedCase);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Surgical Prior Authorization Workflow Tester
          </h1>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsTestingMode(!isTestingMode)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isTestingMode
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Database className="w-4 h-4 inline mr-2" />
              {isTestingMode ? 'Exit Test Mode' : 'Enter Test Mode'}
            </button>
            {selectedCase && (
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
              >
                <RotateCcw className="w-4 h-4 inline mr-2" />
                Reset
              </button>
            )}
          </div>
        </div>
        
        <p className="text-gray-600">
          Test the complete surgical prior authorization workflow with realistic patient and procedure data.
          This includes IPO checks, ACS risk assessment, rules-based triggers, and PA review requirements.
        </p>
      </div>

      {/* Test Cases */}
      {isTestingMode && !selectedCase && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Test Case</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEST_CASES.map((testCase) => (
              <div
                key={testCase.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-all"
                onClick={() => handleCaseSelect(testCase.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{testCase.name}</h3>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-3">{testCase.procedure.description}</p>
                <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                  Expected: {testCase.expectedFlow}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selected Test Case Info */}
      {selectedTestCase && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Testing: {selectedTestCase.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Patient Information</h3>
              <div className="bg-gray-50 p-3 rounded space-y-1 text-sm">
                <div><strong>Name:</strong> {selectedTestCase.patient.firstName} {selectedTestCase.patient.lastName}</div>
                <div><strong>Age:</strong> {selectedTestCase.patient.age}</div>
                <div><strong>MRN:</strong> {selectedTestCase.patient.mrn}</div>
                <div><strong>ASA:</strong> {selectedTestCase.patient.asa}</div>
                <div><strong>Emergency:</strong> {selectedTestCase.patient.emergencyCase ? 'Yes' : 'No'}</div>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Procedure Information</h3>
              <div className="bg-gray-50 p-3 rounded space-y-1 text-sm">
                <div><strong>CPT:</strong> {selectedTestCase.procedure.cptCode}</div>
                <div><strong>Description:</strong> {selectedTestCase.procedure.description}</div>
                <div><strong>Approach:</strong> {selectedTestCase.procedure.approach}</div>
                <div><strong>Wound Class:</strong> {selectedTestCase.procedure.woundClass}</div>
              </div>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-1">Expected Workflow:</h4>
            <p className="text-blue-800 text-sm">{selectedTestCase.expectedFlow}</p>
          </div>
        </div>
      )}

      {/* Workflow Component */}
      {selectedTestCase && (
        <ComprehensiveSurgicalPriorAuth
          patientData={selectedTestCase.patient}
          procedureData={selectedTestCase.procedure}
          onDecisionComplete={handleDecisionComplete}
          className="bg-white rounded-lg border border-gray-200 p-6"
        />
      )}

      {/* Results */}
      {lastDecision && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-green-600" />
            Workflow Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Decision Summary</h3>
              <div className="space-y-2 text-sm">
                <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                  lastDecision.decision === 'approved' ? 'bg-green-100 text-green-800' :
                  lastDecision.decision === 'requires_review' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {lastDecision.decision.toUpperCase()}
                </div>
                <div><strong>Recommended Level:</strong> {lastDecision.recommendedLevel.toUpperCase()}</div>
                <div><strong>IPO Status:</strong> {lastDecision.ipoCheck.isIPO ? 'Yes' : 'No'}</div>
                <div><strong>Prior Auth Required:</strong> {lastDecision.priorAuthRequired ? 'Yes' : 'No'}</div>
                <div><strong>PA Review Required:</strong> {lastDecision.paReviewRequired ? 'Yes' : 'No'}</div>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Next Steps</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                {lastDecision.nextSteps.map((step, index) => (
                  <li key={index} className="text-gray-700">{step}</li>
                ))}
              </ul>
            </div>
          </div>
          
          {lastDecision.priorAuthRequired && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-900 mb-1">Prior Auth Reasons:</h4>
              <ul className="list-disc list-inside text-sm text-yellow-800">
                {lastDecision.priorAuthReason.map((reason, index) => (
                  <li key={index}>{reason}</li>
                ))}
              </ul>
            </div>
          )}
          
          {lastDecision.paReviewRequired && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-900 mb-1">PA Review Reasons:</h4>
              <ul className="list-disc list-inside text-sm text-red-800">
                {lastDecision.paReviewReason.map((reason, index) => (
                  <li key={index}>{reason}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
