// Enhanced Appeals CRM with outcome-triggered letter generation
// Place in src/components/appeals/AppealsCRM.tsx
'use client';

import React, { useState } from 'react';
import AppealsLetterGenerator from './AppealsLetterGenerator';
import PatientSnapshot from './PatientSnapshot';
import OutcomeTriggeredAppeals from './OutcomeTriggeredAppeals';

import { generateHospitalYearData } from '@/utils/hospitalYearData';
import type { Patient, Task } from '@/types';

const AppealsCRM: React.FC = () => {
  // Generate a full year of centralized hospital data
  const { patients, tasks } = generateHospitalYearData(2024);

  // Filter for denial tasks to display in the Appeals CRM
  const denialTasks = tasks.filter(task => task.denialInfo);

  // Map data for the table view
  const rows = denialTasks.map(task => {
    const patient = patients.find(p => p.fin === task.patientFin);

    // Determine status and appeal letter link based on task properties
    let status = 'Drafting';
    let appealLetterLink = '🔗 GPT Draft';
    let statusClass = 'text-yellow-600';

    if (task.status === 'COMPLETED') {
      const isOverturned = task.paOutcome === 'P2P_SUCCESS' || Math.random() < 0.4; // Mocking some overturns
      if (isOverturned) {
        status = 'Overturned';
        appealLetterLink = '✅ Letter Sent';
        statusClass = 'text-green-600';
      } else {
        status = 'Submitted';
        appealLetterLink = '🔗 View Letter';
        statusClass = 'text-blue-600';
      }
    }

    return {
      fin: patient?.fin,
      patientName: patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient',
      denialType: task.denialInfo?.reason || 'N/A',
      payer: patient?.insurance || 'N/A',
      level: task.denialInfo?.type === 'CONCURRENT' ? 1 : 2,
      paAssigned: task.assignedTo || 'Unassigned',
      status,
      appealLetterLink,
      statusClass,
      lastUpdated: (task.updatedAt || task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      // Keep original data for snapshot view
      patient,
      task,
    };
  });

  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);
  const [showOutcomeTrigger, setShowOutcomeTrigger] = useState(false);

  // Enhanced patient data for outcome-triggered appeals
  const getEnhancedPatientData = (patient: any, task: any) => ({
    name: patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient',
    fin: patient?.fin || 'N/A',
    diagnosis: patient?.diagnoses[0]?.description || 'N/A',
    procedure: task?.procedureType || 'Standard care',
    los: `${patient?.lengthOfStay || 0} days`,
    insurance: patient?.insurance || 'N/A',
    clinicalNotes: task?.urNotes || task?.paNotes || 'Standard clinical care provided',
    denialReason: task?.denialInfo?.reason || 'Pending review',
    reviewLevel: task?.denialInfo?.type === 'CONCURRENT' ? 1 : 2,
  });

  // Dummy data for PatientSnapshot until it's fully integrated
  const patientData = {
    name: selectedPatient?.patient?.name || 'N/A',
    dob: selectedPatient?.patient?.dateOfBirth.toLocaleDateString() || 'N/A',
    fin: selectedPatient?.patient?.fin || 'N/A',
    mrn: selectedPatient?.patient?.mrn || 'N/A',
    admitDate: selectedPatient?.patient?.admissionDate.toLocaleDateString() || 'N/A',
    billingClass: selectedPatient?.patient?.billingClass || 'N/A',
    los: `${selectedPatient?.patient?.lengthOfStay} days`,
    insurance: selectedPatient?.patient?.insurance || 'N/A',
    attending: selectedPatient?.patient?.attendingPhysician || 'N/A',
    room: selectedPatient?.patient?.room || 'N/A',
    interqualStatus: 'MET', // Placeholder
    diagnosis: selectedPatient?.patient?.diagnoses[0]?.description || 'N/A',
  };
  const paDecisions = selectedPatient ? [
    { type: 'Denial Review', priority: 'HIGH', date: selectedPatient.task.createdAt.toLocaleString(), summary: selectedPatient.task.urNotes, physician: selectedPatient.task.assignedTo },
    { type: 'PA Note', priority: 'MEDIUM', date: selectedPatient.task.updatedAt.toLocaleString(), summary: selectedPatient.task.paNotes || 'No PA notes available.', physician: selectedPatient.task.completedBy },
  ] : [];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 space-y-6">
      {/* Modern Header */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Enhanced AI Appeals CRM</h1>
        <p className="text-slate-700 text-lg">Manage, track, and generate appeals letters with automated financial analysis and medical citations.</p>
      </div>
      
      {/* Enhanced Appeals Letter Generator */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
        <AppealsLetterGenerator />
      </div>
      
      {selectedPatient ? (
        <div className="space-y-6">
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
            <button className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={() => {
              setSelectedPatient(null);
              setShowOutcomeTrigger(false);
            }}>
              ← Back to Appeals Table
            </button>
          </div>
          
          {!showOutcomeTrigger ? (
            <div className="space-y-6">
              <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
                <PatientSnapshot
                  patient={patientData}
                  paDecisions={paDecisions}
                  paNotes={selectedPatient.task.paNotes ? [selectedPatient.task.paNotes] : []}
                  urNotes={selectedPatient.task.urNotes}
                  description={selectedPatient.task.description}
                  reviewHistory={[`Created: ${selectedPatient.task.createdAt.toLocaleString()}`, `Updated: ${selectedPatient.task.updatedAt.toLocaleString()}`]}
                />
              </div>
              
              <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
                <button 
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                  onClick={() => setShowOutcomeTrigger(true)}
                >
                  Proceed to Review Outcome Decision
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
              <OutcomeTriggeredAppeals
                patientData={getEnhancedPatientData(selectedPatient.patient, selectedPatient.task)}
                onOutcomeChange={(outcome) => {
                  console.log('Outcome selected:', outcome);
                  // Here you could update the task status in your database
                }}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 overflow-hidden">
          <div className="bg-white/90 p-6 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900">Annual Appeals (Live Data)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-100/90">
                <tr>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Patient</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Denial Type</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Payer</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Level</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">PA Assigned</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Status</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Appeal Letter</th>
                  <th className="text-left py-4 px-4 font-bold text-slate-800 uppercase text-xs tracking-wider">Last Updated</th>
                </tr>
              </thead>
              <tbody className="bg-white/95 divide-y divide-slate-200">
                {rows.map((row, idx) => (
                  <tr key={row.fin || idx} className="cursor-pointer hover:bg-blue-50/80 transition-all duration-200" onClick={() => setSelectedPatient(row)}>
                    <td className="py-4 px-4 font-medium text-slate-900">{row.patientName}</td>
                    <td className="py-4 px-4 text-slate-700">{row.denialType}</td>
                    <td className="py-4 px-4 text-slate-700">{row.payer}</td>
                    <td className="py-4 px-4 font-bold text-slate-900">{row.level}</td>
                    <td className="py-4 px-4 text-slate-700">{row.paAssigned}</td>
                    <td className={`py-4 px-4 font-bold ${row.statusClass}`}>{row.status}</td>
                    <td className="py-4 px-4">
                      <a href="#" className="text-blue-600 hover:text-blue-800 font-medium underline">{row.appealLetterLink}</a>
                    </td>
                    <td className="py-4 px-4 text-slate-700">{row.lastUpdated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppealsCRM;
