'use client';

import React, { useState } from 'react';
import { 
  Save, 
  X, 
  User, 
  FileText, 
  MessageSquare, 
  Phone,
  AlertTriangle 
} from 'lucide-react';
import { CreatePAOutcomeData, PAOutcomeService, PAOutcome } from '@/services/paOutcomeService';

interface PAOutcomeFormProps {
  onClose: () => void;
  onSave: (outcome: PAOutcome) => void;
  initialData?: Partial<CreatePAOutcomeData>;
}

export function PAOutcomeForm({ onClose, onSave, initialData }: PAOutcomeFormProps) {
  const [formData, setFormData] = useState<CreatePAOutcomeData>({
    patientFin: initialData?.patientFin || '',
    patientName: initialData?.patientName || '',
    taskType: initialData?.taskType || 'OBS_REVIEW',
    outcome: initialData?.outcome || '',
    freeTextNote: initialData?.freeTextNote || '',
    physicianAdvisor: initialData?.physicianAdvisor || '',
    priority: initialData?.priority || 'MEDIUM',
    status: initialData?.status || 'PENDING',
    payer: initialData?.payer || '',
    los: initialData?.los || undefined,
    admissionDate: initialData?.admissionDate || undefined
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof CreatePAOutcomeData, value: string | number | Date | undefined) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate required fields
      if (!formData.patientFin || !formData.patientName || !formData.outcome || !formData.freeTextNote || !formData.physicianAdvisor) {
        throw new Error('Please fill in all required fields');
      }

      // Create the PA outcome
      const newOutcome = await PAOutcomeService.createPAOutcome(formData);
      
      onSave(newOutcome);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getTaskTypeIcon = (taskType: string) => {
    switch (taskType) {
      case 'P2P':
        return <Phone className="w-4 h-4 text-blue-500" />;
      case 'APPEALS_DENIALS':
        return <FileText className="w-4 h-4 text-red-500" />;
      case 'OBS_REVIEW':
        return <User className="w-4 h-4 text-green-500" />;
      default:
        return <MessageSquare className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full m-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Add PA Outcome & Notes</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center">
              <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient FIN *
              </label>
              <input
                type="text"
                placeholder="KH123456"
                value={formData.patientFin}
                onChange={(e) => handleChange('patientFin', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient Name *
              </label>
              <input
                type="text"
                placeholder="Smith, John"
                value={formData.patientName}
                onChange={(e) => handleChange('patientName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Task Type and Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Type *
              </label>
              <div className="relative">
                <select
                  value={formData.taskType}
                  onChange={(e) => handleChange('taskType', e.target.value as 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                  required
                >
                  <option value="OBS_REVIEW">Observation Review</option>
                  <option value="P2P">P2P</option>
                  <option value="APPEALS_DENIALS">Appeals & Denials</option>
                </select>
                <div className="absolute right-2 top-2.5">
                  {getTaskTypeIcon(formData.taskType)}
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status *
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value as 'PENDING' | 'IN_PROGRESS' | 'COMPLETED')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">Active</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority *
              </label>
              <select
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value as 'HIGH' | 'MEDIUM' | 'LOW')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payer
              </label>
              <input
                type="text"
                placeholder="UHC, Anthem, etc."
                value={formData.payer}
                onChange={(e) => handleChange('payer', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Length of Stay (days)
              </label>
              <input
                type="number"
                placeholder="3"
                value={formData.los || ''}
                onChange={(e) => handleChange('los', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Admission Date
              </label>
              <input
                type="date"
                value={formData.admissionDate ? formData.admissionDate.toISOString().split('T')[0] : ''}
                onChange={(e) => handleChange('admissionDate', e.target.value ? new Date(e.target.value) : undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Physician Advisor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Physician Advisor *
            </label>
            <input
              type="text"
              placeholder="Dr. Smith, MD, PA"
              value={formData.physicianAdvisor}
              onChange={(e) => handleChange('physicianAdvisor', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Outcome */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Outcome *
            </label>
            <input
              type="text"
              placeholder="Upgrade to IP - continued Hospital level of care required - day 3 stay"
              value={formData.outcome}
              onChange={(e) => handleChange('outcome', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Free Text Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              PA Notes (Free Text) *
            </label>
            <textarea
              rows={4}
              placeholder="Patient requires continued inpatient level of care. Complex medical management needed..."
              value={formData.freeTextNote}
              onChange={(e) => handleChange('freeTextNote', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              This note is for PA-UR-RCM team only and will not be added to the medical chart.
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save PA Outcome
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
