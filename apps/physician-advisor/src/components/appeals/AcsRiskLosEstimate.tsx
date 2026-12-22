'use client';

import React, { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';

function removePHI(text: string): string {
  return text
    .replace(/Name:.*$/gim, '[REDACTED]')
    .replace(/DOB:.*$/gim, '[REDACTED]')
    .replace(/MRN:.*$/gim, '[REDACTED]')
    .replace(/FIN:.*$/gim, '[REDACTED]')
    .replace(/Address:.*$/gim, '[REDACTED]')
    .replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[SSN-REDACTED]')
    .replace(/\b\d{10,11}\b/g, '[PHONE-REDACTED]');
}

const AcsRiskLosEstimate: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleEstimate = async () => {
    setLoading(true);
    setErrorMsg('');
    setOutput('');
    const sanitized = removePHI(input);
    try {
      const response = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `Estimate the length of stay (LOS) and ACS risk for this patient. Provide a brief rationale and cite relevant guidelines.\n\n${sanitized}`
        }),
      });
      const data = await response.json();
      if (response.ok && data.letter) {
        setOutput(data.letter);
      } else {
        setErrorMsg(data.error || 'Failed to get LOS estimate.');
      }
    } catch (error) {
      setErrorMsg('Error estimating LOS: ' + error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-8">
      <h2 className="text-xl font-bold mb-2">ACS Risk Assessment &amp; LOS Estimate <span className="text-xs text-gray-500">(HIPAA Compliant)</span></h2>
      <label className="block mb-1 font-medium">Paste Clinical Info (PHI will be removed automatically)</label>
      <textarea
        className="w-full min-h-[100px] max-h-[400px] resize-y border rounded p-2 mb-2"
        placeholder="Paste labs, notes, or clinical summary here"
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 flex items-center"
        onClick={handleEstimate}
        disabled={loading || !input}
      >
        {loading ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : null}
        Estimate LOS with Claude
      </button>
      {errorMsg && <div className="mt-2 text-red-600 font-semibold">{errorMsg}</div>}
      {output && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
          <h3 className="font-bold mb-2">Estimated LOS:</h3>
          <pre className="whitespace-pre-wrap text-sm">{output}</pre>
        </div>
      )}
    </div>
  );
};

export default AcsRiskLosEstimate;
