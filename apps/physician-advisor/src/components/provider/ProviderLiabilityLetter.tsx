'use client';

import { useState } from 'react';
import { FileText, Send, Save, Copy } from 'lucide-react';

interface ProviderLiabilityLetterProps {
  patientInfo: {
    name: string;
    fin: string;
    mrn: string;
    admissionDate: string;
    dischargeDate: string;
    attendingPhysician: string;
  };
  onSave?: (letterContent: string) => void;
  onSend?: (letterContent: string) => void;
}

export function ProviderLiabilityLetter({ patientInfo, onSave, onSend }: ProviderLiabilityLetterProps) {
  const [letterContent, setLetterContent] = useState(generateTemplate(patientInfo));
  const [isSaved, setIsSaved] = useState(false);
  const [isSent, setIsSent] = useState(false);

  function generateTemplate(info: typeof patientInfo) {
    const currentDate = new Date().toLocaleDateString();
    
    return `Date: ${currentDate}

RE: Provider Liability Determination
Patient: ${info.name}
FIN: ${info.fin}
MRN: ${info.mrn}
Admission Date: ${info.admissionDate}
Discharge Date: ${info.dischargeDate}
Attending Physician: ${info.attendingPhysician}

Dear ${info.attendingPhysician},

Following our utilization review and physician advisor assessment, we have determined that provider liability applies to this case.

PROVIDER LIABILITY DETERMINATION:

Based on our review of the medical record and clinical documentation, the following factors contributed to this determination:

□ Delay in discharge planning
□ Inappropriate level of care determination
□ Lack of timely clinical documentation
□ Failure to meet medical necessity criteria
□ Other: _______________

FINANCIAL IMPACT:
- Days affected: _____ days
- Estimated financial impact: $______

NEXT STEPS:
1. This determination will be forwarded to the Revenue Cycle team for processing
2. A copy will be maintained in the quality improvement database
3. Educational opportunities will be identified if applicable

Please contact the Physician Advisor team if you have any questions or would like to discuss this determination.

Sincerely,

[PA Name]
Physician Advisor
Manoj Gurung, MD & Yayra Musabek, MD UR-PA Department
Direct: (XXX) XXX-XXXX
Email: [email]

cc: Quality Improvement
    Revenue Cycle
    Department Chair (if applicable)`;
  }

  const handleSave = () => {
    if (onSave) {
      onSave(letterContent);
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleSend = () => {
    if (onSend) {
      onSend(letterContent);
    }
    setIsSent(true);
    setTimeout(() => setIsSent(false), 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(letterContent);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <FileText className="w-5 h-5 text-blue-500 mr-2" />
          Provider Liability Letter
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={copyToClipboard}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md flex items-center"
          >
            <Copy size={14} className="mr-1" />
            Copy
          </button>
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`px-3 py-1 text-sm rounded-md flex items-center ${
              isSaved 
                ? 'bg-green-100 text-green-800' 
                : 'bg-blue-100 hover:bg-blue-200 text-blue-800'
            }`}
          >
            <Save size={14} className="mr-1" />
            {isSaved ? 'Saved!' : 'Save'}
          </button>
          <button
            onClick={handleSend}
            disabled={isSent}
            className={`px-3 py-1 text-sm rounded-md flex items-center ${
              isSent 
                ? 'bg-green-100 text-green-800' 
                : 'bg-orange-100 hover:bg-orange-200 text-orange-800'
            }`}
          >
            <Send size={14} className="mr-1" />
            {isSent ? 'Sent!' : 'Send'}
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Letter Content
        </label>
        <textarea
          value={letterContent}
          onChange={(e) => setLetterContent(e.target.value)}
          rows={20}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder="Letter content will appear here..."
        />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Kent Provider Communication Port</h4>
        <p className="text-sm text-blue-800">
          This letter will be sent through the Kent Provider Communication Portal. 
          Recipients will receive an email notification with secure access to the letter.
        </p>
        <div className="mt-2 text-xs text-blue-700">
          <strong>API Endpoint:</strong> https://api.kenthospital.com/provider-communication/send
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className="text-sm text-gray-700">Send to attending physician</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className="text-sm text-gray-700">CC Quality Improvement</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className="text-sm text-gray-700">CC Revenue Cycle</span>
          </label>
        </div>
        
        <div className="text-sm text-gray-500">
          Last modified: {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  );
}
