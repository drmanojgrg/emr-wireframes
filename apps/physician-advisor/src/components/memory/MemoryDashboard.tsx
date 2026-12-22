'use client';

import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  User, 
  Activity, 
  FileText, 
  Search, 
  Filter,
  Download,
  Trash2,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar,
  Database,
  TrendingUp
} from 'lucide-react';
import { memoryService, EditMemory, MemoryStats, MemoryQuery } from '@/services/memoryService';
import MemoryAnalytics from './MemoryAnalytics';
import PatientEditExample from './PatientEditExample';

export default function MemoryDashboard() {
  const [activeTab, setActiveTab] = useState<'history' | 'analytics' | 'demo'>('history');
  const [memories, setMemories] = useState<EditMemory[]>([]);
  const [stats, setStats] = useState<MemoryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedEntityType, setSelectedEntityType] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{ from: string; to: string }>({
    from: '',
    to: ''
  });
  const [selectedMemory, setSelectedMemory] = useState<EditMemory | null>(null);

  useEffect(() => {
    loadData();
  }, [selectedFilter, selectedEntityType, dateRange]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      const query: MemoryQuery = { limit: 100 };
      
      if (selectedEntityType !== 'all') {
        query.entityType = selectedEntityType as any;
      }
      
      if (selectedFilter !== 'all') {
        query.action = selectedFilter as any;
      }
      
      if (dateRange.from) {
        query.dateFrom = new Date(dateRange.from);
      }
      
      if (dateRange.to) {
        query.dateTo = new Date(dateRange.to);
      }

      const [memoriesData, statsData] = await Promise.all([
        memoryService.getEditHistory(query),
        memoryService.getMemoryStats()
      ]);

      setMemories(memoriesData);
      setStats(statsData);
    } catch (error) {
      console.error('Error loading memory data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadData();
      return;
    }

    try {
      setLoading(true);
      const searchResults = await memoryService.searchMemories(
        searchTerm, 
        selectedEntityType !== 'all' ? selectedEntityType : undefined
      );
      setMemories(searchResults);
    } catch (error) {
      console.error('Error searching memories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const query: MemoryQuery = {};
      if (selectedEntityType !== 'all') query.entityType = selectedEntityType as any;
      if (selectedFilter !== 'all') query.action = selectedFilter as any;
      if (dateRange.from) query.dateFrom = new Date(dateRange.from);
      if (dateRange.to) query.dateTo = new Date(dateRange.to);

      const exportData = await memoryService.exportMemories(query);
      
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `urpa_edit_history_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting memories:', error);
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'create': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'update': return <Activity className="w-4 h-4 text-blue-500" />;
      case 'delete': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'approve': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'deny': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'review': return <FileText className="w-4 h-4 text-yellow-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getEntityTypeColor = (entityType: string) => {
    switch (entityType) {
      case 'patient': return 'bg-blue-100 text-blue-800';
      case 'case': return 'bg-green-100 text-green-800';
      case 'appeal': return 'bg-red-100 text-red-800';
      case 'task': return 'bg-yellow-100 text-yellow-800';
      case 'outcome': return 'bg-purple-100 text-purple-800';
      case 'p2p': return 'bg-indigo-100 text-indigo-800';
      case 'surgical_auth': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading && !memories.length) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Memory Dashboard</h1>
          <p className="text-gray-600">Track all editing actions and changes in the UR-PA system</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleExport}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('history')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'history'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <Database className="w-4 h-4 mr-2" />
              Edit History
            </div>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'analytics'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </div>
          </button>
          <button
            onClick={() => setActiveTab('demo')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'demo'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              Demo
            </div>
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'analytics' ? (
        <MemoryAnalytics />
      ) : activeTab === 'demo' ? (
        <PatientEditExample />
      ) : (
        <div className="space-y-6">{/* Rest of the existing history content */}

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow border">
            <div className="flex items-center">
              <Database className="w-8 h-8 text-blue-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Edits</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total_edits}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow border">
            <div className="flex items-center">
              <Calendar className="w-8 h-8 text-green-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Today</p>
                <p className="text-2xl font-bold text-gray-900">{stats.edits_today}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow border">
            <div className="flex items-center">
              <BarChart3 className="w-8 h-8 text-purple-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">AI Assisted</p>
                <p className="text-2xl font-bold text-gray-900">{stats.ai_assistance_usage}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow border">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Violations</p>
                <p className="text-2xl font-bold text-gray-900">{stats.compliance_violations}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow border">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search memories..."
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Actions</option>
              <option value="create">Create</option>
              <option value="update">Update</option>
              <option value="delete">Delete</option>
              <option value="review">Review</option>
              <option value="approve">Approve</option>
              <option value="deny">Deny</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Entity Type</label>
            <select
              value={selectedEntityType}
              onChange={(e) => setSelectedEntityType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="patient">Patient</option>
              <option value="case">Case</option>
              <option value="appeal">Appeal</option>
              <option value="task">Task</option>
              <option value="outcome">Outcome</option>
              <option value="p2p">P2P</option>
              <option value="surgical_auth">Surgical Auth</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Memory List */}
      <div className="bg-white rounded-lg shadow border">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Edit History ({memories.length} records)
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {memories.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No edit records found. Start using the system to see edit history here.
            </div>
          ) : (
            memories.map((memory) => (
              <div
                key={memory.id}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => setSelectedMemory(memory)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getActionIcon(memory.action)}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">
                          {memory.action.charAt(0).toUpperCase() + memory.action.slice(1)}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getEntityTypeColor(memory.entityType)}`}>
                          {memory.entityType}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {memory.entityId} • {memory.fieldChanges.length} changes
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="w-4 h-4 mr-1" />
                      {memory.userId} ({memory.userRole})
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {memory.timestamp.toLocaleString()}
                    </div>
                  </div>
                </div>
                
                {memory.ai_assistance && (
                  <div className="mt-2 flex items-center text-sm text-purple-600">
                    <BarChart3 className="w-4 h-4 mr-1" />
                    AI Assisted: {memory.ai_assistance.model_used}
                  </div>
                )}
                
                {memory.compliance_check && !memory.compliance_check.hipaa_compliant && (
                  <div className="mt-2 flex items-center text-sm text-red-600">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    Compliance Issue: PHI detected
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Memory Detail Modal */}
      {selectedMemory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Edit Memory Details</h3>
              <button
                onClick={() => setSelectedMemory(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Action</label>
                  <div className="flex items-center mt-1">
                    {getActionIcon(selectedMemory.action)}
                    <span className="ml-2">{selectedMemory.action}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Entity Type</label>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full mt-1 ${getEntityTypeColor(selectedMemory.entityType)}`}>
                    {selectedMemory.entityType}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Entity ID</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedMemory.entityId}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Timestamp</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedMemory.timestamp.toLocaleString()}</p>
                </div>
              </div>

              {/* Field Changes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Field Changes</label>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Field</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Old Value</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">New Value</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedMemory.fieldChanges.map((change, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 text-sm font-medium text-gray-900">
                            {change.field}
                            {change.phi_removed && (
                              <span className="ml-2 text-xs text-red-600">(PHI)</span>
                            )}
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-500">
                            {JSON.stringify(change.oldValue)}
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-900">
                            {JSON.stringify(change.newValue)}
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-500">
                            {change.fieldType}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI Assistance */}
              {selectedMemory.ai_assistance && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">AI Assistance</label>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-purple-700">Model:</span>
                        <span className="ml-2 text-sm text-purple-900">{selectedMemory.ai_assistance.model_used}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-purple-700">Human Review Required:</span>
                        <span className="ml-2 text-sm text-purple-900">
                          {selectedMemory.ai_assistance.human_review_required ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="text-sm font-medium text-purple-700">Prompt Summary:</span>
                      <p className="mt-1 text-sm text-purple-900">{selectedMemory.ai_assistance.prompt_summary}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Compliance Check */}
              {selectedMemory.compliance_check && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Compliance Check</label>
                  <div className={`border rounded-lg p-4 ${
                    selectedMemory.compliance_check.hipaa_compliant 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center mb-2">
                      {selectedMemory.compliance_check.hipaa_compliant ? (
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                      )}
                      <span className={`font-medium ${
                        selectedMemory.compliance_check.hipaa_compliant ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {selectedMemory.compliance_check.hipaa_compliant ? 'HIPAA Compliant' : 'HIPAA Violation'}
                      </span>
                    </div>
                    
                    {selectedMemory.compliance_check.phi_detected.length > 0 && (
                      <div className="mt-2">
                        <span className="text-sm font-medium text-red-700">PHI Detected:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {selectedMemory.compliance_check.phi_detected.map((phi, index) => (
                            <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                              {phi}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Clinical Notes */}
              {selectedMemory.clinical_notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Clinical Notes</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-900 whitespace-pre-wrap">{selectedMemory.clinical_notes}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
        </div>
      )}
    </div>
  );
}
