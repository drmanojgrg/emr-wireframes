'use client';

import React from 'react';
import { 
  Clock, 
  AlertTriangle, 
  User, 
  Calendar,
  FileText,
  TrendingUp,
  Phone
} from 'lucide-react';
import { PAOutcomeEntry } from '@/types';
import { 
  generateMockPAOutcomes, 
  getTaskTypeDescription, 
  shouldShowPAOutcomes 
} from '@/services/paOutcomeService';

interface PADecisionSnapshotProps {
  patientFin: string;
  taskId: string;
  taskType: string;
  className?: string;
}

export function PADecisionSnapshot({ patientFin, taskId, taskType, className = '' }: PADecisionSnapshotProps) {
  // Use the service to generate realistic PA outcomes based on task type
  const paOutcomes = generateMockPAOutcomes(taskId, patientFin, taskType, true); // true = has complications
  const taskDescription = getTaskTypeDescription(taskType);
  const requiresOutcomes = shouldShowPAOutcomes(taskType);

  const getOutcomeIcon = (outcomeType: PAOutcomeEntry['outcomeType']) => {
    switch (outcomeType) {
      case 'OBS_REVIEW':
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case 'DENIAL_REVIEW':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'P2P_LOG':
        return <Phone className="w-4 h-4 text-purple-600" />;
      case 'APPEAL':
        return <FileText className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getOutcomeColor = (outcomeType: PAOutcomeEntry['outcomeType']) => {
    switch (outcomeType) {
      case 'OBS_REVIEW':
        return 'bg-blue-50 border-blue-200';
      case 'DENIAL_REVIEW':
        return 'bg-yellow-50 border-yellow-200';
      case 'P2P_LOG':
        return 'bg-purple-50 border-purple-200';
      case 'APPEAL':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getPriorityColor = (priority: PAOutcomeEntry['priority']) => {
    switch (priority) {
      case 'URGENT':
        return 'text-red-600 bg-red-100';
      case 'HIGH':
        return 'text-orange-600 bg-orange-100';
      case 'MEDIUM':
        return 'text-yellow-600 bg-yellow-100';
      case 'LOW':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const getOutcomeTypeLabel = (outcomeType: PAOutcomeEntry['outcomeType']) => {
    switch (outcomeType) {
      case 'OBS_REVIEW':
        return 'Obs Review';
      case 'DENIAL_REVIEW':
        return 'Denial Review';
      case 'P2P_LOG':
        return 'P2P Log';
      case 'APPEAL':
        return 'Appeal';
      default:
        return 'Review';
    }
  };

  // Sort by earliest first (oldest timestamps first)
  const sortedOutcomes = [...paOutcomes].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            PA Decision Snapshot
          </h3>
          <span className="text-sm text-gray-500">
            {sortedOutcomes.length} entries (earliest first)
          </span>
        </div>

        <div className="space-y-4">
          {sortedOutcomes.map((outcome) => (
            <div
              key={outcome.id}
              className={`p-4 rounded-lg border-l-4 ${getOutcomeColor(outcome.outcomeType)}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getOutcomeIcon(outcome.outcomeType)}
                  <span className="text-sm font-medium text-gray-900">
                    {getOutcomeTypeLabel(outcome.outcomeType)}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(outcome.priority)}`}>
                    {outcome.priority}
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Calendar className="w-3 h-3 mr-1" />
                  {formatDateTime(outcome.timestamp)}
                </div>
              </div>

              <div className="mb-3">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  {outcome.outcome}
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {outcome.notes}
                </p>
              </div>

              <div className="flex items-center text-xs text-gray-600">
                <User className="w-3 h-3 mr-1" />
                <span className="font-medium">{outcome.physicianName}</span>
              </div>
            </div>
          ))}
        </div>

        {sortedOutcomes.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-sm">
              {requiresOutcomes 
                ? 'No PA outcomes recorded yet'
                : 'No PA outcomes required for this task type'
              }
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {taskDescription}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
