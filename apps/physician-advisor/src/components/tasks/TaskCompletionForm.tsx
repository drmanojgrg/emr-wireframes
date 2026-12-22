'use client';

import { useState } from 'react';
import { Task, PAOutcome } from '@/types';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

interface TaskCompletionFormProps {
  task: Task;
  onComplete: (outcome: PAOutcome, notes: string) => void;
  onCancel: () => void;
}

export function TaskCompletionForm({ task, onComplete, onCancel }: TaskCompletionFormProps) {
  const [outcome, setOutcome] = useState<PAOutcome | ''>('');
  const [notes, setNotes] = useState(task.paNotes || '');
  const [loading, setLoading] = useState(false);

  const getOutcomeOptions = (): { value: PAOutcome; label: string }[] => {
    switch (task.taskType) {
      case 'LEVEL_OF_CARE_REVIEW':
        return [
          { value: 'INPATIENT', label: 'Inpatient' },
          { value: 'OBSERVATION', label: 'Observation' },
          { value: 'DOWNGRADE_TO_OBSERVATION_CODE_44', label: 'Downgrade to Observation and Code 44' },
          { value: 'ADMINISTRATIVE_NECESSARY_DAYS', label: 'Administrative Necessary Days' },
          { value: 'UNABLE_TO_DETERMINE_FOLLOW_EVENING', label: 'Unable to determine - keep current level of care' },
        ];
      case 'CONTINUED_STAY_REVIEW':
        return [
          { value: 'CONTINUED_STAY_APPROPRIATE', label: 'Continued stay appropriate' },
          { value: 'CONTINUED_STAY_NOT_APPROPRIATE', label: 'Continued stay not appropriate' },
          { value: 'ADMINISTRATIVE_NECESSARY_DAYS', label: 'Administrative Necessary Days' },
          { value: 'IP_PSYCH_BOARDING', label: 'IP psych-boarding' },
          { value: 'TWENTY_DAY_CERTIFICATION', label: '20-day certification' },
        ];
      case 'PROVIDER_LIABILITY_REVIEW':
        return [
          { value: 'ACCEPT_PROVIDER_LIABILITY', label: 'Accept provider liability' },
          { value: 'NO_PROVIDER_LIABILITY', label: 'No provider liability' },
        ];
      case 'STATUS_DENIAL_REVIEW':
        return [
          { value: 'ACCEPT_DENIAL', label: 'Accept Denial' },
          { value: 'INITIATE_P2P', label: 'Initiate P2P' },
          { value: 'NEXT_LEVEL_APPEAL', label: 'Next-level appeal' },
        ];
      case 'P2P_QUEUE':
        return [
          { value: 'P2P_DENIAL_OVERTURNED', label: 'Denial overturned' },
          { value: 'P2P_PARTIAL_DENIAL_OVERTURNED', label: 'Partial Denial Overturned' },
          { value: 'P2P_DENIAL_UPHELD_RECOMMEND_APPEAL', label: 'Denial upheld - recommend formal appeal' },
          { value: 'P2P_DENIAL_UPHELD_ACCEPT_OBSERVATION', label: 'Denial upheld - Accept observation' },
          { value: 'P2P_DENIAL_UPHELD_WRITE_OFF', label: 'Denial upheld - Write-off' },
        ];
      default:
        return [];
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!outcome || !notes.trim()) return;

    setLoading(true);
    try {
      await onComplete(outcome, notes);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Complete Task</h2>
        <p className="text-gray-600">{task.title}</p>
        <p className="text-sm text-gray-500 mt-1">Patient FIN: {task.patientFin}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* UR Notes Display */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            UR Notes (View Only)
          </label>
          <div className="bg-gray-50 rounded-md p-3 text-sm text-gray-700">
            {task.urNotes || 'No UR notes available'}
          </div>
        </div>

        {/* PA Outcome Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PA Outcome *
          </label>
          <select
            value={outcome}
            onChange={(e) => setOutcome(e.target.value as PAOutcome)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Select an outcome...</option>
            {getOutcomeOptions().map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* PA Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PA Notes *
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your notes and rationale..."
            required
          />
        </div>

        {/* Internal Review Flag */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="internal-review"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="internal-review" className="ml-2 block text-sm text-gray-700">
            Flag for internal review
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !outcome || !notes.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {loading ? <LoadingSpinner /> : 'Save and Complete'}
          </button>
        </div>
      </form>
    </div>
  );
}
