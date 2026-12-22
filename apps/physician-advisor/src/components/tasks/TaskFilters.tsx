'use client';

import { clsx } from 'clsx';

interface TaskFiltersProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

export function TaskFilters({ currentFilter, onFilterChange }: TaskFiltersProps) {
  const filters = [
    { id: 'all', label: 'All Tasks', count: 0 },
    { id: 'pending', label: 'Pending', count: 0 },
    { id: 'in-progress', label: 'In Progress', count: 0 },
    { id: 'completed', label: 'Completed', count: 0 },
  ];

  return (
    <div className="mb-6">
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={clsx(
              'flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors',
              currentFilter === filter.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
