'use client';

import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Eye,
  FileText,
  Phone,
  Users,
  ArrowRight
} from 'lucide-react';

interface DashboardMetrics {
  observationRate: number;
  observationRateTarget: number;
  observationPatientsToday: number;
  observationPatientsOver48h: number;
  denialRate: number;
  denialRateByPayer: Record<string, number>;
  p2pOverturnRate: number;
  p2pOverturnByPayer: Record<string, number>;
  p2pOverturnByPA: Record<string, number>;
  appealOverturnRate: number;
  taskQueueCount: number;
  oldestTaskAge: number;
}

interface ObservationPatient {
  fin: string;
  name: string;
  admitDate: Date;
  los: number;
  status: 'planned_discharge' | 'over_48h';
  room: string;
  diagnosis: string;
}

export const AdminDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [observationPatients, setObservationPatients] = useState<ObservationPatient[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d'>('30d');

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
        oldestTaskAge: 2.3
      });

      setObservationPatients([
        {
          fin: 'KH123456',
          name: 'Smith, J.',
          admitDate: new Date('2025-07-09'),
          los: 2.1,
          status: 'planned_discharge',
          room: '2A15',
          diagnosis: 'Chest Pain'
        },
        {
          fin: 'KH123457',
          name: 'Johnson, M.',
          admitDate: new Date('2025-07-08'),
          los: 3.2,
          status: 'over_48h',
          room: '1B22',
          diagnosis: 'Syncope'
        },
        {
          fin: 'KH123458',
          name: 'Williams, R.',
          admitDate: new Date('2025-07-07'),
          los: 4.1,
          status: 'over_48h',
          room: '3C08',
          diagnosis: 'UTI'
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
    color: 'green' | 'red' | 'blue' | 'yellow' | 'purple';
    subtitle?: string;
  }> = ({ title, value, target, trend, icon, color, subtitle }) => {
    const colorClasses = {
      green: 'bg-green-50 border-green-200 text-green-800',
      red: 'bg-red-50 border-red-200 text-red-800',
      blue: 'bg-blue-50 border-blue-200 text-blue-800',
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      purple: 'bg-purple-50 border-purple-200 text-purple-800'
    };

    const iconColorClasses = {
      green: 'text-green-600',
      red: 'text-red-600',
      blue: 'text-blue-600',
      yellow: 'text-yellow-600',
      purple: 'text-purple-600'
    };

    return (
      <div className={`rounded-lg border-2 p-6 ${colorClasses[color]}`}>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg bg-white ${iconColorClasses[color]}`}>
            {icon}
          </div>
          {trend && (
            <div className="flex items-center">
              {trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : trend === 'down' ? (
                <TrendingDown className="h-4 w-4 text-red-600" />
              ) : null}
            </div>
          )}
        </div>
        
        <h3 className="text-sm font-medium mb-2">{title}</h3>
        <div className="flex items-baseline space-x-2">
          <span className="text-2xl font-bold">{value}%</span>
          {target && (
            <span className="text-sm opacity-75">
              Target: {target}%
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-xs mt-1 opacity-75">{subtitle}</p>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manoj Gurung, MD & Yayra Musabek, MD UR-PA Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Real-time metrics and patient management for Physician Advisors
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value as '24h' | '7d' | '30d')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Observation Rate"
            value={metrics?.observationRate || 0}
            target={metrics?.observationRateTarget}
            trend="neutral"
            icon={<Eye className="h-6 w-6" />}
            color="green"
            subtitle="Rolling 30-day average"
          />
          
          <MetricCard
            title="Initial Denial Rate"
            value={metrics?.denialRate || 0}
            target="12.0"
            trend="down"
            icon={<FileText className="h-6 w-6" />}
            color="blue"
            subtitle="From CM denial mart"
          />
          
          <MetricCard
            title="P2P Overturn Rate"
            value={metrics?.p2pOverturnRate || 0}
            target="60.0"
            trend="up"
            icon={<Phone className="h-6 w-6" />}
            color="purple"
            subtitle="Target ≥60%"
          />
          
          <MetricCard
            title="Appeal Overturn Rate"
            value={metrics?.appealOverturnRate || 0}
            target="70.0"
            trend="up"
            icon={<TrendingUp className="h-6 w-6" />}
            color="green"
            subtitle="From appeal service"
          />
        </div>

        {/* Observation Patients Blitz Report */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-blue-600" />
                  Observation Patients (Blitz Report)
                </h2>
                <div className="flex items-center space-x-2">
                  <span className="inline-flex items-center px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                    🟡 {metrics?.observationPatientsToday} Planned D/C Today
                  </span>
                  <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                    🔴 {metrics?.observationPatientsOver48h} &gt;48h Stay
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {observationPatients.map((patient) => (
                  <div
                    key={patient.fin}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer hover:bg-gray-50 transition-colors ${
                      patient.status === 'over_48h' 
                        ? 'border-red-200 bg-red-50' 
                        : 'border-yellow-200 bg-yellow-50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${
                        patient.status === 'over_48h' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}></div>
                      <div>
                        <div className="font-medium text-gray-900">{patient.name}</div>
                        <div className="text-sm text-gray-600">
                          {patient.fin} • Room {patient.room}
                        </div>
                        <div className="text-xs text-gray-500">{patient.diagnosis}</div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {patient.los.toFixed(1)} days
                      </div>
                      <div className="text-xs text-gray-500">
                        Admit: {patient.admitDate.toLocaleDateString()}
                      </div>
                    </div>
                    
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-4 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                View All Observation Patients →
              </button>
            </div>
          </div>

          {/* Task Queue */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-orange-600" />
                Task Queue
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Sorted by SLA (oldest first)
              </p>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl font-bold text-gray-900">
                    {metrics?.taskQueueCount}
                  </div>
                  <div className="text-sm text-gray-600">
                    Active Tasks
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-medium text-orange-600">
                    Oldest: {metrics?.oldestTaskAge} days
                  </div>
                  <div className="text-xs text-gray-500">
                    SLA Risk Alert
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-red-900">Status Denial Review</div>
                    <div className="text-xs text-red-600">KH789012 • 2.3 days old</div>
                  </div>
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-yellow-900">Level of Care Review</div>
                    <div className="text-xs text-yellow-600">KH789013 • 1.8 days old</div>
                  </div>
                  <Clock className="h-4 w-4 text-yellow-500" />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-blue-900">P2P Queue</div>
                    <div className="text-xs text-blue-600">KH789014 • 1.2 days old</div>
                  </div>
                  <Phone className="h-4 w-4 text-blue-500" />
                </div>
              </div>
              
              <button className="w-full mt-4 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                View Full Task Queue →
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* P2P Overturn by Payer */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">P2P Overturn Rate by Payer</h2>
              <p className="text-sm text-gray-600 mt-1">Target ≥60%</p>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {metrics && Object.entries(metrics.p2pOverturnByPayer).map(([payer, rate]) => (
                  <div key={payer} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{payer}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            rate >= 60 ? 'bg-green-500' : rate >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(rate, 100)}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${
                        rate >= 60 ? 'text-green-600' : rate >= 50 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {rate.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* P2P Overturn by PA */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">P2P Overturn Rate by PA</h2>
              <p className="text-sm text-gray-600 mt-1">Individual physician performance</p>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {metrics && Object.entries(metrics.p2pOverturnByPA).map(([pa, rate]) => (
                  <div key={pa} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{pa}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            rate >= 60 ? 'bg-green-500' : rate >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(rate, 100)}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${
                        rate >= 60 ? 'text-green-600' : rate >= 50 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {rate.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
