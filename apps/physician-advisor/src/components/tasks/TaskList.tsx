'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types';
import { TaskCard } from './TaskCard';
import { TaskFilters } from './TaskFilters';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { KENT_PHYSICIANS } from '@/components/auth/PhysicianLogin';
import { generatePhysicianTasks } from '@/utils/mockData';
import { generateRealisticTasks } from '@/utils/clinicalMockData';

interface TaskListProps {
  physicianId: string;
  onTaskClick?: (task: Task) => void;
  taskCategory?: 'status-reviews' | 'appeals-denials' | 'p2p-queue';
}

export function TaskList({ physicianId, onTaskClick, taskCategory = 'status-reviews' }: TaskListProps) {
  const currentPhysician = KENT_PHYSICIANS.find(p => p.id === physicianId);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    const loadTasks = async () => {
      try {
        console.log('Loading tasks for physician:', physicianId);
        
        // Always use realistic mock data for public access
        const mockTasks = generateRealisticTasks(physicianId);
        console.log('Generated mock tasks:', mockTasks.length);
        
        // Filter tasks by category
        const filteredTasks = mockTasks.filter(task => {
          switch (taskCategory) {
            case 'status-reviews':
              return ['LEVEL_OF_CARE_REVIEW', 'CONTINUED_STAY_REVIEW', 'PROVIDER_LIABILITY_REVIEW'].includes(task.taskType);
            case 'appeals-denials':
              return ['STATUS_DENIAL_REVIEW', 'READMISSION_DENIAL_REVIEW'].includes(task.taskType);
            case 'p2p-queue':
              return task.taskType === 'P2P_QUEUE';
            default:
              return true;
          }
        });
        
        console.log('Filtered tasks for category', taskCategory, ':', filteredTasks.length);
        setTasks(filteredTasks);
        setLoading(false);
        
      } catch (error) {
        console.error('Error loading tasks:', error);
        // Fallback to basic mock data
        const mockTasks = generatePhysicianTasks(physicianId);
        const filteredTasks = mockTasks.filter(task => {
          switch (taskCategory) {
            case 'status-reviews':
              return ['LEVEL_OF_CARE_REVIEW', 'CONTINUED_STAY_REVIEW', 'PROVIDER_LIABILITY_REVIEW'].includes(task.taskType);
            case 'appeals-denials':
              return ['STATUS_DENIAL_REVIEW', 'READMISSION_DENIAL_REVIEW'].includes(task.taskType);
            case 'p2p-queue':
              return task.taskType === 'P2P_QUEUE';
            default:
              return true;
          }
        });
        setTasks(filteredTasks);
        setLoading(false);
      }
    };

    loadTasks();
  }, [physicianId, taskCategory]);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'pending') return task.status === 'PENDING';
    if (filter === 'in-progress') return task.status === 'IN_PROGRESS';
    if (filter === 'completed') return task.status === 'COMPLETED';
    return true;
  });

  const getCategoryTitle = () => {
    switch (taskCategory) {
      case 'status-reviews':
        return 'Status Reviews';
      case 'appeals-denials':
        return 'Appeals & Denials Review';
      case 'p2p-queue':
        return 'P2P in Queue';
      default:
        return 'Tasks';
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6" style={{ background: 'var(--epic-bg-secondary)' }}>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {currentPhysician?.name || 'Physician Advisor'} - {getCategoryTitle()}
            </h1>
            <p className="text-gray-600">
              {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} available
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-sm text-gray-500">
              Using Clinical Mock Data
            </span>
          </div>
        </div>
      </div>

      <TaskFilters currentFilter={filter} onFilterChange={setFilter} />

      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onClick={onTaskClick ? () => onTaskClick(task) : undefined}
          />
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No tasks match your current filter.</p>
        </div>
      )}
    </div>
  );
}
