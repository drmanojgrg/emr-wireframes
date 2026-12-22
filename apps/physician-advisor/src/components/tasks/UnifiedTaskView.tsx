'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types';
import { TaskCard } from './TaskCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { FirebaseService } from '@/services/firebaseService';

interface UnifiedTaskViewProps {
  physicianId?: string;
  onTaskClick?: (task: Task) => void;
}

export function UnifiedTaskView({ physicianId = 'manoj-gurung', onTaskClick }: UnifiedTaskViewProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [tasksPerPage, setTasksPerPage] = useState(25); // Show 25 tasks per page

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true);

        // Load tasks from comprehensive hospital data via FirebaseService
        const allTasks = await FirebaseService.getTasks();
        setTasks(allTasks);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    };

    loadTasks();
  }, [physicianId]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedStatus, selectedCategory, tasksPerPage]);

  const filteredTasks = tasks.filter(task => {
    // Filter by status
    let statusMatch = true;
    if (selectedStatus === 'pending') statusMatch = task.status === 'PENDING';
    else if (selectedStatus === 'in-progress') statusMatch = task.status === 'IN_PROGRESS';
    else if (selectedStatus === 'completed') statusMatch = task.status === 'COMPLETED';

    // Filter by category
    let categoryMatch = true;
    if (selectedCategory === 'status-reviews') {
      categoryMatch = ['LEVEL_OF_CARE_REVIEW', 'CONTINUED_STAY_REVIEW', 'PROVIDER_LIABILITY_REVIEW'].includes(task.taskType);
    } else if (selectedCategory === 'appeals-denials') {
      categoryMatch = ['STATUS_DENIAL_REVIEW', 'READMISSION_DENIAL_REVIEW'].includes(task.taskType);
    } else if (selectedCategory === 'p2p-queue') {
      categoryMatch = task.taskType === 'P2P_QUEUE';
    }

    return statusMatch && categoryMatch;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const startIndex = (currentPage - 1) * tasksPerPage;
  const endIndex = startIndex + tasksPerPage;
  const paginatedTasks = filteredTasks.slice(startIndex, endIndex);

  const getTaskStats = () => {
    const pending = tasks.filter(t => t.status === 'PENDING').length;
    const inProgress = tasks.filter(t => t.status === 'IN_PROGRESS').length;
    const completed = tasks.filter(t => t.status === 'COMPLETED').length;
    
    // CDI and Appeal Metrics
    const cdiDenials = tasks.filter(t => 
      (t.taskType === 'STATUS_DENIAL_REVIEW' || t.taskType === 'CDI_REVIEW') && 
      t.denialInfo?.reason?.toLowerCase().includes('cdi')
    ).length;
    
    const appeals = tasks.filter(t => 
      t.taskType === 'STATUS_DENIAL_REVIEW' && 
      t.denialInfo?.isAppealable && 
      t.paOutcome === 'NEXT_LEVEL_APPEAL'
    ).length;
    
    const letterReviews = tasks.filter(t => 
      t.taskType === 'PROVIDER_LIABILITY_REVIEW' || 
      t.taskType === 'LETTER_REVIEW'
    ).length;
    
    // Calculate rates
    const totalDenials = tasks.filter(t => 
      t.taskType === 'STATUS_DENIAL_REVIEW' || 
      t.taskType === 'READMISSION_DENIAL_REVIEW'
    ).length;
    
    const totalCDIReviews = tasks.filter(t => 
      t.taskType === 'CDI_REVIEW' || 
      (t.taskType === 'STATUS_DENIAL_REVIEW' && t.denialInfo?.reason?.toLowerCase().includes('cdi'))
    ).length;
    
    const cdiDenialRate = totalCDIReviews > 0 ? ((cdiDenials / totalCDIReviews) * 100).toFixed(1) : '0.0';
    const appealRate = totalDenials > 0 ? ((appeals / totalDenials) * 100).toFixed(1) : '0.0';
    
    return { 
      pending, 
      inProgress, 
      completed, 
      cdiDenials, 
      appeals, 
      letterReviews,
      cdiDenialRate, 
      appealRate,
      totalDenials,
      totalCDIReviews
    };
  };

  const stats = getTaskStats();

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner />
          <div className="ml-4 text-gray-600">Loading hospital tasks...</div>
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
              Hospital Task Management
            </h1>
            <p className="text-gray-600">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredTasks.length)} of {filteredTasks.length} tasks 
              {filteredTasks.length !== tasks.length && ` (filtered from ${tasks.length} total)`}
            </p>
            <p className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-500">
                Mock Data Active ({tasks.length} total tasks)
              </span>
            </div>
          </div>
        </div>

        {/* Task Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            <div className="text-sm text-gray-600">Pending Tasks</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
            <div className="text-sm text-gray-600">In Progress</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-red-600">{stats.cdiDenials}</div>
            <div className="text-sm text-gray-600">CDI Denials</div>
            <div className="text-xs text-gray-500">{stats.cdiDenialRate}% rate</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-purple-600">{stats.appeals}</div>
            <div className="text-sm text-gray-600">Appeals</div>
            <div className="text-xs text-gray-500">{stats.appealRate}% rate</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-indigo-600">{stats.letterReviews}</div>
            <div className="text-sm text-gray-600">Letter Reviews</div>
            <div className="text-xs text-gray-500">Provider Liability</div>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Task Categories</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            All Tasks
          </button>
          <button
            onClick={() => setSelectedCategory('status-reviews')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedCategory === 'status-reviews'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Status Reviews
          </button>
          <button
            onClick={() => setSelectedCategory('appeals-denials')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedCategory === 'appeals-denials'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Appeals & Denials
          </button>
          <button
            onClick={() => setSelectedCategory('p2p-queue')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedCategory === 'p2p-queue'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            P2P Queue
          </button>
        </div>
      </div>

      {/* Status Filters */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Task Status</h3>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setSelectedStatus('in-progress')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              selectedStatus === 'in-progress'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Tasks
          </button>
          <button
            onClick={() => setSelectedStatus('pending')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              selectedStatus === 'pending'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setSelectedStatus('completed')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              selectedStatus === 'completed'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setSelectedStatus('all')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              selectedStatus === 'all'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All Statuses
          </button>
        </div>
      </div>

      {/* Pagination Info */}
      <div className="flex items-center justify-between mb-4 px-4 py-2 bg-white rounded-lg">
        <div className="text-sm text-gray-600">
          Showing {paginatedTasks.length} of {filteredTasks.length} tasks
        </div>
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-500">Tasks per page:</label>
          <select
            value={tasksPerPage}
            onChange={(e) => setTasksPerPage(Number(e.target.value))}
            className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-blue-500"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {paginatedTasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onClick={onTaskClick ? () => onTaskClick(task) : undefined}
          />
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 px-4 py-3 bg-white rounded-lg shadow">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              First
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
          </div>

          <div className="flex items-center space-x-1">
            {/* Page number buttons */}
            {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 7) {
                pageNum = i + 1;
              } else if (currentPage <= 4) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 3) {
                pageNum = totalPages - 6 + i;
              } else {
                pageNum = currentPage - 3 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-1 text-sm rounded-md ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Last
            </button>
          </div>
        </div>
      )}

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No tasks match your current filters.</p>
          <p className="text-sm text-gray-400 mt-2">
            Try adjusting your filter settings or category selection.
          </p>
        </div>
      )}
    </div>
  );
}
