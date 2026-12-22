'use client';

import { useState } from 'react';
import { BarChart3, Download, Calendar } from 'lucide-react';
import { KENT_PHYSICIANS } from '@/components/auth/PhysicianLogin';

interface ReportsViewProps {
  physicianId: string;
}

export function ReportsView({ physicianId }: ReportsViewProps) {
  const currentPhysician = KENT_PHYSICIANS.find(p => p.id === physicianId);
  const [selectedPeriod, setSelectedPeriod] = useState('daily');
  const [selectedPA, setSelectedPA] = useState(physicianId);

  const reportPeriods = [
    { value: 'daily', label: '24 Hours' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'yearly', label: 'Yearly' },
  ];

  const mockReportData = {
    tasksCompleted: 12,
    tasksByType: {
      'Level of Care Review': 8,
      'Continued Stay Review': 3,
      'Appeals & Denials': 1,
    },
    denialOverturnRate: 65,
    p2pSuccessRate: 80,
    avgCompletionTime: 45, // minutes
  };

  const handleGenerateReport = () => {
    console.log('Generating report for:', selectedPeriod, selectedPA);
    // Implementation for report generation
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">PA Reports</h1>
        <p className="text-gray-600">Generate and view physician advisor performance reports</p>
      </div>

      {/* Report Configuration */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Period
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {reportPeriods.map((period) => (
                <option key={period.value} value={period.value}>
                  {period.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Physician Advisor
            </label>
            <select
              value={selectedPA}
              onChange={(e) => setSelectedPA(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={physicianId}>{currentPhysician?.name || 'Current User'}</option>
              {KENT_PHYSICIANS.filter(p => p.id !== physicianId).map(physician => (
                <option key={physician.id} value={physician.id}>
                  {physician.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleGenerateReport}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center justify-center"
            >
              <BarChart3 className="mr-2" size={20} />
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Report Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BarChart3 className="text-blue-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tasks Completed</p>
              <p className="text-2xl font-bold text-gray-900">{mockReportData.tasksCompleted}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="text-green-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Denial Overturn Rate</p>
              <p className="text-2xl font-bold text-gray-900">{mockReportData.denialOverturnRate}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Download className="text-yellow-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">P2P Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">{mockReportData.p2pSuccessRate}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="text-purple-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Completion Time</p>
              <p className="text-2xl font-bold text-gray-900">{mockReportData.avgCompletionTime}m</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Breakdown</h3>
        <div className="space-y-4">
          {Object.entries(mockReportData.tasksByType).map(([taskType, count]) => (
            <div key={taskType} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{taskType}</span>
              <div className="flex items-center">
                <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(count / mockReportData.tasksCompleted) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-900 w-8">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
