'use client';

import React, { useState } from 'react';
import { Save, FileText, User, Clock } from 'lucide-react';
import { useMemoryTracking } from '@/hooks/useMemoryTracking';

interface Patient {
  id: string;
  name: string;
  mrn: string;
  diagnosis: string;
  insurance: string;
  status: 'active' | 'discharged';
}

export default function PatientEditExample() {
  const [patient, setPatient] = useState<Patient>({
    id: 'PAT_001',
    name: 'John Doe',
    mrn: 'MRN123456',
    diagnosis: 'Acute MI',
    insurance: 'Medicare',
    status: 'active'
  });

  const [originalPatient, setOriginalPatient] = useState<Patient>({ ...patient });
  const [saving, setSaving] = useState(false);

  // Initialize memory tracking
  const { trackPatientEdit } = useMemoryTracking({
    userId: 'dr.jones',
    userRole: 'PA'
  });

  const handleSave = async () => {
    setSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Track the edit in memory
      await trackPatientEdit({
        action: 'update',
        patientId: patient.id,
        previousState: originalPatient,
        newState: patient,
        reason: 'Updated patient information during workflow review',
        clinical_notes: `Patient ${patient.name} (MRN: ${patient.mrn}) updated. Diagnosis: ${patient.diagnosis}, Insurance: ${patient.insurance}, Status: ${patient.status}`
      });

      // Update the original state for future comparisons
      setOriginalPatient({ ...patient });
      
      alert('Patient updated and tracked in memory!');
    } catch (error) {
      console.error('Error saving patient:', error);
      alert('Error saving patient');
    } finally {
      setSaving(false);
    }
  };

  const handleFieldChange = (field: keyof Patient, value: string) => {
    setPatient(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const hasChanges = JSON.stringify(patient) !== JSON.stringify(originalPatient);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow border">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <User className="w-5 h-5 mr-2" />
          Patient Information Editor (with Memory Tracking)
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          This example shows how every edit is automatically tracked for audit and compliance
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Patient Name
          </label>
          <input
            type="text"
            value={patient.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            MRN
          </label>
          <input
            type="text"
            value={patient.mrn}
            onChange={(e) => handleFieldChange('mrn', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Diagnosis
          </label>
          <input
            type="text"
            value={patient.diagnosis}
            onChange={(e) => handleFieldChange('diagnosis', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Insurance
          </label>
          <select
            value={patient.insurance}
            onChange={(e) => handleFieldChange('insurance', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Medicare">Medicare</option>
            <option value="Medicaid">Medicaid</option>
            <option value="Commercial">Commercial</option>
            <option value="Self-Pay">Self-Pay</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            value={patient.status}
            onChange={(e) => handleFieldChange('status', e.target.value as 'active' | 'discharged')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="active">Active</option>
            <option value="discharged">Discharged</option>
          </select>
        </div>
      </div>

      {hasChanges && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center text-yellow-800">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Unsaved changes detected</span>
          </div>
          <p className="text-yellow-700 text-xs mt-1">
            Changes will be automatically tracked when saved
          </p>
        </div>
      )}

      <div className="mt-6 flex justify-between items-center">
        <div className="flex items-center text-sm text-gray-500">
          <FileText className="w-4 h-4 mr-1" />
          All edits tracked for HIPAA compliance
        </div>
        
        <button
          onClick={handleSave}
          disabled={!hasChanges || saving}
          className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
            hasChanges && !saving
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Memory Tracking Info */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-sm font-semibold text-blue-900 mb-2">Memory Tracking Features:</h3>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• Automatically tracks all field changes with before/after values</li>
          <li>• Records user, timestamp, and session information</li>
          <li>• Detects and flags potential PHI in clinical notes</li>
          <li>• Creates audit trail for compliance reporting</li>
          <li>• Stores change reason and clinical context</li>
        </ul>
      </div>
    </div>
  );
}
