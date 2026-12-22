'use client';

import React, { useState } from 'react';
import { AlertTriangle, FileText, TrendingUp, DollarSign } from 'lucide-react';
import AppealsLetterGenerator from './AppealsLetterGenerator';

interface OutcomeTriggeredAppealsProps {
  patientData: {
    name: string;
    fin: string;
    diagnosis: string;
    procedure?: string;
    los: string;
    insurance: string;
    clinicalNotes?: string;
    denialReason?: string;
    reviewLevel: number;
  };
  onOutcomeChange: (outcome: string) => void;
}

const OutcomeTriggeredAppeals: React.FC<OutcomeTriggeredAppealsProps> = ({ 
  patientData, 
  onOutcomeChange 
}) => {
  const [selectedOutcome, setSelectedOutcome] = useState<string>('');
  const [showAppealProcess, setShowAppealProcess] = useState(false);
  const [appealData, setAppealData] = useState<any>(null);

  const outcomes = [
    { 
      value: 'approved', 
      label: 'Approved - Inpatient Status', 
      color: 'green',
      goal: 'Case successfully approved for inpatient level of care',
      description: 'Medical necessity established. Inpatient status authorized. Close case and document approval rationale.'
    },
    { 
      value: 'partial_approval', 
      label: 'Partial Approval - Observation', 
      color: 'yellow',
      goal: 'Approve for observation level with conditions',
      description: 'Some medical necessity shown but not inpatient level. Authorize observation status with specific criteria.'
    },
    { 
      value: 'denied', 
      label: 'Denied - No Medical Necessity', 
      color: 'red',
      goal: 'Deny authorization due to lack of medical necessity',
      description: 'Insufficient evidence for any level of care. Document denial rationale and notify provider of appeal rights.'
    },
    { 
      value: 'next_level_appeal', 
      label: 'Next Level Appeal Required', 
      color: 'purple',
      goal: 'Escalate to next level with AI-generated appeal letter',
      description: 'Generate comprehensive appeal with citations, financial analysis, and medical justification. Maximize overturn potential.'
    },
    { 
      value: 'peer_to_peer', 
      label: 'Peer-to-Peer Review', 
      color: 'blue',
      goal: 'Schedule physician-to-physician consultation',
      description: 'Complex case requiring direct physician discussion. Schedule P2P to clarify medical necessity and clinical details.'
    },
  ];

  const handleOutcomeSelect = (outcome: string) => {
    setSelectedOutcome(outcome);
    onOutcomeChange(outcome);
    
    if (outcome === 'next_level_appeal') {
      setShowAppealProcess(true);
    } else {
      setShowAppealProcess(false);
    }
  };

  const handleAppealLetterGenerated = (letter: string, analysis: any) => {
    setAppealData({ letter, analysis });
  };

  const getOutcomeColor = (value: string) => {
    const outcome = outcomes.find(o => o.value === value);
    switch (outcome?.color) {
      case 'green': return 'bg-green-100 text-green-800 border-green-200';
      case 'yellow': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'red': return 'bg-red-100 text-red-800 border-red-200';
      case 'purple': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'blue': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Outcome Selection */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-blue-600" />
          Review Outcome Decision
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {outcomes.map((outcome) => (
            <div key={outcome.value} className="relative group">
              <button
                onClick={() => handleOutcomeSelect(outcome.value)}
                className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                  selectedOutcome === outcome.value
                    ? getOutcomeColor(outcome.value)
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
                title={outcome.goal}
              >
                <div className="font-medium">{outcome.label}</div>
                {outcome.value === 'next_level_appeal' && (
                  <div className="text-sm text-gray-600 mt-1">
                    Automatically generates appeal letter with financial analysis
                  </div>
                )}
              </button>
              
              {/* Hover Tooltip */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg">
                <div className="font-semibold text-blue-300 mb-1">Goal:</div>
                <div className="mb-2">{outcome.goal}</div>
                <div className="font-semibold text-green-300 mb-1">Next Steps:</div>
                <div className="text-gray-300">{outcome.description}</div>
                
                {/* Arrow pointing up */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
              </div>
            </div>
          ))}
        </div>

        {selectedOutcome && (
          <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
            <div className="flex items-center">
              <AlertTriangle className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-blue-800 font-medium">
                Selected Outcome: {outcomes.find(o => o.value === selectedOutcome)?.label}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Appeal Process Trigger */}
      {showAppealProcess && (
        <div className="bg-purple-50 rounded-lg border border-purple-200 p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center text-purple-800">
            <TrendingUp className="w-5 h-5 mr-2" />
            Next Level Appeal Process Initiated
          </h3>
          <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-sm text-gray-600">Current Review Level</div>
              <div className="text-lg font-bold text-purple-600">Level {patientData.reviewLevel}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-sm text-gray-600">Next Review Level</div>
              <div className="text-lg font-bold text-purple-600">Level {patientData.reviewLevel + 1}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-sm text-gray-600">Patient</div>
              <div className="text-lg font-bold text-gray-800">{patientData.name}</div>
            </div>
          </div>
          {/* Enhanced Appeals Letter Generator */}
          <AppealsLetterGenerator
            autoTrigger={true}
            patientData={patientData}
            onLetterGenerated={handleAppealLetterGenerated}
          />
          {/* Complete & Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              className="bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-purple-800"
              onClick={() => {
                // Always show the modal and trigger letter generation
                setShowAppealProcess(true);
              }}
            >
              Complete &amp; Save Next Level Appeal
            </button>
          </div>
          {/* Appeal Summary */}
          {appealData && (
            <div className="mt-6 bg-white rounded-lg border p-4">
              <h4 className="font-semibold mb-3 flex items-center">
                <DollarSign className="w-4 h-4 mr-2 text-green-600" />
                Appeal Summary
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Financial Impact</div>
                  <div className="text-lg font-bold text-green-600">
                    ${appealData.analysis?.financialImpact?.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-gray-600">Reduction from Baseline</div>
                  <div className="text-lg font-bold text-red-600">
                    ${appealData.analysis?.reductionFromBaseline?.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-gray-600">Citations Included</div>
                  <div className="text-lg font-bold text-blue-600">
                    {appealData.analysis?.citations?.length || 0} Articles
                  </div>
                </div>
                <div>
                  <div className="text-gray-600">Appeal Status</div>
                  <div className="text-lg font-bold text-purple-600">Ready to Submit</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Other Outcome Actions */}
      {selectedOutcome && selectedOutcome !== 'next_level_appeal' && (
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-3">Next Steps</h3>
          <div className="text-sm text-gray-700">
            {selectedOutcome === 'approved' && (
              <div>
                <p>✅ Case approved for inpatient status.</p>
                <p>• Update billing system</p>
                <p>• Notify utilization review team</p>
                <p>• Document approval in patient record</p>
              </div>
            )}
            {selectedOutcome === 'partial_approval' && (
              <div>
                <p>⚠️ Partial approval - observation status maintained.</p>
                <p>• Review discharge planning</p>
                <p>• Consider appeal if clinical criteria support inpatient</p>
                <p>• Monitor for complications requiring escalation</p>
              </div>
            )}
            {selectedOutcome === 'denied' && (
              <div>
                <p>❌ Case denied - no medical necessity demonstrated.</p>
                <p>• Review clinical documentation</p>
                <p>• Consider peer-to-peer review</p>
                <p>• Prepare for potential appeal</p>
              </div>
            )}
            {selectedOutcome === 'peer_to_peer' && (
              <div>
                <p>📞 Peer-to-peer review requested.</p>
                <p>• Schedule physician-to-physician discussion</p>
                <p>• Prepare clinical summary</p>
                <p>• Document outcome of discussion</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default OutcomeTriggeredAppeals;
