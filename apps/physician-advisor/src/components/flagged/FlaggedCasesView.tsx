'use client';

import { useState } from 'react';
import { Flag, Calendar, User, Edit3, Trash2, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';

interface FlaggedCase {
  id: string;
  fin: string;
  patientName: string;
  reviewReason: string;
  flaggedBy: string;
  flaggedDate: Date;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  notes?: string;
  // RCM Dashboard related fields
  insuranceType?: string;
  hospitalStatus?: 'IP' | 'OBS' | 'OP';
  initialDenial?: 'RETRO' | 'CONCURRENT' | 'REDMISSION';
  revenueAtRisk?: number;
  appealStatus?: 'NONE' | 'LEVEL_1' | 'LEVEL_2' | 'IRO';
  p2pRequired?: boolean;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  estimatedRevenueLoss?: number;
  daysOpen?: number;
}

interface FlaggedCasesViewProps {
  physicianId: string;
}

// Mock data for flagged cases
const mockFlaggedCases: FlaggedCase[] = [
  {
    id: '1',
    fin: '123123er2134213',
    patientName: 'John Smith',
    reviewReason: 'hospitalist case review',
    flaggedBy: 'Manoj Gurung, MD',
    flaggedDate: new Date('2025-07-07'),
    status: 'PENDING',
    notes: 'Complex case requiring detailed review of hospitalist decisions',
    insuranceType: 'Medicare',
    hospitalStatus: 'IP',
    initialDenial: 'CONCURRENT',
    revenueAtRisk: 25000,
    appealStatus: 'NONE',
    p2pRequired: true,
    priority: 'HIGH',
    estimatedRevenueLoss: 15000,
    daysOpen: 5
  },
  {
    id: '2',
    fin: '1132411343513',
    patientName: 'Sarah Johnson',
    reviewReason: 'follow appeals resolution',
    flaggedBy: 'Manoj Gurung, MD',
    flaggedDate: new Date('2025-07-08'),
    status: 'IN_PROGRESS',
    notes: 'Need to follow up on appeal outcome and documentation',
    insuranceType: 'BCBS',
    hospitalStatus: 'OBS',
    initialDenial: 'RETRO',
    revenueAtRisk: 18000,
    appealStatus: 'LEVEL_1',
    p2pRequired: false,
    priority: 'MEDIUM',
    estimatedRevenueLoss: 12000,
    daysOpen: 3
  },
  {
    id: '3',
    fin: 'FA9988776655',
    patientName: 'Michael Brown',
    reviewReason: 'P2P outcome review',
    flaggedBy: 'System Alert',
    flaggedDate: new Date('2025-07-09'),
    status: 'PENDING',
    notes: 'P2P completed but need to verify final determination',
    insuranceType: 'Aetna',
    hospitalStatus: 'IP',
    initialDenial: 'CONCURRENT',
    revenueAtRisk: 32000,
    appealStatus: 'LEVEL_2',
    p2pRequired: true,
    priority: 'CRITICAL',
    estimatedRevenueLoss: 28000,
    daysOpen: 8
  },
  {
    id: '4',
    fin: 'FB1122334455',
    patientName: 'Emily Davis',
    reviewReason: 'denial pattern analysis',
    flaggedBy: 'QA Review Team',
    flaggedDate: new Date('2025-07-06'),
    status: 'COMPLETED',
    notes: 'Reviewing denial patterns for quality improvement',
    insuranceType: 'UnitedHealth',
    hospitalStatus: 'OBS',
    initialDenial: 'RETRO',
    revenueAtRisk: 14500,
    appealStatus: 'NONE',
    p2pRequired: false,
    priority: 'LOW',
    estimatedRevenueLoss: 0,
    daysOpen: 1
  }
];

export function FlaggedCasesView({ physicianId }: FlaggedCasesViewProps) {
  const [flaggedCases, setFlaggedCases] = useState<FlaggedCase[]>(mockFlaggedCases);
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');
  const [timeFilter, setTimeFilter] = useState<'day' | 'week' | 'month'>('week');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCase, setEditingCase] = useState<FlaggedCase | null>(null);

  // Filter cases by physician if needed
  console.log('Physician ID:', physicianId);

  const filteredCases = flaggedCases.filter(flaggedCase => {
    if (filter !== 'all' && flaggedCase.status.toLowerCase() !== filter.replace('-', '_')) {
      return false;
    }

    const now = new Date();
    const caseDate = flaggedCase.flaggedDate;
    
    switch (timeFilter) {
      case 'day':
        return caseDate.toDateString() === now.toDateString();
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return caseDate >= weekAgo;
      case 'month':
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return caseDate >= monthAgo;
      default:
        return true;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800';
      case 'COMPLETED':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate summary statistics
  const summaryStats = {
    totalCases: filteredCases.length,
    totalRevenueAtRisk: filteredCases.reduce((sum, c) => sum + (c.revenueAtRisk || 0), 0),
    totalEstimatedLoss: filteredCases.reduce((sum, c) => sum + (c.estimatedRevenueLoss || 0), 0),
    criticalCases: filteredCases.filter(c => c.priority === 'CRITICAL').length,
    pendingCases: filteredCases.filter(c => c.status === 'PENDING').length,
    p2pRequired: filteredCases.filter(c => c.p2pRequired).length,
    avgDaysOpen: filteredCases.length > 0 ? 
      Math.round(filteredCases.reduce((sum, c) => sum + (c.daysOpen || 0), 0) / filteredCases.length) : 0
  };

  const handleDeleteCase = (id: string) => {
    setFlaggedCases(prev => prev.filter(c => c.id !== id));
  };

  const handleEditCase = (flaggedCase: FlaggedCase) => {
    setEditingCase(flaggedCase);
  };

  const handleSaveEdit = (updatedCase: FlaggedCase) => {
    setFlaggedCases(prev => prev.map(c => c.id === updatedCase.id ? updatedCase : c));
    setEditingCase(null);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Flag className="mr-2 text-orange-500" />
              Flagged Cases for Internal Review
            </h1>
            <p className="text-gray-600 mt-1">
              Manage and track cases flagged for internal review and follow-up
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center"
          >
            <Plus size={16} className="mr-2" />
            Add Flagged Case
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Status:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'all' | 'pending' | 'in-progress' | 'completed')}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Time Period:</label>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value as 'day' | 'week' | 'month')}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm"
            >
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-md">
            {filteredCases.length} cases found
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-gray-900">{summaryStats.totalCases}</div>
            <div className="text-sm text-gray-600">Total Cases</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-red-600">
              ${(summaryStats.totalRevenueAtRisk / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-gray-600">Revenue at Risk</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-red-700">
              ${(summaryStats.totalEstimatedLoss / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-gray-600">Est. Losses</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-red-500">{summaryStats.criticalCases}</div>
            <div className="text-sm text-gray-600">Critical Cases</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-yellow-600">{summaryStats.pendingCases}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-orange-600">{summaryStats.p2pRequired}</div>
            <div className="text-sm text-gray-600">P2P Required</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border">
            <div className="text-2xl font-bold text-blue-600">{summaryStats.avgDaysOpen}</div>
            <div className="text-sm text-gray-600">Avg Days Open</div>
          </div>
        </div>
      </div>

      {/* Flagged Cases List */}
      <div className="space-y-4">
        {filteredCases.map((flaggedCase) => (
          <div key={flaggedCase.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="font-semibold text-gray-900">
                    FIN: {flaggedCase.fin}
                  </h3>
                  <span className={clsx(
                    'px-2 py-1 text-xs font-medium rounded-full',
                    getStatusColor(flaggedCase.status)
                  )}>
                    {flaggedCase.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <span className="text-sm text-gray-600">Patient:</span>
                    <span className="text-sm font-medium text-gray-900 ml-2">
                      {flaggedCase.patientName}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Review Reason:</span>
                    <span className="text-sm font-medium text-gray-900 ml-2">
                      {flaggedCase.reviewReason}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Priority:</span>
                    <span className={`text-sm font-medium ml-2 px-2 py-1 rounded-full text-xs ${
                      flaggedCase.priority === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                      flaggedCase.priority === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                      flaggedCase.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {flaggedCase.priority}
                    </span>
                  </div>
                </div>

                {/* RCM Dashboard Data */}
                <div className="bg-blue-50 rounded-lg p-4 mb-3">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Revenue Cycle Details</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Insurance:</span>
                      <div className="font-medium text-gray-900">{flaggedCase.insuranceType}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <div className={`font-medium px-2 py-1 rounded text-xs ${
                        flaggedCase.hospitalStatus === 'IP' ? 'bg-blue-100 text-blue-800' :
                        flaggedCase.hospitalStatus === 'OBS' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {flaggedCase.hospitalStatus}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Denial Type:</span>
                      <div className={`font-medium px-2 py-1 rounded text-xs ${
                        flaggedCase.initialDenial ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {flaggedCase.initialDenial || 'None'}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Appeal Status:</span>
                      <div className={`font-medium px-2 py-1 rounded text-xs ${
                        flaggedCase.appealStatus === 'NONE' ? 'bg-gray-100 text-gray-800' :
                        flaggedCase.appealStatus === 'LEVEL_1' ? 'bg-blue-100 text-blue-800' :
                        flaggedCase.appealStatus === 'LEVEL_2' ? 'bg-purple-100 text-purple-800' :
                        'bg-indigo-100 text-indigo-800'
                      }`}>
                        {flaggedCase.appealStatus?.replace('_', ' ')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-3 pt-3 border-t border-blue-200">
                    <div>
                      <span className="text-gray-600">Revenue at Risk:</span>
                      <div className="font-medium text-red-600">
                        ${flaggedCase.revenueAtRisk?.toLocaleString() || '0'}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Est. Loss:</span>
                      <div className="font-medium text-red-700">
                        ${flaggedCase.estimatedRevenueLoss?.toLocaleString() || '0'}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Days Open:</span>
                      <div className={`font-medium ${
                        (flaggedCase.daysOpen || 0) > 7 ? 'text-red-600' :
                        (flaggedCase.daysOpen || 0) > 3 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {flaggedCase.daysOpen} days
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">P2P Required:</span>
                      <div className={`font-medium px-2 py-1 rounded text-xs ${
                        flaggedCase.p2pRequired ? 'bg-orange-100 text-orange-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {flaggedCase.p2pRequired ? 'Yes' : 'No'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <User size={16} className="mr-1" />
                    {flaggedCase.flaggedBy}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {format(flaggedCase.flaggedDate, 'MM/dd/yyyy')}
                  </div>
                </div>

                {flaggedCase.notes && (
                  <div className="bg-gray-50 rounded-md p-3 mb-3">
                    <p className="text-sm text-gray-700">{flaggedCase.notes}</p>
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditCase(flaggedCase)}
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md"
                  title="Edit case"
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={() => handleDeleteCase(flaggedCase.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md"
                  title="Delete case"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredCases.length === 0 && (
          <div className="text-center py-12">
            <Flag className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-500">No flagged cases found for the selected criteria.</p>
          </div>
        )}
      </div>

      {/* Add/Edit Form Modal */}
      {(showAddForm || editingCase) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">
              {editingCase ? 'Edit Flagged Case' : 'Add New Flagged Case'}
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Handle form submission
                if (editingCase) {
                  handleSaveEdit(editingCase);
                } else {
                  setShowAddForm(false);
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Patient FIN
                </label>
                <input
                  type="text"
                  defaultValue={editingCase?.fin || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter FIN"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Patient Name
                </label>
                <input
                  type="text"
                  defaultValue={editingCase?.patientName || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter patient name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Review Reason
                </label>
                <select
                  defaultValue={editingCase?.reviewReason || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select reason</option>
                  <option value="hospitalist case review">Hospitalist case review</option>
                  <option value="follow appeals resolution">Follow appeals resolution</option>
                  <option value="P2P outcome review">P2P outcome review</option>
                  <option value="denial pattern analysis">Denial pattern analysis</option>
                  <option value="quality improvement">Quality improvement</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <textarea
                  defaultValue={editingCase?.notes || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Enter additional notes..."
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingCase(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                >
                  {editingCase ? 'Save Changes' : 'Add Case'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
