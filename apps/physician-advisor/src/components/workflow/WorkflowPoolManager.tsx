'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Settings,
  Plus,
  Edit,
  Trash2,
  Play,
  Pause,
  BarChart3,
  User,
  Activity,
  Target,
  Zap
} from 'lucide-react';
import { AgentPool, PoolAgent, QueuedTask, TaskQueue } from '@/types/workflow';
import { useMemoryTracking } from '@/hooks/useMemoryTracking';

interface PoolMetrics {
  totalTasks: number;
  completedTasks: number;
  averageWaitTime: number;
  slaCompliance: number;
  throughput: number;
  agentUtilization: number;
}

export default function WorkflowPoolManager() {
  const [pools, setPools] = useState<AgentPool[]>([]);
  const [selectedPool, setSelectedPool] = useState<AgentPool | null>(null);
  const [queues, setQueues] = useState<Record<string, TaskQueue>>({});
  const [metrics, setMetrics] = useState<Record<string, PoolMetrics>>({});
  const [showCreatePool, setShowCreatePool] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'pools' | 'agents' | 'metrics'>('overview');

  const { trackEdit } = useMemoryTracking({
    userId: 'pool-manager',
    userRole: 'Admin'
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = () => {
    // Sample data for demonstration
    const samplePools: AgentPool[] = [
      {
        id: 'priority-pool',
        name: 'Priority Review Pool',
        type: 'priority',
        description: 'High priority cases requiring immediate attention',
        agents: [
          {
            userId: 'pa-001',
            name: 'Dr. Sarah Johnson',
            role: 'PA',
            skills: ['cardiac', 'emergency', 'icu'],
            capacity: 5,
            currentLoad: 3,
            availability: 'available',
            priority: 9,
            performance: {
              averageHandlingTime: 35,
              qualityScore: 96,
              completionRate: 98,
              escalationRate: 2,
            },
            schedule: {
              isOnline: true,
              nextAvailable: new Date(),
            },
          },
          {
            userId: 'pa-002',
            name: 'Dr. Michael Chen',
            role: 'PA',
            skills: ['surgery', 'orthopedics', 'trauma'],
            capacity: 4,
            currentLoad: 2,
            availability: 'available',
            priority: 8,
            performance: {
              averageHandlingTime: 42,
              qualityScore: 94,
              completionRate: 97,
              escalationRate: 3,
            },
            schedule: {
              isOnline: true,
            },
          },
        ],
        routingStrategy: 'priority',
        maxQueueSize: 50,
        averageHandlingTime: 38,
        slaTarget: 60,
        escalationThreshold: 120,
        workingHours: {
          start: '06:00',
          end: '22:00',
          timezone: 'EST',
          daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
        },
        settings: {
          autoAssignment: true,
          allowReassignment: true,
          requireSkillMatch: true,
          enableOverflow: true,
          overflowPoolId: 'routine-pool',
        },
      },
      {
        id: 'routine-pool',
        name: 'Routine Review Pool',
        type: 'routine',
        description: 'Standard workflow processing for routine cases',
        agents: [
          {
            userId: 'ur-001',
            name: 'Jane Smith, RN',
            role: 'UR',
            skills: ['general', 'documentation', 'discharge'],
            capacity: 8,
            currentLoad: 5,
            availability: 'available',
            priority: 6,
            performance: {
              averageHandlingTime: 25,
              qualityScore: 92,
              completionRate: 95,
              escalationRate: 8,
            },
            schedule: {
              isOnline: true,
            },
          },
          {
            userId: 'ur-002',
            name: 'Robert Wilson, RN',
            role: 'UR',
            skills: ['general', 'medicare', 'authorization'],
            capacity: 10,
            currentLoad: 7,
            availability: 'busy',
            priority: 7,
            performance: {
              averageHandlingTime: 22,
              qualityScore: 90,
              completionRate: 94,
              escalationRate: 6,
            },
            schedule: {
              isOnline: true,
              shiftEnd: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
            },
          },
        ],
        routingStrategy: 'load_balanced',
        maxQueueSize: 100,
        averageHandlingTime: 23,
        slaTarget: 240,
        escalationThreshold: 480,
        workingHours: {
          start: '08:00',
          end: '17:00',
          timezone: 'EST',
          daysOfWeek: [1, 2, 3, 4, 5],
        },
        settings: {
          autoAssignment: true,
          allowReassignment: false,
          requireSkillMatch: false,
          enableOverflow: false,
        },
      },
      {
        id: 'escalation-pool',
        name: 'Escalation Pool',
        type: 'escalation',
        description: 'Complex cases requiring senior review',
        agents: [
          {
            userId: 'cmo-001',
            name: 'Dr. Elizabeth Thompson, CMO',
            role: 'PA',
            skills: ['complex', 'leadership', 'policy', 'regulatory'],
            capacity: 3,
            currentLoad: 1,
            availability: 'available',
            priority: 10,
            performance: {
              averageHandlingTime: 60,
              qualityScore: 99,
              completionRate: 100,
              escalationRate: 0,
            },
            schedule: {
              isOnline: true,
            },
          },
        ],
        routingStrategy: 'skill_based',
        maxQueueSize: 20,
        averageHandlingTime: 60,
        slaTarget: 480,
        escalationThreshold: 720,
        workingHours: {
          start: '09:00',
          end: '18:00',
          timezone: 'EST',
          daysOfWeek: [1, 2, 3, 4, 5],
        },
        settings: {
          autoAssignment: false,
          allowReassignment: true,
          requireSkillMatch: true,
          enableOverflow: false,
        },
      },
    ];

    setPools(samplePools);
    
    // Generate sample metrics
    const sampleMetrics: Record<string, PoolMetrics> = {};
    samplePools.forEach(pool => {
      sampleMetrics[pool.id] = {
        totalTasks: Math.floor(Math.random() * 100) + 50,
        completedTasks: Math.floor(Math.random() * 80) + 40,
        averageWaitTime: Math.floor(Math.random() * 30) + 10,
        slaCompliance: Math.floor(Math.random() * 20) + 80,
        throughput: Math.floor(Math.random() * 10) + 5,
        agentUtilization: Math.floor(Math.random() * 30) + 60,
      };
    });
    setMetrics(sampleMetrics);
  };

  const getPoolStatusColor = (pool: AgentPool) => {
    const activeAgents = pool.agents.filter(a => a.availability === 'available').length;
    const totalAgents = pool.agents.length;
    const utilization = totalAgents > 0 ? activeAgents / totalAgents : 0;
    
    if (utilization >= 0.8) return 'text-green-600 bg-green-100';
    if (utilization >= 0.5) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getAgentStatusIcon = (agent: PoolAgent) => {
    switch (agent.availability) {
      case 'available': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'busy': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'away': return <Pause className="w-4 h-4 text-gray-500" />;
      case 'offline': return <AlertTriangle className="w-4 h-4 text-red-500" />;
    }
  };

  const createNewPool = async (poolData: Partial<AgentPool>) => {
    const newPool: AgentPool = {
      id: `pool_${Date.now()}`,
      name: poolData.name || 'New Pool',
      type: poolData.type || 'routine',
      description: poolData.description || '',
      agents: [],
      routingStrategy: 'round_robin',
      maxQueueSize: 50,
      averageHandlingTime: 30,
      slaTarget: 240,
      escalationThreshold: 480,
      workingHours: {
        start: '08:00',
        end: '17:00',
        timezone: 'EST',
        daysOfWeek: [1, 2, 3, 4, 5],
      },
      settings: {
        autoAssignment: true,
        allowReassignment: false,
        requireSkillMatch: false,
        enableOverflow: false,
      },
      ...poolData,
    };

    setPools(prev => [...prev, newPool]);
    
    await trackEdit({
      action: 'create',
      entityType: 'task',
      entityId: newPool.id,
      newState: newPool,
      reason: 'Created new workflow pool',
    });

    setShowCreatePool(false);
  };

  const updatePool = async (poolId: string, updates: Partial<AgentPool>) => {
    setPools(prev => prev.map(pool => 
      pool.id === poolId ? { ...pool, ...updates } : pool
    ));

    await trackEdit({
      action: 'update',
      entityType: 'task',
      entityId: poolId,
      newState: updates,
      reason: 'Updated pool configuration',
    });
  };

  const deletePool = async (poolId: string) => {
    setPools(prev => prev.filter(pool => pool.id !== poolId));
    
    await trackEdit({
      action: 'delete',
      entityType: 'task',
      entityId: poolId,
      reason: 'Deleted workflow pool',
    });
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Pools</p>
              <p className="text-2xl font-bold text-gray-900">{pools.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <User className="w-8 h-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Active Agents</p>
              <p className="text-2xl font-bold text-gray-900">
                {pools.reduce((sum, pool) => sum + pool.agents.filter(a => a.availability === 'available').length, 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <Activity className="w-8 h-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Tasks in Queue</p>
              <p className="text-2xl font-bold text-gray-900">
                {Object.values(metrics).reduce((sum, m) => sum + (m.totalTasks - m.completedTasks), 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <Target className="w-8 h-8 text-orange-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Avg SLA Compliance</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(Object.values(metrics).reduce((sum, m) => sum + m.slaCompliance, 0) / Object.keys(metrics).length)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pool Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pools.map(pool => {
          const poolMetrics = metrics[pool.id];
          return (
            <div key={pool.id} className="bg-white p-6 rounded-lg shadow border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{pool.name}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPoolStatusColor(pool)}`}>
                  {pool.type.toUpperCase()}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Active Agents:</span>
                  <span className="font-medium">
                    {pool.agents.filter(a => a.availability === 'available').length}/{pool.agents.length}
                  </span>
                </div>
                
                {poolMetrics && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Queue Size:</span>
                      <span className="font-medium">{poolMetrics.totalTasks - poolMetrics.completedTasks}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Avg Wait:</span>
                      <span className="font-medium">{poolMetrics.averageWaitTime}m</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">SLA Compliance:</span>
                      <span className={`font-medium ${poolMetrics.slaCompliance >= 90 ? 'text-green-600' : poolMetrics.slaCompliance >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {poolMetrics.slaCompliance}%
                      </span>
                    </div>
                  </>
                )}
              </div>
              
              <button
                onClick={() => setSelectedPool(pool)}
                className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Manage Pool
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderPools = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Workflow Pools</h2>
        <button
          onClick={() => setShowCreatePool(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Pool
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pool Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Agents
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Queue Size
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Strategy
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {pools.map(pool => {
              const poolMetrics = metrics[pool.id];
              return (
                <tr key={pool.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{pool.name}</div>
                    <div className="text-sm text-gray-500">{pool.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPoolStatusColor(pool)}`}>
                      {pool.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {pool.agents.filter(a => a.availability === 'available').length}/{pool.agents.length}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {poolMetrics ? poolMetrics.totalTasks - poolMetrics.completedTasks : 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {pool.routingStrategy.replace('_', ' ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button
                      onClick={() => setSelectedPool(pool)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deletePool(pool.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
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
          <h1 className="text-2xl font-bold text-gray-900">Workflow Pool Manager</h1>
          <p className="text-gray-600">Manage agent pools and task routing for UR-PA workflows</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'pools', label: 'Pools', icon: Users },
            { id: 'agents', label: 'Agents', icon: User },
            { id: 'metrics', label: 'Metrics', icon: TrendingUp },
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
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'pools' && renderPools()}
      {activeTab === 'agents' && (
        <div className="text-center py-12">
          <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Agent Management</h3>
          <p className="text-gray-600">Agent management interface coming soon...</p>
        </div>
      )}
      {activeTab === 'metrics' && (
        <div className="text-center py-12">
          <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Advanced Metrics</h3>
          <p className="text-gray-600">Detailed analytics and reporting coming soon...</p>
        </div>
      )}

      {/* Create Pool Modal */}
      {showCreatePool && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Pool</h3>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              createNewPool({
                name: formData.get('name') as string,
                type: formData.get('type') as any,
                description: formData.get('description') as string,
              });
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pool Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter pool name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pool Type
                  </label>
                  <select
                    name="type"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="routine">Routine</option>
                    <option value="priority">Priority</option>
                    <option value="urgent">Urgent</option>
                    <option value="escalation">Escalation</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter pool description"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowCreatePool(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Create Pool
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
