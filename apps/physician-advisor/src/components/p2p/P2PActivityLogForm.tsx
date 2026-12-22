'use client';

import React, { useState } from 'react';
import { P2PActivityOutcome } from '@/types';
import { FirebaseService } from '@/services/firebaseService';
import { format } from 'date-fns';
import { Save, X, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface P2PActivityLogFormProps {
  patientFin: string;
  patientName: string;
  onSave?: (logId: string) => void;
  onCancel?: () => void;
  className?: string;
}

export const P2PActivityLogForm: React.FC<P2PActivityLogFormProps> = ({
  patientFin,
  patientName,
  onSave,
  onCancel,
  className = ''
}) => {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    denialType: 'CONCURRENT' as 'CONCURRENT' | 'RETROSPECTIVE',
    denialCategory: 'STATUS' as 'STATUS' | 'READMISSION' | 'LEVEL_OF_CARE' | 'DOCUMENTATION',
    p2pRequestedDate: new Date(),
    p2pRequestedTime: format(new Date(), 'HH:mm'),
    payerName: '',
    payerRepresentative: '',
    outcome: 'IP_APPROVED' as P2PActivityOutcome,
    outcomeTimestamp: new Date(),
    nextStep: '',
    notes: ''
  });

  const denialCategoryOptions = [
    { value: 'STATUS', label: 'Status' },
    { value: 'READMISSION', label: 'Readmission' },
    { value: 'LEVEL_OF_CARE', label: 'Level of Care' },
    { value: 'DOCUMENTATION', label: 'Documentation' }
  ];

  const outcomeOptions = [
    { value: 'IP_APPROVED', label: 'IP Approved' },
    { value: 'OBS_UPHELD', label: 'OBS Upheld' },
    { value: 'OVERTURNED', label: 'Overturned' },
    { value: 'DENIED_NEXT_LEVEL', label: 'Denied → Next-Level' },
    { value: 'PARTIAL_OVERTURN', label: 'Partial Overturn' },
    { value: 'PHYSICIAN_UNAVAILABLE', label: 'Physician Unavailable' },
    { value: 'NO_CALLBACK', label: 'No Callback' },
    { value: 'RN_ACCEPTS_ALTERNATE', label: 'RN Accepts Alternate' }
  ];

  const nextStepOptions = [
    'Bill as IP',
    'Create Code 44 appeal',
    'Remove denial hold',
    'Generate 2nd-level letter',
    'File CMS Grievance',
    'Schedule follow-up P2P',
    'Accept observation status',
    'Write-off charges',
    'Notify case management',
    'Update payer system'
  ];

  const handleInputChange = (field: string, value: string | Date | P2PActivityOutcome) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setSaving(true);
      
      // Generate P2P case ID with format: YYYYMMDD-### 
      const today = new Date();
      const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
      const randomNum = Math.floor(Math.random() * 900) + 100; // 3-digit random number
      const caseId = `${dateStr}-${randomNum}`;
      
      const p2pLog = {
        caseId,
        patientFin,
        patientName,
        denialType: formData.denialType,
        denialCategory: formData.denialCategory,
        p2pRequestedDate: formData.p2pRequestedDate,
        p2pRequestedTime: formData.p2pRequestedTime,
        payerRepresentative: formData.payerRepresentative,
        payerName: formData.payerName,
        outcome: formData.outcome,
        outcomeTimestamp: formData.outcomeTimestamp,
        nextStep: formData.nextStep,
        notes: formData.notes,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: user.uid
      };

      const createdLog = await FirebaseService.createP2PActivityLog(p2pLog);
      
      if (onSave) {
        onSave(createdLog.id);
      }
    } catch (error) {
      console.error('Error saving P2P activity log:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Plus className="h-5 w-5 text-gray-400 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">New P2P Activity Log</h3>
          </div>
          {onCancel && (
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
        {/* Patient Information */}
        <div className="bg-gray-50 rounded-md p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Patient Information</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700">Patient Name</label>
              <p className="text-sm font-medium text-gray-900">{patientName}</p>
            </div>
            <div>
              <label className="block text-sm text-gray-700">FIN</label>
              <p className="text-sm font-medium text-gray-900">{patientFin}</p>
            </div>
          </div>
        </div>

        {/* Denial Information */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Denial Type
            </label>
            <select
              value={formData.denialType}
              onChange={(e) => handleInputChange('denialType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="CONCURRENT">Concurrent</option>
              <option value="RETROSPECTIVE">Retrospective</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Denial Category
            </label>
            <select
              value={formData.denialCategory}
              onChange={(e) => handleInputChange('denialCategory', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {denialCategoryOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* P2P Request Information */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              P2P Requested Date
            </label>
            <input
              type="date"
              value={format(formData.p2pRequestedDate, 'yyyy-MM-dd')}
              onChange={(e) => handleInputChange('p2pRequestedDate', new Date(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              P2P Requested Time
            </label>
            <input
              type="time"
              value={formData.p2pRequestedTime}
              onChange={(e) => handleInputChange('p2pRequestedTime', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Payer Information */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payer Name
            </label>
            <input
              type="text"
              value={formData.payerName}
              onChange={(e) => handleInputChange('payerName', e.target.value)}
              placeholder="e.g., BCBS, UHC, Medicare"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payer Representative
            </label>
            <input
              type="text"
              value={formData.payerRepresentative}
              onChange={(e) => handleInputChange('payerRepresentative', e.target.value)}
              placeholder="e.g., Dr. Smith, MD Jones"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Outcome Information */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Outcome
            </label>
            <select
              value={formData.outcome}
              onChange={(e) => handleInputChange('outcome', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {outcomeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Outcome Timestamp
            </label>
            <input
              type="datetime-local"
              value={format(formData.outcomeTimestamp, "yyyy-MM-dd'T'HH:mm")}
              onChange={(e) => handleInputChange('outcomeTimestamp', new Date(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Next Step */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Next Step
          </label>
          <select
            value={formData.nextStep}
            onChange={(e) => handleInputChange('nextStep', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select next step...</option>
            {nextStepOptions.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes (Optional)
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Additional notes or comments..."
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={saving || !formData.payerName || !formData.payerRepresentative || !formData.nextStep}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save P2P Log'}
          </button>
        </div>
      </form>
    </div>
  );
};
