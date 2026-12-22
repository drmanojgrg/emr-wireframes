'use client';

import { useState } from 'react';
import { Book, AlertTriangle, CheckCircle, XCircle, Users, FileText, DollarSign } from 'lucide-react';

export function InpatientObservationGuide() {
  const [activeTab, setActiveTab] = useState<'overview' | 'scenarios' | 'p2p' | 'code44'>('overview');

  const kentPATeam = [
    { name: 'Yayra Musabek, MD', role: 'PA-Director' },
    { name: 'Manoj Gurung, MD', role: 'PA' }
  ];

  const comparisonData = [
    {
      category: 'Payment to Hospital',
      observation: 'Lower, typically ~30–50% of the inpatient rate',
      inpatient: 'DRG-based, higher bundled payment'
    },
    {
      category: 'SNF Eligibility',
      observation: 'Not eligible (Medicare FFS)',
      inpatient: 'Eligible after ≥3-day inpatient stay (Medicare FFS)'
    },
    {
      category: 'Patient Costs',
      observation: 'Higher out-of-pocket: copays, non-covered items',
      inpatient: 'Lower, bundled into inpatient coverage'
    },
    {
      category: 'Audit Risk',
      observation: 'Lower',
      inpatient: 'Higher, must have documentation of expected LOS > 2 MN'
    }
  ];

  const cholecystectomyScenarios = [
    {
      scenario: 'Elective lap cholecystectomy – no risk factors',
      status: 'Outpatient',
      justification: 'Typically goes home same day; low acuity and short expected LOS',
      color: 'bg-green-50 border-green-200'
    },
    {
      scenario: 'Elective lap cholecystectomy – with some risk factors (e.g., CKD IV)',
      status: 'Observation',
      justification: 'Expected stay <2 MN',
      color: 'bg-yellow-50 border-yellow-200'
    },
    {
      scenario: 'Acute cholecystitis (low-risk patient)',
      status: 'Observation',
      justification: 'OBS is appropriate if low risk and expected LOS is < 2 MN',
      color: 'bg-yellow-50 border-yellow-200'
    },
    {
      scenario: 'Elective lap cholecystectomy with significant risk factors (e.g., A-fib, Coumadin, high CHADSVASC)',
      status: 'Inpatient',
      justification: 'Expected LOS > 2MN (requires bridging with heparin, etc.)',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      scenario: 'Lap cholecystectomy with conversion to open or bile duct injury',
      status: 'Inpatient',
      justification: 'Surgical complexity and post-op management justify inpatient regardless of expected LOS',
      color: 'bg-blue-50 border-blue-200'
    }
  ];

  const p2pExamples = [
    'HR 150 on ambulation requiring 1L IV fluid bolus',
    'Oxygen desaturation to 88% on ambulation (documented in PT note)',
    'Patient can\'t walk to the bathroom without severe pain (RN note)',
    'Shortness of breath at rest (conversational dyspnea, decreased PO intake)',
    'Oxygen saturation 98% on RA but with 3+ bilateral leg edema and ongoing treatment of Lasix IV BID',
    'Significant functional decline due to acute illness – e.g., previously independent, now max assist',
    'Complex care needs – expedited workup + multiple disciplines involved'
  ];

  const payerTypes = [
    {
      type: 'Medicare Advantage',
      trigger: 'Claims 2‑Midnight expectation not documented',
      rebuttal: 'Cite CMS‑4201‑F: MA must follow 2‑MN rule; point to H&P language showing > 2 MN expectation',
      color: 'bg-blue-50'
    },
    {
      type: 'Commercial PPO/HMO',
      trigger: 'InterQual/MCG severity score not met',
      rebuttal: 'Highlight comorbidities, hemodynamic changes, and post‑acute plan (SNF/VNS) that elevate intensity',
      color: 'bg-purple-50'
    }
  ];

  const code44Outcomes = [
    {
      outcome: 'Code 44',
      description: 'Both the provider and UR/Physician Advisor review concur that the inpatient criteria were not initially met.',
      planType: 'Medicare only',
      role: '2 physicians need to agree per CMS regulations (attending and UR physician)',
      color: 'bg-red-50 border-red-200'
    },
    {
      outcome: 'Rapid Recovery (Short Stay IP)',
      description: 'Patient recovers quickly after appropriate IP admission and gets discharged the next day (1MN stay)',
      planType: 'Medicare, Medicare Advantage',
      role: 'Ensure documentation of unexpected rapid recovery in discharge summary and documentation of expected LOS > 2 MN in H&P',
      color: 'bg-green-50 border-green-200'
    },
    {
      outcome: 'Provider Liability',
      description: 'Occurs retroactively when the UR-PA team determines that the patient should have been in observation class, but the Code 44 process was not completed before discharge.',
      planType: 'Medicare only',
      role: 'The UR-PA team will send a letter to the Center for Medicare Services and the discharging provider',
      color: 'bg-orange-50 border-orange-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center mb-4">
            <Book className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                The Inpatient vs. Observation Guide
              </h1>
              <p className="text-gray-600">Manoj Gurung, MD & Yayra Musabek, MD Physician Advisors (PA) Team</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 mb-4">
            <Users className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-600">Written by:</span>
            {kentPATeam.map((pa, index) => (
              <span key={index} className="text-sm font-medium text-blue-600">
                {pa.name} ({pa.role}){index < kentPATeam.length - 1 ? ',' : ''}
              </span>
            ))}
          </div>

          <div className="flex space-x-1">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'scenarios', label: 'Clinical Scenarios' },
              { key: 'p2p', label: 'P2P Navigation' },
              { key: 'code44', label: 'Code 44 & Outcomes' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'overview' | 'scenarios' | 'p2p' | 'code44')}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                  activeTab === tab.key
                    ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
                <h2 className="text-xl font-bold text-red-900">Current Situation</h2>
              </div>
              <p className="text-red-800">
                Highlighted by the recent high-profile dispute between UnitedHealthcare and Brown University Health, 
                hospitals are facing mounting pressure from insurers to justify their reimbursement class and inpatient stays. 
                A recent surge in inpatient downgrades and denials reflects the increasing pressure of insurance carriers 
                on clinical decision-making and hospital reimbursement.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-blue-900 mb-4">The 2-Midnight Rule</h2>
              <div className="space-y-3">
                <p className="text-blue-800">
                  <strong>The Goal:</strong> Create a fair system of payment based on acuity and needs.
                </p>
                <p className="text-blue-800">
                  <strong>The Rule:</strong> If care requires more than two midnights, it qualifies as inpatient. 
                  If it doesn&apos;t, it falls under observation.
                </p>
                <p className="text-blue-800">
                  <strong>Medicare&apos;s Standard:</strong> Inpatient class is accepted if a doctor in good faith reports 
                  that the patient will likely require more than 2 midnight hospital stays to complete the standards of care.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Observation vs Inpatient Comparison</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Observation Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Inpatient Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {comparisonData.map((row, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {row.category}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {row.observation}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {row.inpatient}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scenarios' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Clinical Scenarios: Cholecystectomy Examples
              </h2>
              <div className="space-y-4">
                {cholecystectomyScenarios.map((scenario, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${scenario.color}`}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{scenario.scenario}</h3>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        scenario.status === 'Inpatient' ? 'bg-blue-100 text-blue-800' :
                        scenario.status === 'Observation' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {scenario.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{scenario.justification}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-purple-900 mb-4">
                Commercial Insurers - Higher Scrutiny
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-800">
                    <strong>Payment:</strong> Usually reimburse 1.5 – 2.5 × Medicare DRG rates
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-800">
                    <strong>Tools:</strong> Layer CMS 2‑Midnight with InterQual® or MCG® criteria
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <XCircle className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-800">
                    <strong>Common Denials:</strong> InterQual score short on day 1-2, or stays &lt; 72 hrs
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'p2p' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                How to Navigate P2P Reviews
              </h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">Start with the Core Question:</h3>
                <p className="text-blue-800">
                  Is there documentation showing the patient continues to require hospital-level care 
                  to complete the standard of treatment?
                </p>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Key Examples That Often Lead to Approval:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {p2pExamples.map((example, index) => (
                  <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-green-800 text-sm">{example}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
                <h3 className="font-semibold text-yellow-900 mb-2">Close Strong:</h3>
                <p className="text-yellow-800 italic">
                  &quot;Given the expected clinical course and required resources, observation care is/was not adequate.&quot;
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Payer-Specific Strategies
              </h2>
              <div className="space-y-4">
                {payerTypes.map((payer, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${payer.color}`}>
                    <h3 className="font-semibold text-gray-900 mb-2">{payer.type}</h3>
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Typical Denial Trigger:</span>
                        <p className="text-sm text-gray-600">{payer.trigger}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-700">Best Rebuttal:</span>
                        <p className="text-sm text-gray-600">{payer.rebuttal}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
                <h3 className="font-semibold text-green-900 mb-2">If P2P Still Fails:</h3>
                <p className="text-green-800">
                  We will escalate quickly to the next level written appeal with a full clinical packet + 
                  specific InterQual criteria that are met. Historical data shows &gt;30% of commercial denials 
                  overturn at appeal when documentation is appropriate.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'code44' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Code 44, Rapid Recovery, and Provider Liability
              </h2>
              <p className="text-gray-600 mb-6">
                When a Medicare patient gets admitted as inpatient but gets discharged the next day, 
                these are the possible outcomes:
              </p>

              <div className="space-y-4">
                {code44Outcomes.map((outcome, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${outcome.color}`}>
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{outcome.outcome}</h3>
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {outcome.planType}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{outcome.description}</p>
                    <div className="bg-white bg-opacity-50 rounded p-3">
                      <span className="text-sm font-medium text-gray-700">Physician Role:</span>
                      <p className="text-sm text-gray-600 mt-1">{outcome.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-900 mb-4">
                Key Documentation Requirements
              </h3>
              <ul className="space-y-2 text-red-800">
                <li className="flex items-start space-x-2">
                  <span className="text-red-600">•</span>
                  <span>Expected LOS &gt; 2 MN must be documented in H&P</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-600">•</span>
                  <span>For rapid recovery: Document unexpected rapid recovery in discharge summary</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-600">•</span>
                  <span>Code 44 requires written notice to patient ASAP</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-600">•</span>
                  <span>Provider liability letters go to CMS and discharging provider</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
