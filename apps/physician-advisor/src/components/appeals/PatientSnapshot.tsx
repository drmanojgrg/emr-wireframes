// Patient Snapshot component for centralized patient view
// Place in src/components/appeals/PatientSnapshot.tsx
import React from 'react';
import { PatientData, PADecision } from '@/types/metrics';

interface PatientSnapshotProps {
  patient: PatientData;
  paDecisions: PADecision[];
  paNotes: string[];
  urNotes: string;
  description: string;
  reviewHistory: string[];
}

const PatientSnapshot: React.FC<PatientSnapshotProps> = ({
  patient,
  paDecisions,
  paNotes,
  urNotes,
  description,
  reviewHistory,
}) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Patient Snapshot</h2>
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Patient Information</h3>
        <div>Name: {patient.name}</div>
        <div>DOB: {patient.dob}</div>
        <div>FIN: {patient.fin}</div>
        <div>MRN: {patient.mrn}</div>
        <div>Admit Date: {patient.admitDate}</div>
        <div>Billing Class: {patient.billingClass}</div>
        <div>LOS: {patient.los}</div>
        <div>Insurance: {patient.insurance}</div>
        <div>Attending: {patient.attending}</div>
        <div>Room: {patient.room}</div>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Clinical Criteria</h3>
        <div>INTERQUAL Status: {patient.interqualStatus}</div>
        <div>Diagnosis: {patient.diagnosis}</div>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">PA Decision Snapshot</h3>
        <ul>
          {paDecisions.map((d, idx) => (
            <li key={idx} className="mb-2">
              <span className="font-bold">{d.type} ({d.priority})</span> - {d.date}<br />
              <span>{d.summary}</span><br />
              <span className="italic text-sm">{d.physician}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">PA Notes</h3>
        <ul>
          {paNotes.map((note, idx) => (
            <li key={idx} className="mb-1">{note}</li>
          ))}
        </ul>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">UR Notes</h3>
        <div>{urNotes}</div>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Description</h3>
        <div>{description}</div>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Review History</h3>
        <ul>
          {reviewHistory.map((h, idx) => (
            <li key={idx} className="mb-1">{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PatientSnapshot;
