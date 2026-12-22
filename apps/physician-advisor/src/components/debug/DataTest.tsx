'use client';

import { useState, useEffect } from 'react';
import { generateRealisticTasks } from '@/utils/clinicalMockData';
import { Task } from '@/types';

export function DataTest() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      console.log('Testing data generation...');
      const mockTasks = generateRealisticTasks('manoj-gurung');
      console.log('Generated tasks:', mockTasks.length);
      setTasks(mockTasks);
      setLoading(false);
    } catch (err) {
      console.error('Error generating tasks:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="p-8 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="text-yellow-800">Loading test data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-red-50 border border-red-200 rounded-lg">
        <div className="text-red-800">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-green-50 border border-green-200 rounded-lg">
      <div className="text-green-800 font-semibold">✅ Data Loading Test Successful!</div>
      <div className="text-green-600 mt-2">
        Generated {tasks.length} clinical tasks
      </div>
      <div className="mt-4">
        <h3 className="font-medium text-green-800 mb-2">Sample Tasks:</h3>
        <ul className="space-y-1 text-sm text-green-700">
          {tasks.slice(0, 3).map((task, idx) => (
            <li key={idx}>
              • {task.title} - {task.taskType}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
