import React, { useState, useEffect } from 'react';
import { TrendingDown, Clock, Phone, FileText, CheckCircle, AlertTriangle } from 'lucide-react';

interface DashboardMetrics {
  observationRate: number;
  observationRateTarget: number;
  observationPatients: {
    total: number;
    planedDischargeToday: number;
    expectedStayOver48h: number;
  };
  denialRate: {
    overall: number;
    byPayer: Record<string, number>;
  };
  p2pOverturnRate: {
    overall: number;
    byPayer: Record<string, number>;
    byPA: Record<string, number>;
    target: number;
  };
  appealOverturnRate: {
    overall: number;
    target: number;
  };
  taskQueue: {
    total: number;
    overdue: number;
    dueToday: number;
  };
}

interface ObservationPatient {
  fin: string;
  mrn: string;
  name: string;
  los: number;
  status: 'PLANNED_DISCHARGE' | 'EXTENDED_STAY';
  payer: string;
  room: string;
}

interface TaskQueueItem {
  id: string;
  fin: string;
  patientName: string;
  taskType: string;
  assignedTo: string;
  dueDate: Date;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  slaHours: number;
  hoursRemaining: number;
}

export const ComprehensiveDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [observationPatients, setObservationPatients] = useState<ObservationPatient[]>([]);
  const [taskQueue, setTaskQueue] = useState<TaskQueueItem[]>([]);
  const [selectedView, setSelectedView] = useState<'overview' | 'obs-patients' | 'task-queue'>('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading dashboard data
    const loadDashboardData = async () => {
      setLoading(true);
      
      // Mock data - in production, this would come from Firebase/API
      const mockMetrics: DashboardMetrics = {
        observationRate: 18.5,
        observationRateTarget: 23,
        observationPatients: {
          total: 23,
          planedDischargeToday: 8,
          expectedStayOver48h: 5
        },
        denialRate: {
          overall: 12.3,
          byPayer: {
            'BCBS': 10.2,
            'UHC': 14.8,
            'Aetna': 11.5,
            'Medicare': 8.9,
            'Medicaid': 16.2
          }
        },
        p2pOverturnRate: {
          overall: 62.5,
          byPayer: {
            'BCBS': 58.3,
            'UHC': 67.2,
            'Aetna': 61.8,
            'Medicare': 55.4,
            'Medicaid': 72.1
          },
          byPA: {
            'Dr. Manoj Gurung': 65.2,
            'Dr. Yayra Musabek': 59.8
          },
          target: 60
        },
        appealOverturnRate: {
          overall: 74.2,
          target: 70
        },
        taskQueue: {
          total: 47,
          overdue: 3,
          dueToday: 12
        }
      };

      const mockObsPatients: ObservationPatient[] = [
        { fin: 'KH123456', mrn: '789012', name: 'Johnson, Sarah', los: 1, status: 'PLANNED_DISCHARGE', payer: 'BCBS', room: '2A15' },
        { fin: 'KH123457', mrn: '789013', name: 'Williams, Robert', los: 2, status: 'EXTENDED_STAY', payer: 'Medicare', room: '3B22' },
        { fin: 'KH123458', mrn: '789014', name: 'Brown, Maria', los: 3, status: 'EXTENDED_STAY', payer: 'UHC', room: '1C08' }
      ];

      const mockTaskQueue: TaskQueueItem[] = [
        {
          id: 'task-001',
          fin: 'KH123456',
          patientName: 'Johnson, Sarah',
          taskType: 'STATUS_DENIAL_REVIEW',
          assignedTo: 'Dr. Manoj Gurung',
          dueDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          priority: 'HIGH',
          slaHours: 24,
          hoursRemaining: -2
        },
        {
          id: 'task-002',
          fin: 'KH123457',
          patientName: 'Williams, Robert',
          taskType: 'LEVEL_OF_CARE_REVIEW',
          assignedTo: 'Dr. Yayra Musabek',
          dueDate: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
          priority: 'MEDIUM',
          slaHours: 24,
          hoursRemaining: 4
        }
      ];

      setMetrics(mockMetrics);
      setObservationPatients(mockObsPatients);
      setTaskQueue(mockTaskQueue);
      setLoading(false);
    };

    loadDashboardData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PLANNED_DISCHARGE': return 'text-yellow-600 bg-yellow-100';
      case 'EXTENDED_STAY': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-600 bg-red-100';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100';
      case 'LOW': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manoj Gurung, MD & Yayra Musabek, MD - PA Dashboard</h1>
          <p className="text-gray-600 mt-2">Physician Advisor Utilization Review & Revenue Cycle Management</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setSelectedView('overview')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedView === 'overview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setSelectedView('obs-patients')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedView === 'obs-patients'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Observation Patients ({metrics?.observationPatients.total})
              </button>
              <button
                onClick={() => setSelectedView('task-queue')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedView === 'task-queue'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Task Queue ({metrics?.taskQueue.total})
              </button>
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {selectedView === 'overview' && metrics && (
          <div className="space-y-6">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Observation Rate */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Observation Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.observationRate}%</p>
                    <p className="text-sm text-gray-500">Target: &lt;{metrics.observationRateTarget}%</p>
                  </div>
                  <div className={`p-3 rounded-full ${metrics.observationRate < metrics.observationRateTarget ? 'bg-green-100' : 'bg-red-100'}`}>
                    {metrics.observationRate < metrics.observationRateTarget ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-6 w-6 text-red-600" />
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <span className="text-yellow-600 mr-1">🟡</span>
                    <span className="text-gray-600">{metrics.observationPatients.planedDischargeToday} planned discharge today</span>
                  </div>
                  <div className="flex items-center text-sm mt-1">
                    <span className="text-red-600 mr-1">🔴</span>
                    <span className="text-gray-600">{metrics.observationPatients.expectedStayOver48h} expected stay &gt;48h</span>
                  </div>
                </div>
              </div>

              {/* Initial Denial Rate */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Initial Denial Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.denialRate.overall}%</p>
                    <p className="text-sm text-gray-500">Rolling 30-day</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-100">
                    <TrendingDown className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-xs text-gray-500">Top Payers:</div>
                  <div className="text-sm">
                    <div className="flex justify-between">
                      <span>Medicaid</span>
                      <span className="font-medium">{metrics.denialRate.byPayer['Medicaid']}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>UHC</span>
                      <span className="font-medium">{metrics.denialRate.byPayer['UHC']}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* P2P Overturn Rate */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">P2P Overturn %</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.p2pOverturnRate.overall}%</p>
                    <p className="text-sm text-gray-500">Target: ≥{metrics.p2pOverturnRate.target}%</p>
                  </div>
                  <div className={`p-3 rounded-full ${metrics.p2pOverturnRate.overall >= metrics.p2pOverturnRate.target ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-xs text-gray-500">By PA:</div>
                  <div className="text-sm">
                    {Object.entries(metrics.p2pOverturnRate.byPA).map(([pa, rate]) => (
                      <div key={pa} className="flex justify-between">
                        <span className="truncate">{pa.replace('Dr. ', '')}</span>
                        <span className="font-medium">{rate}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Appeal Overturn Rate */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Appeal Overturn %</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.appealOverturnRate.overall}%</p>
                    <p className="text-sm text-gray-500">Target: ≥{metrics.appealOverturnRate.target}%</p>
                  </div>
                  <div className={`p-3 rounded-full ${metrics.appealOverturnRate.overall >= metrics.appealOverturnRate.target ? 'bg-green-100' : 'bg-red-100'}`}>
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Task Queue Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Task Queue Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{metrics.taskQueue.total}</div>
                  <div className="text-sm text-gray-600">Total Tasks</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{metrics.taskQueue.overdue}</div>
                  <div className="text-sm text-gray-600">Overdue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{metrics.taskQueue.dueToday}</div>
                  <div className="text-sm text-gray-600">Due Today</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Observation Patients Tab */}
        {selectedView === 'obs-patients' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Observation Patients</h3>
              <p className="text-sm text-gray-600 mt-1">
                🟡 = Planned discharge today • 🔴 = Expected stay &gt;48h
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      FIN
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Room
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      LOS
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {observationPatients.map((patient) => (
                    <tr key={patient.fin} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="mr-2">
                            {patient.status === 'PLANNED_DISCHARGE' ? '🟡' : '🔴'}
                          </span>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                            <div className="text-sm text-gray-500">MRN: {patient.mrn}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {patient.fin}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {patient.room}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {patient.los} days
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {patient.payer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(patient.status)}`}>
                          {patient.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Task Queue Tab */}
        {selectedView === 'task-queue' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Task Queue</h3>
              <p className="text-sm text-gray-600 mt-1">Sorted by SLA (oldest first)</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Task Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Assigned To
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      SLA Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {taskQueue.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{task.patientName}</div>
                          <div className="text-sm text-gray-500">FIN: {task.fin}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {task.taskType.replace(/_/g, ' ')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {task.assignedTo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className={`flex items-center ${task.hoursRemaining < 0 ? 'text-red-600' : task.hoursRemaining < 4 ? 'text-yellow-600' : 'text-green-600'}`}>
                          <Clock className="h-4 w-4 mr-1" />
                          {task.hoursRemaining < 0 ? 
                            `${Math.abs(task.hoursRemaining)}h overdue` : 
                            `${task.hoursRemaining}h remaining`
                          }
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                          View
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          Complete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
