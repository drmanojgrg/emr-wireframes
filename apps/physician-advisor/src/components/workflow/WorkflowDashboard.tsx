'use client';

import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Square,
  Settings,
  BarChart3,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle,
  Plus,
  Filter,
  Search,
  Download,
  RefreshCw,
  Edit,
  Eye,
  Trash2,
  Workflow as WorkflowIcon
} from 'lucide-react';
import { WorkflowInstance, AgentPool, QueuedTask } from '@/types/workflow';
import { workflowEngine, ExecutionContext, ExecutionResult } from '@/services/workflowEngine';
import { useMemoryTracking } from '@/hooks/useMemoryTracking';
import WorkflowCreator from './WorkflowCreator';
import WorkflowPoolManager from './WorkflowPoolManager';

interface DashboardMetrics {
  totalWorkflows: number;
  runningInstances: number;
  completedToday: number;
  averageExecutionTime: number;
  successRate: number;
  activePools: number;
  queuedTasks: number;
  agentUtilization: number;
}

export default function WorkflowDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'workflows' | 'instances' | 'pools' | 'creator'>('overview');
  const [workflows, setWorkflows] = useState<WorkflowInstance[]>([]);
  const [runningInstances, setRunningInstances] = useState<ExecutionContext[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalWorkflows: 0,
    runningInstances: 0,
    completedToday: 0,
    averageExecutionTime: 0,
    successRate: 0,
    activePools: 0,
    queuedTasks: 0,
    agentUtilization: 0,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'running' | 'completed' | 'failed'>('all');
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowInstance | null>(null);
  const [showCreateWorkflow, setShowCreateWorkflow] = useState(false);

  const { trackEdit } = useMemoryTracking({
    userId: 'workflow-dashboard',
    userRole: 'Admin'
  });

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    // Load sample workflow data
    const sampleWorkflows: WorkflowInstance[] = [
      {
        id: 'wf-001',
        name: 'Prior Authorization Review',
        description: 'Standard prior authorization review workflow',
        version: '1.0',
        status: 'running',
        definition: {
          id: 'def-001',
          name: 'Prior Auth',
          version: '1.0',
          nodes: [],
          edges: [],
          metadata: {}
        },
        nodes: [],
        edges: [],
        currentStep: 'initial-review',
        variables: { patientId: 'P12345', authType: 'surgery' },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        updatedAt: new Date(),
        startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        ownerId: 'user-001',
        assignedAgent: 'pa-001',
        priority: 7,
        metadata: {}
      },
      {
        id: 'wf-002',
        name: 'Appeal Review Process',
        description: 'Member appeal review and decision workflow',
        version: '1.2',
        status: 'completed',
        definition: {
          id: 'def-002',
          name: 'Appeal Review',
          version: '1.2',
          nodes: [],
          edges: [],
          metadata: {}
        },
        nodes: [],
        edges: [],
        variables: { appealId: 'A67890', decision: 'approved' },
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        startedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        ownerId: 'user-002',
        assignedAgent: 'pa-002',
        priority: 9,
        metadata: {}
      },
      {
        id: 'wf-003',
        name: 'Discharge Planning Review',
        description: 'Post-acute care discharge planning workflow',
        version: '1.0',
        status: 'failed',
        definition: {
          id: 'def-003',
          name: 'Discharge Planning',
          version: '1.0',
          nodes: [],
          edges: [],
          metadata: {}
        },
        nodes: [],
        edges: [],
        currentStep: 'insurance-verification',
        variables: { patientId: 'P54321', error: 'Insurance verification failed' },
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 30 * 60 * 1000),
        startedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
        ownerId: 'user-003',
        priority: 5,
        metadata: {}
      }
    ];

    setWorkflows(sampleWorkflows);
    setRunningInstances(workflowEngine.getRunningInstances());

    // Calculate metrics
    const runningCount = sampleWorkflows.filter(w => w.status === 'running').length;
    const completedToday = sampleWorkflows.filter(w => 
      w.status === 'completed' && 
      w.completedAt && 
      new Date(w.completedAt).toDateString() === new Date().toDateString()
    ).length;

    setMetrics({
      totalWorkflows: sampleWorkflows.length,
      runningInstances: runningCount,
      completedToday,
      averageExecutionTime: 45, // minutes
      successRate: 92, // percentage
      activePools: workflowEngine.getAllPools().length,
      queuedTasks: 23,
      agentUtilization: 78, // percentage
    });
  };

  const executeWorkflow = async (workflow: WorkflowInstance) => {
    try {
      await trackEdit({
        action: 'update',
        entityType: 'task',
        entityId: workflow.id,
        newState: { status: 'running' },
        reason: 'Started workflow execution',
      });

      const result = await workflowEngine.executeWorkflow(workflow, workflow.variables);
      
      if (result.success) {
        setWorkflows(prev => prev.map(w => 
          w.id === workflow.id 
            ? { ...w, status: 'completed', completedAt: new Date() }
            : w
        ));
      } else {
        setWorkflows(prev => prev.map(w => 
          w.id === workflow.id 
            ? { ...w, status: 'failed' }
            : w
        ));
      }

      loadDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error executing workflow:', error);
    }
  };

  const pauseWorkflow = async (workflowId: string) => {
    setWorkflows(prev => prev.map(w => 
      w.id === workflowId 
        ? { ...w, status: 'paused' }
        : w
    ));

    await trackEdit({
      action: 'update',
      entityType: 'task',
      entityId: workflowId,
      newState: { status: 'paused' },
      reason: 'Paused workflow execution',
    });
  };

  const stopWorkflow = async (workflowId: string) => {
    setWorkflows(prev => prev.map(w => 
      w.id === workflowId 
        ? { ...w, status: 'cancelled' }
        : w
    ));

    await trackEdit({
      action: 'update',
      entityType: 'task',
      entityId: workflowId,
      newState: { status: 'cancelled' },
      reason: 'Stopped workflow execution',
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Play className="w-4 h-4 text-green-500" />;
      case 'paused': return <Pause className="w-4 h-4 text-yellow-500" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case 'failed': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'cancelled': return <Square className="w-4 h-4 text-gray-500" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredWorkflows = workflows.filter(workflow => {
    const matchesSearch = workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || workflow.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <WorkflowIcon className="w-8 h-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Workflows</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.totalWorkflows}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <Play className="w-8 h-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Running Now</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.runningInstances}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Completed Today</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.completedToday}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <BarChart3 className="w-8 h-8 text-orange-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.successRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Execution Time:</span>
              <span className="font-medium">{metrics.averageExecutionTime} min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Agent Utilization:</span>
              <span className="font-medium">{metrics.agentUtilization}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Active Pools:</span>
              <span className="font-medium">{metrics.activePools}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Queued Tasks:</span>
              <span className="font-medium">{metrics.queuedTasks}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {workflows.slice(0, 5).map((workflow) => (
              <div key={workflow.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div className="flex items-center">
                  {getStatusIcon(workflow.status)}
                  <span className="ml-2 text-sm font-medium">{workflow.name}</span>
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(workflow.updatedAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderWorkflows = () => (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search workflows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="running">Running</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => loadDashboardData()}
            className="flex items-center px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
          <button
            onClick={() => setActiveTab('creator')}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Workflow
          </button>
        </div>
      </div>

      {/* Workflows Table */}
      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Workflow
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Agent
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Updated
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredWorkflows.map((workflow) => (
              <tr key={workflow.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{workflow.name}</div>
                    <div className="text-sm text-gray-500">{workflow.description}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(workflow.status)}`}>
                    {getStatusIcon(workflow.status)}
                    <span className="ml-1">{workflow.status}</span>
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                    workflow.priority >= 8 ? 'bg-red-100 text-red-800' :
                    workflow.priority >= 6 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {workflow.priority}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {workflow.assignedAgent || 'Unassigned'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(workflow.updatedAt).toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  {workflow.status === 'running' ? (
                    <>
                      <button
                        onClick={() => pauseWorkflow(workflow.id)}
                        className="text-yellow-600 hover:text-yellow-900"
                      >
                        <Pause className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => stopWorkflow(workflow.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Square className="w-4 h-4" />
                      </button>
                    </>
                  ) : workflow.status === 'paused' ? (
                    <button
                      onClick={() => executeWorkflow(workflow)}
                      className="text-green-600 hover:text-green-900"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  ) : workflow.status === 'draft' ? (
                    <button
                      onClick={() => executeWorkflow(workflow)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  ) : null}
                  
                  <button
                    onClick={() => setSelectedWorkflow(workflow)}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  
                  <button className="text-gray-600 hover:text-gray-900">
                    <Edit className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Workflow Dashboard</h1>
          <p className="text-gray-600">Manage and monitor UR-PA workflow automation</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="flex items-center px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button className="flex items-center px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'workflows', label: 'Workflows', icon: WorkflowIcon },
            { id: 'instances', label: 'Running Instances', icon: Play },
            { id: 'pools', label: 'Agent Pools', icon: Users },
            { id: 'creator', label: 'Workflow Creator', icon: Plus },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
              {tab.id === 'instances' && metrics.runningInstances > 0 && (
                <span className="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                  {metrics.runningInstances}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'workflows' && renderWorkflows()}
      {activeTab === 'instances' && (
        <div className="text-center py-12">
          <Play className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Running Instances</h3>
          <p className="text-gray-600">Real-time monitoring of workflow executions coming soon...</p>
        </div>
      )}
      {activeTab === 'pools' && <WorkflowPoolManager />}
      {activeTab === 'creator' && <WorkflowCreator />}
    </div>
  );
}
