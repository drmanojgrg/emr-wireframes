import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  BarChart3, 
  Users, 
  Clock, 
  TrendingUp, 
  FileText,
  Phone,
  AlertTriangle,
  CheckCircle,
  Filter,
  Calendar
} from 'lucide-react';
import PACRM from './PACRM';
import P2PWorkflow from './P2PWorkflow';
import PAReportGenerator from './PAReportGenerator';
import { PatientSnapshotDisplay } from './PatientSnapshotDisplay';
import { PATask, PAKPIMetrics, P2PActivity, PatientSnapshot } from '@/types/pacrm';

interface PACRMDashboardProps {
  currentPhysician: string;
}

const PACRMDashboard: React.FC<PACRMDashboardProps> = ({ currentPhysician }) => {
  const [activeView, setActiveView] = useState<'dashboard' | 'tasks' | 'p2p' | 'reports' | 'snapshot'>('dashboard');
  const [tasks, setTasks] = useState<PATask[]>([]);
  const [p2pTasks, setP2PTasks] = useState<PATask[]>([]);
  const [p2pActivityLog, setP2PActivityLog] = useState<P2PActivity[]>([]);
  const [kpiMetrics, setKpiMetrics] = useState<PAKPIMetrics>({
    initialDenialRate: 3.8,
    observationRate: 10.7,
    p2pOverturnRate: 68,
    appealWinRate: 54.5,
    overallOverturnRate: 73,
    concurrentDenialCount: 15,
    averageTaskCompletionTime: 45,
    tasksCompletedToday: 12,
    tasksInQueue: 8
  });

  // Sample data for demonstration
  useEffect(() => {
    // This would typically fetch from your API
    const sampleTasks: PATask[] = [
      {
        id: 'task-001',
        patient: {
          id: 'pt-001',
          fin: '123u51243',
          mrn: 'MRN001',
          name: 'Harry St',
          dob: '1975-03-15',
          admitDate: '2025-04-05',
          billingClass: 'OBS',
          currentStatus: 'OBS',
          insurance: 'Medicare',
          los: 1.4,
          iqMcgStatus: 'MET',
          iqMcgCriteria: 'IV Antibiotics',
          diagnoses: [
            { code: 'J44.1', description: 'Pneumonia', type: 'CURRENT' }
          ],
          drg: { current: 'DRG 177' },
          isReadmission30d: false,
          problemList: ['Pneumonia'],
          payer: {
            plan: 'Medicare',
            contractFlags: []
          }
        },
        taskType: 'LEVEL_OF_CARE_REVIEW',
        dateOfQuery: '2025-07-05',
        urNotes: 'IV Abx IV pain meds times 4',
        status: 'ACTIVE',
        createdAt: '2025-07-05T08:00:00Z',
        updatedAt: '2025-07-05T08:00:00Z',
        priority: 'MEDIUM'
      },
      {
        id: 'task-002',
        patient: {
          id: 'pt-002',
          fin: 'w11231231',
          mrn: 'MRN002',
          name: 'Mejan Bon',
          dob: '1960-08-22',
          admitDate: '2025-05-05',
          billingClass: 'IP',
          currentStatus: 'IP',
          insurance: 'UHC seniors',
          los: 0.5,
          iqMcgStatus: 'NOT_MET',
          iqMcgCriteria: 'SNF placement needed',
          diagnoses: [
            { code: 'I50.9', description: 'CHF', type: 'CURRENT' }
          ],
          drg: { current: 'DRG 291' },
          isReadmission30d: false,
          problemList: ['CHF'],
          payer: {
            plan: 'UHC seniors',
            contractFlags: ['SNF eligible'],
            snfEligible: true
          }
        },
        taskType: 'LEVEL_OF_CARE_REVIEW',
        dateOfQuery: '2025-07-05',
        urNotes: 'Will likely need SNF placement',
        status: 'ACTIVE',
        createdAt: '2025-07-05T08:00:00Z',
        updatedAt: '2025-07-05T08:00:00Z',
        priority: 'HIGH'
      }
    ];

    setTasks(sampleTasks);

    // Sample P2P activity log
    const sampleP2PActivity: P2PActivity[] = [
      {
        id: '20250614-001',
        caseId: '20250614-001',
        fin: '1232134124',
        patientName: 'GT',
        denialType: 'STATUS_CONCURRENT',
        p2pRequestedDate: '2025-06-13T09:20:00Z',
        payerRep: 'BCBS MD Jones',
        outcome: 'DENIAL_OVERTURNED',
        outcomeTimestamp: '2025-06-13T14:07:00Z',
        nextStep: 'Bill as IP'
      },
      {
        id: '20250614-002',
        caseId: '20250614-002',
        fin: '1232144214',
        patientName: 'RH',
        denialType: 'STATUS_RETRO',
        p2pRequestedDate: '2025-06-12T15:42:00Z',
        payerRep: 'BCBS Dr Wikindele',
        outcome: 'DENIAL_UPHELD_ACCEPT_OBSERVATION',
        outcomeTimestamp: '2025-06-13T11:03:00Z',
        nextStep: 'Create Code 44 appeal'
      }
    ];

    setP2PActivityLog(sampleP2PActivity);
  }, []);

  const handleUpdateTask = (taskId: string, updates: Partial<PATask>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const renderKPICard = (title: string, value: string | number, icon: React.ReactNode, trend?: 'up' | 'down' | 'stable', color: string = 'blue') => {
    const colorClasses = {
      blue: 'border-l-blue-500 bg-blue-50',
      green: 'border-l-green-500 bg-green-50',
      orange: 'border-l-orange-500 bg-orange-50',
      red: 'border-l-red-500 bg-red-50',
      purple: 'border-l-purple-500 bg-purple-50'
    };

    return (
      <div className={`bg-white rounded-lg border-l-4 ${colorClasses[color as keyof typeof colorClasses]} shadow-sm p-6`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
          <div className="text-gray-400">
            {icon}
          </div>
        </div>
        {trend && (
          <div className={`flex items-center mt-2 text-xs ${
            trend === 'up' ? 'text-green-600' : 
            trend === 'down' ? 'text-red-600' : 'text-gray-600'
          }`}>
            <TrendingUp className={`h-3 w-3 mr-1 ${trend === 'down' ? 'transform rotate-180' : ''}`} />
            {trend === 'up' ? 'Trending up' : trend === 'down' ? 'Trending down' : 'Stable'}
          </div>
        )}
      </div>
    );
  };

  const renderDashboard = () => {
    return (
      <div className="space-y-6">
        {/* KPI Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderKPICard(
            'Tasks in Queue',
            kpiMetrics.tasksInQueue,
            <Activity className="h-8 w-8" />,
            'stable',
            'blue'
          )}
          {renderKPICard(
            'Completed Today',
            kpiMetrics.tasksCompletedToday,
            <CheckCircle className="h-8 w-8" />,
            'up',
            'green'
          )}
          {renderKPICard(
            'P2P Overturn Rate',
            `${kpiMetrics.p2pOverturnRate}%`,
            <Phone className="h-8 w-8" />,
            'up',
            'orange'
          )}
          {renderKPICard(
            'Avg Task Time',
            `${kpiMetrics.averageTaskCompletionTime}min`,
            <Clock className="h-8 w-8" />,
            'down',
            'purple'
          )}
        </div>

        {/* Secondary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {renderKPICard(
            'Initial Denial Rate',
            `${kpiMetrics.initialDenialRate}%`,
            <AlertTriangle className="h-6 w-6" />,
            'down',
            'green'
          )}
          {renderKPICard(
            'Observation Rate',
            `${kpiMetrics.observationRate}%`,
            <BarChart3 className="h-6 w-6" />,
            'stable',
            'blue'
          )}
          {renderKPICard(
            'Overall Overturn Rate',
            `${kpiMetrics.overallOverturnRate}%`,
            <TrendingUp className="h-6 w-6" />,
            'up',
            'green'
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => setActiveView('tasks')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <FileText className="h-8 w-8 text-blue-600 mb-2" />
              <div className="font-medium text-gray-900">Review Tasks</div>
              <div className="text-sm text-gray-500">{tasks.filter(t => t.status === 'ACTIVE').length} active tasks</div>
            </button>
            
            <button
              onClick={() => setActiveView('p2p')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <Phone className="h-8 w-8 text-orange-600 mb-2" />
              <div className="font-medium text-gray-900">P2P Queue</div>
              <div className="text-sm text-gray-500">{p2pTasks.length} P2P pending</div>
            </button>
            
            <button
              onClick={() => setActiveView('reports')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <BarChart3 className="h-8 w-8 text-purple-600 mb-2" />
              <div className="font-medium text-gray-900">Generate Reports</div>
              <div className="text-sm text-gray-500">Daily, weekly, monthly</div>
            </button>
            
            <button
              onClick={() => setActiveView('snapshot')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <Users className="h-8 w-8 text-green-600 mb-2" />
              <div className="font-medium text-gray-900">Patient Snapshots</div>
              <div className="text-sm text-gray-500">Detailed patient views</div>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent P2P Activity</h3>
          <div className="space-y-3">
            {p2pActivityLog.slice(0, 3).map(activity => (
              <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.outcome.includes('OVERTURNED') ? 'bg-green-500' :
                    activity.outcome.includes('UPHELD') ? 'bg-red-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <div className="font-medium text-gray-900">{activity.patientName}</div>
                    <div className="text-sm text-gray-600">{activity.denialType} - {activity.payerRep}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(activity.outcomeTimestamp).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderNavigation = () => {
    const navItems = [
      { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
      { id: 'tasks', name: 'Task Management', icon: FileText },
      { id: 'p2p', name: 'P2P Workflow', icon: Phone },
      { id: 'reports', name: 'Reports', icon: Activity },
      { id: 'snapshot', name: 'Patient Snapshots', icon: Users }
    ];

    return (
      <nav className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 mb-6">
        <div className="flex space-x-1">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as any)}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeView === item.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {item.name}
              </button>
            );
          })}
        </div>
      </nav>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">PA CRM Dashboard</h1>
              <p className="text-gray-600 mt-1">Physician Advisor: {currentPhysician}</p>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {renderNavigation()}

        {/* Content */}
        {activeView === 'dashboard' && renderDashboard()}
        {activeView === 'tasks' && (
          <PACRM 
            initialTasks={tasks} 
            currentPhysician={currentPhysician}
          />
        )}
        {activeView === 'p2p' && (
          <P2PWorkflow 
            p2pTasks={p2pTasks}
            p2pActivityLog={p2pActivityLog}
            onUpdateTask={handleUpdateTask}
            currentPhysician={currentPhysician}
          />
        )}
        {activeView === 'reports' && (
          <PAReportGenerator 
            tasks={tasks}
            physicians={['Manoj Gurung, MD', 'Ahmad Muammar, MD', 'Pooja Verma, MD', 'Yayra Musabek, MD']}
            currentPhysician={currentPhysician}
          />
        )}
        {activeView === 'snapshot' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Patient Snapshot Example</h2>
            <div className="text-sm text-gray-600 mb-4">
              This is a comprehensive patient view showing all relevant information for PA decision-making.
            </div>
            {/* Patient Snapshot would be rendered here with real patient data */}
            <div className="bg-gray-50 rounded-lg p-8 text-center text-gray-500">
              <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Select a patient from the task list to view their detailed snapshot.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PACRMDashboard;
