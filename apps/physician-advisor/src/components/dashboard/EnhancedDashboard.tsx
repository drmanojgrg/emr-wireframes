'use client';

import React, { useState, useEffect } from 'react';
import { DashboardMetrics, ObservationPatient, TaskAlert } from '@/types/metrics';
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Eye,
  Phone,
  Users,
  Calendar,
  ArrowRight,
  Bell,
  Building2,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  Filter,
  Search,
  BarChart3
} from 'lucide-react';

export const EnhancedDashboard: React.FC<{ 
  physicianId: string;
  onPatientSelect?: (patientFin: string) => void;
}> = ({ onPatientSelect }) => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [observationPatients, setObservationPatients] = useState<ObservationPatient[]>([]);
  const [alerts, setAlerts] = useState<TaskAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d'>('30d');
  const [activeView, setActiveView] = useState<'overview' | 'patients' | 'workflow' | 'analytics'>('overview');

  // Mock data - replace with Firebase queries
  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        observationRate: 19.3,
        observationRateTarget: 20.0,
        observationPatientsToday: 12,
        observationPatientsOver48h: 4,
        denialRate: 10.3,
        denialRateByPayer: {
          'Medicare': 8.2,
          'Medicaid': 15.1,
          'BCBS': 9.8,
          'UHC': 12.4,
          'Aetna': 11.7
        },
        p2pOverturnRate: 56.8,
        p2pOverturnByPayer: {
          'Medicare': 62.3,
          'Medicaid': 48.9,
          'BCBS': 58.7,
          'UHC': 52.1,
          'Aetna': 61.4
        },
        p2pOverturnByPA: {
          'Dr. Manoj Gurung': 61.2,
          'Dr. Yayra Musabek': 54.3
        },
        appealOverturnRate: 73.5,
        taskQueueCount: 18,
        oldestTaskAge: 2.3,
        caseMixIndex: 1.42,
        avgLOS: 4.8,
        gmLOS: 4.2,
        totalPatients: 189,
        dischargedToday: 23,
        admissionsToday: 18
      });

      setObservationPatients([
        {
          fin: 'KH123456',
          name: 'Smith, J.',
          admitDate: new Date('2025-07-09'),
          los: 2.1,
          status: 'planned_discharge',
          room: '2A15',
          diagnosis: 'Chest Pain',
          payer: 'Medicare',
          pa: 'Dr. Gurung'
        },
        {
          fin: 'KH123457',
          name: 'Johnson, M.',
          admitDate: new Date('2025-07-08'),
          los: 3.2,
          status: 'over_48h',
          room: '1B22',
          diagnosis: 'Syncope',
          payer: 'BCBS'
        },
        {
          fin: 'KH123458',
          name: 'Williams, R.',
          admitDate: new Date('2025-07-07'),
          los: 4.1,
          status: 'needs_review',
          room: '3C08',
          diagnosis: 'UTI',
          payer: 'UHC',
          pa: 'Dr. Musabek'
        }
      ]);

      setAlerts([
        {
          id: 'alert-1',
          type: 'sla_risk',
          message: 'Patient KH123459 review due in 2 hours',
          severity: 'high',
          patientFin: 'KH123459',
          dueDate: new Date(Date.now() + 2 * 60 * 60 * 1000),
          createdAt: new Date()
        },
        {
          id: 'alert-2',
          type: 'p2p_urgent',
          message: 'P2P scheduled for KH123460 in 30 minutes',
          severity: 'critical',
          patientFin: 'KH123460',
          dueDate: new Date(Date.now() + 30 * 60 * 1000),
          createdAt: new Date()
        },
        {
          id: 'alert-3',
          type: 'denial_review',
          message: 'Denial overturn opportunity for KH123461',
          severity: 'medium',
          patientFin: 'KH123461',
          createdAt: new Date()
        }
      ]);

      setLoading(false);
    };

    loadDashboardData();
  }, [selectedTimeframe]);

  const MetricCard: React.FC<{
    title: string;
    value: string | number;
    target?: string | number;
    trend?: 'up' | 'down' | 'neutral';
    icon: React.ReactNode;
    color: 'green' | 'red' | 'blue' | 'yellow' | 'purple' | 'gray';
    subtitle?: string;
    onClick?: () => void;
  }> = ({ title, value, target, trend, icon, color, subtitle, onClick }) => {
    const colorClasses = {
      green: 'bg-green-50 border-green-200 text-green-800 hover:bg-green-100',
      red: 'bg-red-50 border-red-200 text-red-800 hover:bg-red-100',
      blue: 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100',
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800 hover:bg-yellow-100',
      purple: 'bg-purple-50 border-purple-200 text-purple-800 hover:bg-purple-100',
      gray: 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100'
    };

    const iconColorClasses = {
      green: 'text-green-600',
      red: 'text-red-600',
      blue: 'text-blue-600',
      yellow: 'text-yellow-600',
      purple: 'text-purple-600',
      gray: 'text-gray-600'
    };

    return (
      <div 
        className={`rounded-lg border-2 p-6 transition-colors ${colorClasses[color]} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-white ${iconColorClasses[color]}`}>
              {icon}
            </div>
            <div>
              <h3 className="text-sm font-medium">{title}</h3>
              <div className="text-2xl font-bold mt-1">
                {typeof value === 'number' ? value.toFixed(1) : value}
                {target && (
                  <span className="text-sm font-normal ml-2">
                    / {typeof target === 'number' ? target.toFixed(1) : target}
                  </span>
                )}
              </div>
              {subtitle && <p className="text-xs mt-1 opacity-80">{subtitle}</p>}
            </div>
          </div>
          {trend && (
            <div className="flex items-center space-x-1">
              {trend === 'up' && <TrendingUp className="w-4 h-4" />}
              {trend === 'down' && <TrendingDown className="w-4 h-4" />}
              {trend === 'neutral' && <ArrowRight className="w-4 h-4" />}
            </div>
          )}
        </div>
      </div>
    );
  };

  const AlertPanel: React.FC = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Smart Alerts</h3>
        <Bell className="w-5 h-5 text-gray-500" />
      </div>
      <div className="space-y-3">
        {alerts.map(alert => (
          <div 
            key={alert.id} 
            className={`p-3 rounded-lg border-l-4 ${
              alert.severity === 'critical' ? 'border-red-500 bg-red-50' :
              alert.severity === 'high' ? 'border-orange-500 bg-orange-50' :
              alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-50' :
              'border-blue-500 bg-blue-50'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                <p className="text-xs text-gray-600 mt-1">
                  {alert.patientFin && `Patient: ${alert.patientFin}`}
                  {alert.dueDate && ` • Due: ${alert.dueDate.toLocaleTimeString()}`}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {alert.severity === 'critical' && <AlertCircle className="w-4 h-4 text-red-500" />}
                {alert.severity === 'high' && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                <button className="text-xs text-blue-600 hover:text-blue-800">View</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const PatientListWidget: React.FC = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Observation Patients</h3>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <Search className="w-4 h-4 text-gray-500" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">LOS</th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PA</th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {observationPatients.map((patient, index) => (
              <tr key={patient.fin} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-3 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                    <div className="text-sm text-gray-500">{patient.fin}</div>
                    <div className="text-xs text-gray-400">{patient.diagnosis}</div>
                  </div>
                </td>
                <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{patient.room}</td>
                <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{patient.los.toFixed(1)}d</td>
                <td className="px-3 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    patient.status === 'over_48h' ? 'bg-red-100 text-red-800' :
                    patient.status === 'needs_review' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {patient.status === 'over_48h' ? 'Over 48h' :
                     patient.status === 'needs_review' ? 'Needs Review' :
                     'Planned DC'}
                  </span>
                </td>
                <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                  {patient.pa || 'Unassigned'}
                </td>
                <td className="px-3 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    className="text-blue-600 hover:text-blue-900 mr-2"
                    onClick={() => onPatientSelect?.(patient.fin)}
                  >
                    Review
                  </button>
                  <button className="text-gray-600 hover:text-gray-900">Notes</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const WorkflowRail: React.FC = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Workflow Actions</h3>
        <RefreshCw className="w-4 h-4 text-gray-500" />
      </div>
      <div className="space-y-3">
        <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
          <CheckCircle className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Review Completed</p>
            <p className="text-xs text-gray-600">KH123456 - Chest Pain</p>
          </div>
          <button className="text-xs text-blue-600 hover:text-blue-800">View</button>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
          <Clock className="w-5 h-5 text-yellow-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Pending P2P</p>
            <p className="text-xs text-gray-600">KH123457 - Syncope</p>
          </div>
          <button className="text-xs text-yellow-600 hover:text-yellow-800">Schedule</button>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
          <XCircle className="w-5 h-5 text-red-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Denial Issued</p>
            <p className="text-xs text-gray-600">KH123458 - UTI</p>
          </div>
          <button className="text-xs text-red-600 hover:text-red-800">Appeal</button>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-900">UR-PA Dashboard</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveView('overview')}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                activeView === 'overview' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveView('patients')}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                activeView === 'patients' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Patients
            </button>
            <button
              onClick={() => setActiveView('workflow')}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                activeView === 'workflow' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Workflow
            </button>
            <button
              onClick={() => setActiveView('analytics')}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                activeView === 'analytics' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Analytics
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <select 
            value={selectedTimeframe} 
            onChange={(e) => setSelectedTimeframe(e.target.value as '24h' | '7d' | '30d')}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
            Refresh
          </button>
        </div>
      </div>

      {/* Main Content */}
      {activeView === 'overview' && (
        <>
          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Observation Rate"
              value={`${metrics?.observationRate}%`}
              target={`${metrics?.observationRateTarget}%`}
              trend={metrics && metrics.observationRate < metrics.observationRateTarget ? 'down' : 'up'}
              icon={<Eye className="w-5 h-5" />}
              color={metrics && metrics.observationRate < metrics.observationRateTarget ? 'green' : 'red'}
              subtitle={`${metrics?.observationPatientsToday} patients today`}
            />
            <MetricCard
              title="Denial Rate"
              value={`${metrics?.denialRate}%`}
              trend="down"
              icon={<XCircle className="w-5 h-5" />}
              color="red"
              subtitle="Target: <12%"
            />
            <MetricCard
              title="P2P Overturn Rate"
              value={`${metrics?.p2pOverturnRate}%`}
              trend="up"
              icon={<Phone className="w-5 h-5" />}
              color="green"
              subtitle="Target: >50%"
            />
            <MetricCard
              title="Task Queue"
              value={metrics?.taskQueueCount || 0}
              icon={<Clock className="w-5 h-5" />}
              color="blue"
              subtitle={`Oldest: ${metrics?.oldestTaskAge}d`}
            />
          </div>

          {/* Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <MetricCard
              title="Case Mix Index"
              value={metrics?.caseMixIndex || 0}
              icon={<BarChart3 className="w-5 h-5" />}
              color="purple"
              subtitle="Hospital avg: 1.35"
            />
            <MetricCard
              title="Avg LOS"
              value={`${metrics?.avgLOS}d`}
              icon={<Calendar className="w-5 h-5" />}
              color="blue"
              subtitle={`GM: ${metrics?.gmLOS}d`}
            />
            <MetricCard
              title="Total Patients"
              value={metrics?.totalPatients || 0}
              icon={<Users className="w-5 h-5" />}
              color="gray"
              subtitle="Current census"
            />
            <MetricCard
              title="Discharges"
              value={metrics?.dischargedToday || 0}
              icon={<ArrowRight className="w-5 h-5" />}
              color="green"
              subtitle="Today"
            />
            <MetricCard
              title="Admissions"
              value={metrics?.admissionsToday || 0}
              icon={<Building2 className="w-5 h-5" />}
              color="blue"
              subtitle="Today"
            />
          </div>

          {/* Alerts and Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AlertPanel />
            <WorkflowRail />
          </div>
        </>
      )}

      {activeView === 'patients' && (
        <PatientListWidget />
      )}

      {activeView === 'workflow' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Workflow Management</h3>
          <p className="text-gray-600">Workflow management interface coming soon...</p>
        </div>
      )}

      {activeView === 'analytics' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Analytics Dashboard</h3>
          <p className="text-gray-600">Advanced analytics and reporting coming soon...</p>
        </div>
      )}
    </div>
  );
};

export default EnhancedDashboard;
