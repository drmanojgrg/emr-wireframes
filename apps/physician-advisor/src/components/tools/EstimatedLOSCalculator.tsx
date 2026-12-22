import React, { useState } from 'react';

// Utility to format patient info for Claude prompt
function formatPatientInfo(patient: any) {
  let baseInfo = `Name: ${patient.name}\nDOB: ${patient.dob}\nDiagnosis: ${patient.diagnosis}\nProcedure: ${patient.procedure || 'N/A'}\nPayer: ${patient.payer}\nAge: ${patient.age || 'N/A'}\nComorbidities: ${patient.comorbidities || 'N/A'}`;
  
  // Add clinical notes if provided
  if (patient.clinicalNotes && patient.clinicalNotes.trim()) {
    baseInfo += `\nClinical Notes/Additional Info: ${patient.clinicalNotes}`;
  }
  
  return baseInfo;
}

const EstimatedLOSCalculator: React.FC<{ patient: any }> = ({ patient }) => {
  const [losEstimate, setLosEstimate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEstimate = async () => {
    setLoading(true);
    setError('');
    setLosEstimate('');
    const prompt = `Based on the following patient info, please estimate the expected hospital length of stay (LOS) using best practices and clinical guidelines. Reference articles on LOS calculation if needed.\n\n${formatPatientInfo(patient)}`;
    try {
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: prompt }),
      });
      const data = await res.json();
      setLosEstimate(data.letter || 'No estimate received.');
    } catch (err) {
      setError('Error fetching LOS estimate.');
    }
    setLoading(false);
  };

  return (
    <div className="epic-card p-4 mb-4">
      <h3 className="text-lg font-bold mb-2">Estimated LOS Calculator (Claude AI)</h3>
      <button
        className="epic-button-primary mb-2"
        onClick={handleEstimate}
        disabled={loading}
      >
        {loading ? 'Estimating...' : 'Estimate LOS with Claude'}
      </button>
      {losEstimate && (
        <div className="mt-2 p-2 bg-blue-50 border rounded">
          <strong>Estimated LOS:</strong>
          <div>{losEstimate}</div>
        </div>
      )}
      {error && <div className="text-red-600 mt-2">{error}</div>}
    </div>
  );
};

export default EstimatedLOSCalculator;
