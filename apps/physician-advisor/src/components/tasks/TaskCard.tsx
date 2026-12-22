'use client';

import { Task } from '@/types';
import { Calendar, AlertCircle, User } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'epic-status-pending';
      case 'IN_PROGRESS':
        return 'epic-status-in-progress';
      case 'COMPLETED':
        return 'epic-status-completed';
      case 'CANCELLED':
        return 'bg-red-50 text-red-600';
      default:
        return 'bg-gray-50 text-gray-600';
    }
  };

  const getTaskTypeLabel = (taskType: string) => {
    switch (taskType) {
      case 'LEVEL_OF_CARE_REVIEW':
        return 'Level of Care Review';
      case 'CONTINUED_STAY_REVIEW':
        return 'Continued Stay Review';
      case 'PROVIDER_LIABILITY_REVIEW':
        return 'Provider Liability Review';
      case 'APPEALS_DENIAL_REVIEW':
        return 'Appeals & Denial Review';
      case 'P2P_REVIEW':
        return 'P2P Review';
      default:
        return taskType;
    }
  };

  return (
    <div 
      className="epic-task-card p-4 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="font-semibold text-slate-900">{task.title}</h3>
            <span className={clsx(
              'epic-status-badge',
              getStatusColor(task.status)
            )}>
              {task.status.replace('_', ' ')}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {getTaskTypeLabel(task.taskType)}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div className="flex items-center text-sm text-gray-600">
              <User size={16} className="mr-2" />
              FIN: {task.patientFin}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar size={16} className="mr-2" />
              {format(task.assignedDate, 'MM/dd/yyyy')}
            </div>
          </div>

          {task.urNotes && (
            <div className="mb-3">
              <p className="text-sm text-gray-700">
                <strong>UR Notes:</strong> {task.urNotes}
              </p>
            </div>
          )}

          {task.paNotes && (
            <div className="mb-3">
              <p className="text-sm text-gray-700">
                <strong>MD Notes:</strong> {task.paNotes}
              </p>
            </div>
          )}

          {task.denialInfo && (
            <div className="mb-3">
              <div className="flex items-center space-x-2 text-sm">
                <AlertCircle size={16} className="text-red-500" />
                <span className="text-red-700">
                  {task.denialInfo.type} Denial - {task.denialInfo.reason} ({task.denialInfo.denialDays} days)
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-end">
          {task.dueDate && (
            <div className="text-sm text-gray-500">
              Due: {format(task.dueDate, 'MM/dd/yyyy')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
