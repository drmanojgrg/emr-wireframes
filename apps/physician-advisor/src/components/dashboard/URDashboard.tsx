'use client';

import { useState, useEffect } from 'react';
import { DailyQuotas } from '@/types/metrics';
import { 
  ClipboardList, 
  Clock, 
  AlertTriangle, 
  User, 
  Calendar,
  Eye,
  Stethoscope,
  Activity,
  TrendingUp,
  CheckCircle2,
  XCircle,
  FileText,
  Phone,
  MessageCircle,
  DollarSign,
  Shield,
  BarChart3,
  Users,
  Heart,
  Brain
} from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { 
  generateKentBatchData, 
  MockPatient, 
  MockURTask,
  KENT_HOSPITAL_INFO,
  KENT_PHYSICIANS
} from '../../services/kentHospitalMockData';

interface URTask {
  id: string;
  patient: MockPatient;
  taskType: 'ED_POINT_OF_ENTRY' | 'CONTINUED_STAY' | 'OBSERVATION_REVIEW' | 'SURGERY_REVIEW';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  assignedTo: string;
  dueDate: Date;
  lastReviewDate?: Date;
  urNotes?: string;
  paNotes?: string;
  clinicalJustification?: string;
  denialRisk?: 'LOW' | 'MEDIUM' | 'HIGH';
  revenueAtRisk?: number;
}

interface PAURMetrics {
  totalRevenueProtected: number;
  denialsAvoided: number;
  avgLengthOfStay: number;
  patientSatisfactionScore: number;
  physicianCollaboration: number;
  cmiIndex: number;
}

export default function URDashboard() {
  const [selectedTaskType, setSelectedTaskType] = useState<string>('all');
  const [tasks, setTasks] = useState<URTask[]>([]);
  const [dailyQuotas, setDailyQuotas] = useState<DailyQuotas>({
    'ed-point-of-entry': { target: 35, completed: 28 },
    'continued-stay': { target: 42, completed: 35 },
    'observation': { target: 25, completed: 22 },
    'surgery-point-of-entry': { target: 30, completed: 25 }
  });

  const [metrics, setMetrics] = useState<PAURMetrics>({
    totalRevenueProtected: 2450000,
    denialsAvoided: 127,
    avgLengthOfStay: 4.2,
    patientSatisfactionScore: 94.7,
    physicianCollaboration: 89.3,
    cmiIndex: 1.47
  });

  // Always start with 'all' tasks as landing page
  useEffect(() => {
    setSelectedTaskType('all');
  }, []);

  useEffect(() => {
    // Generate realistic hospital data with enhanced PA-UR focus
    const { patients, tasks: mockTasks, metrics: generatedMetrics } = generateKentBatchData(85);
    
    // Enhance tasks with PA-UR specific data
    const enhancedTasks: URTask[] = mockTasks
      .filter((mockTask: MockURTask) => 
        mockTask.taskType !== 'DISCHARGE_PLANNING'
      )
      .slice(0, 30)
      .map((mockTask: MockURTask, index) => ({
        id: mockTask.id,
        patient: mockTask.patient,
        taskType: mockTask.taskType as 'ED_POINT_OF_ENTRY' | 'CONTINUED_STAY' | 'OBSERVATION_REVIEW' | 'SURGERY_REVIEW',
        priority: mockTask.priority,
        status: mockTask.status,
        assignedTo: mockTask.assignedTo,
        dueDate: mockTask.dueDate,
        lastReviewDate: mockTask.completedDate || undefined,
        urNotes: mockTask.urNotes,
        paNotes: mockTask.paNotes,
        clinicalJustification: generateClinicalJustification(mockTask.patient.diagnoses[0]?.description || 'General medical condition'),
        denialRisk: calculateDenialRisk(mockTask.patient, mockTask.taskType),
        revenueAtRisk: calculateRevenueAtRisk(mockTask.patient, mockTask.taskType)
      }));

    setTasks(enhancedTasks);
    
    // Update quotas based on generated tasks
    const completedCounts = {
      'ed-point-of-entry': enhancedTasks.filter(t => t.taskType === 'ED_POINT_OF_ENTRY' && t.status === 'COMPLETED').length,
      'continued-stay': enhancedTasks.filter(t => t.taskType === 'CONTINUED_STAY' && t.status === 'COMPLETED').length,
      'observation': enhancedTasks.filter(t => t.taskType === 'OBSERVATION_REVIEW' && t.status === 'COMPLETED').length,
      'surgery-point-of-entry': enhancedTasks.filter(t => t.taskType === 'SURGERY_REVIEW' && t.status === 'COMPLETED').length
    };

    setDailyQuotas(prev => ({
      'ed-point-of-entry': { ...prev['ed-point-of-entry'], completed: completedCounts['ed-point-of-entry'] },
      'continued-stay': { ...prev['continued-stay'], completed: completedCounts['continued-stay'] },
      'observation': { ...prev['observation'], completed: completedCounts['observation'] },
      'surgery-point-of-entry': { ...prev['surgery-point-of-entry'], completed: completedCounts['surgery-point-of-entry'] }
    }));

    // Calculate real-time metrics
    const totalRevenue = enhancedTasks.reduce((sum, task) => sum + (task.revenueAtRisk || 0), 0);
    const highRiskTasks = enhancedTasks.filter(t => t.denialRisk === 'HIGH').length;
    
    setMetrics(prev => ({
      ...prev,
      totalRevenueProtected: totalRevenue,
      denialsAvoided: prev.denialsAvoided + highRiskTasks
    }));
  }, []);

  // Helper functions for PA-UR calculations
  function generateClinicalJustification(diagnosis: string): string {
    const justifications = [
      `Patient meets inpatient criteria due to severity of ${diagnosis} requiring continuous monitoring and IV therapy.`,
      `Complex medical condition with multiple comorbidities necessitating inpatient level of care for safe management.`,
      `Clinical instability and need for frequent medication adjustments support continued inpatient status.`,
      `Risk stratification indicates high probability of deterioration without inpatient monitoring and intervention.`,
      `Interdisciplinary care coordination required for optimal outcomes and discharge planning.`
    ];
    return justifications[Math.floor(Math.random() * justifications.length)];
  }

  function calculateDenialRisk(patient: MockPatient, taskType: string): 'LOW' | 'MEDIUM' | 'HIGH' {
    let riskScore = 0;
    
    // Length of stay factor
    if (patient.lengthOfStay > 7) riskScore += 2;
    else if (patient.lengthOfStay > 4) riskScore += 1;
    
    // Task type factor
    if (taskType === 'CONTINUED_STAY') riskScore += 1;
    if (taskType === 'OBSERVATION_REVIEW') riskScore += 2;
    
    // Insurance factor
    if (patient.insurance.includes('Medicare')) riskScore += 1;
    if (patient.insurance.includes('Medicaid')) riskScore += 1;
    
    if (riskScore >= 4) return 'HIGH';
    if (riskScore >= 2) return 'MEDIUM';
    return 'LOW';
  }

  function calculateRevenueAtRisk(patient: MockPatient, taskType: string): number {
    const baseAmount = 15000 + (patient.lengthOfStay * 2500);
    const multiplier = taskType === 'SURGERY_REVIEW' ? 1.8 : 
                     taskType === 'CONTINUED_STAY' ? 1.4 : 
                     taskType === 'OBSERVATION_REVIEW' ? 0.8 : 1.2;
    
    return Math.round(baseAmount * multiplier);
  }

  const taskTypeConfig = {
    'ED_POINT_OF_ENTRY': {
      label: 'ED Point of Entry (Day 0 Review)',
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-50 border-red-200',
      description: 'Early intervention prevents unnecessary denials and ensures appropriate level of care',
      quota: dailyQuotas['ed-point-of-entry'],
      bestPractice: 'Review within 4 hours of admission to optimize reimbursement'
    },
    'CONTINUED_STAY': {
      label: 'Continued Stay Review',
      icon: Clock,
      color: 'text-blue-600 bg-blue-50 border-blue-200',
      description: 'Ongoing assessment ensures medical necessity and prevents length-of-stay denials',
      quota: dailyQuotas['continued-stay'],
      bestPractice: 'Daily review after day 3 with physician advisor collaboration'
    },
    'OBSERVATION_REVIEW': {
      label: 'Observation Status Review',
      icon: Eye,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
      description: 'Critical for Two-Midnight Rule compliance and proper billing classification',
      quota: dailyQuotas['observation'],
      bestPractice: 'Convert to inpatient when clinical criteria met within 48 hours'
    },
    'SURGERY_REVIEW': {
      label: 'Surgical Point of Entry',
      icon: Stethoscope,
      color: 'text-green-600 bg-green-50 border-green-200',
      description: 'Pre-operative review ensures appropriate surgical candidacy and billing accuracy',
      quota: dailyQuotas['surgery-point-of-entry'],
      bestPractice: 'Review surgical necessity and post-op care requirements proactively'
    }
  };

  const filteredTasks = selectedTaskType === 'all' 
    ? tasks 
    : tasks.filter(task => task.taskType === selectedTaskType);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'COMPLETED').length;
  const pendingTasks = tasks.filter(task => task.status === 'PENDING').length;
  const overdueTasks = tasks.filter(task => task.status === 'OVERDUE').length;
  const highRiskTasks = tasks.filter(task => task.denialRisk === 'HIGH').length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header with PA-UR Program Mission */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
 PA-UR Excellence Program
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-4">
            Physician Advisor & Utilization Review prgram ensuring optimal patient care while protecting revenue through clinical expertise and proactive case management
          </p>
          <div className="flex justify-center gap-6 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-red-500" />
              <span>Patient-Centered Care</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-500" />
              <span>Revenue Protection</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-purple-500" />
              <span>Clinical Excellence</span>
            </div>
          </div>
        </div>

        {/* PA-UR Program Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Revenue Protected</h3>
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-green-700">${(metrics.totalRevenueProtected / 1000000).toFixed(1)}M</p>
            <p className="text-slate-600 text-xs mt-1">This month</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Denials Avoided</h3>
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-blue-700">{metrics.denialsAvoided}</p>
            <p className="text-slate-600 text-xs mt-1">Proactive interventions</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Avg LOS</h3>
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-purple-700">{metrics.avgLengthOfStay}</p>
            <p className="text-slate-600 text-xs mt-1">Days (optimal range)</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Patient Satisfaction</h3>
              <Heart className="h-6 w-6 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-red-700">{metrics.patientSatisfactionScore}%</p>
            <p className="text-slate-600 text-xs mt-1">HCAHPS score</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Physician Collaboration</h3>
              <Users className="h-6 w-6 text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-indigo-700">{metrics.physicianCollaboration}%</p>
            <p className="text-slate-600 text-xs mt-1">Engagement rate</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">CMI Index</h3>
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <p className="text-2xl font-bold text-orange-700">{metrics.cmiIndex}</p>
            <p className="text-slate-600 text-xs mt-1">Case mix index</p>
          </div>
        </div>

        {/* Blitz Data Integration - Smart Curated Patient Lists */}
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Blitz Data - Smart Curated Lists</h2>
              <p className="text-slate-600 mt-1">Real-time patient status monitoring with automated triggers</p>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-slate-700">OBS Red</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-slate-700">IP Yellow</span>
              </div>
            </div>
          </div>

          {/* Blitz Data Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* New OBS Admissions - Smart Triggers */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-red-800">New OBS Admissions</h3>
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="space-y-3">
                <div className="bg-white/70 rounded-lg p-4 border border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-800">Smart Triggers Active</span>
                    <span className="text-xl font-bold text-red-600">12</span>
                  </div>
                  <div className="text-sm text-slate-600 space-y-1">
                    <div>• IPO List Violations: 3 cases</div>
                    <div>• Non-IPO Risk Factors: 6 cases</div>
                    <div>• Length of Stay &gt;48hrs: 3 cases</div>
                  </div>
                </div>
                <div className="bg-white/70 rounded-lg p-3 border border-red-200">
                  <div className="text-sm">
                    <div className="font-medium text-red-800 mb-1">Auto-Routing Status:</div>
                    <div className="text-slate-600">→ UR Notes Generated: 8</div>
                    <div className="text-slate-600">→ AMS Routing: 4 pending</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current OBS Status - Red Alert */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-300 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-red-800">OBS Red Status</h3>
                <Eye className="h-6 w-6 text-red-600" />
              </div>
              <div className="space-y-3">
                <div className="bg-red-100 rounded-lg p-4 border-2 border-red-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-700">28</div>
                    <div className="text-sm text-red-600 font-medium">Current OBS Patients</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Planned DC Today:</span>
                    <span className="font-medium text-green-600">15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Expected Stay &gt;48h:</span>
                    <span className="font-medium text-red-600">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Conversion Candidates:</span>
                    <span className="font-medium text-blue-600">5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Current IP Status - Yellow Alert */}
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-300 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-yellow-800">IP Yellow Status</h3>
                <Stethoscope className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="space-y-3">
                <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-700">42</div>
                    <div className="text-sm text-yellow-600 font-medium">Current IP Patients</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Day 1-2 Reviews:</span>
                    <span className="font-medium text-blue-600">18</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Continued Stay:</span>
                    <span className="font-medium text-orange-600">16</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">High Risk LOS:</span>
                    <span className="font-medium text-red-600">8</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smart Trigger Configuration */}
          <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-blue-800 mb-4">Smart Trigger Configuration & AMS Routing</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-800">IPO List Triggers</h4>
                <div className="bg-white/70 rounded-lg p-4 border border-blue-200">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>• Medicare IPO Procedures</span>
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">AUTO-BLOCK</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>• OBS Status Violation</span>
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-medium">IMMEDIATE UR</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>• Prior Auth Required</span>
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-medium">PA REVIEW</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-800">AMS Routing Workflow</h4>
                <div className="bg-white/70 rounded-lg p-4 border border-blue-200">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>UR Note Generated</span>
                      <span className="text-xs text-slate-500">→ Physician</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span>AMS Alert Sent</span>
                      <span className="text-xs text-slate-500">→ PA Review</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-purple-600" />
                      <span>Escalation Path</span>
                      <span className="text-xs text-slate-500">→ Chief Medical Officer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">Active Reviews</h3>
              <ClipboardList className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{totalTasks}</p>
            <p className="text-slate-600 mt-2">Requiring PA-UR attention</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">Completed</h3>
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-700">{completedTasks}</p>
            <p className="text-slate-600 mt-2">{completionRate}% completion rate</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">High Risk</h3>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-700">{highRiskTasks}</p>
            <p className="text-slate-600 mt-2">Denial risk cases</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">Overdue</h3>
              <XCircle className="h-8 w-8 text-orange-600" />
            </div>
            <p className="text-3xl font-bold text-orange-700">{overdueTasks}</p>
            <p className="text-slate-600 mt-2">Require immediate action</p>
          </div>
        </div>

        {/* Task Type Filters with Best Practices */}
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">PA-UR Workflow Categories & Best Practices</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* All Tasks Button */}
            <button
              onClick={() => setSelectedTaskType('all')}
              className={clsx(
                "p-6 rounded-xl border-2 transition-all duration-200 text-left",
                selectedTaskType === 'all' 
                  ? "border-indigo-400 bg-indigo-50 shadow-lg transform scale-105" 
                  : "border-slate-200 bg-white/50 hover:border-indigo-200 hover:shadow-md"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <Activity className="h-8 w-8 text-indigo-600" />
                <span className="text-2xl font-bold text-indigo-600">{totalTasks}</span>
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">All Reviews</h3>
              <p className="text-slate-600 text-sm mb-3">Complete PA-UR workflow overview</p>
              <div className="text-xs text-indigo-700 font-medium">
                Comprehensive case management approach
              </div>
            </button>

            {/* Task Type Cards */}
            {Object.entries(taskTypeConfig).map(([type, config]) => {
              const typeCount = tasks.filter(task => task.taskType === type).length;
              const quota = config.quota;
              const progress = quota.target > 0 ? Math.round((quota.completed / quota.target) * 100) : 0;

              return (
                <button
                  key={type}
                  onClick={() => setSelectedTaskType(type)}
                  className={clsx(
                    "p-6 rounded-xl border-2 transition-all duration-200 text-left",
                    selectedTaskType === type 
                      ? `border-current shadow-lg transform scale-105 ${config.color}` 
                      : "border-slate-200 bg-white/50 hover:border-slate-300 hover:shadow-md"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <config.icon className={clsx("h-8 w-8", selectedTaskType === type ? "text-current" : "text-slate-400")} />
                    <span className="text-2xl font-bold text-slate-900">{typeCount}</span>
                  </div>
                  
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{config.label}</h3>
                  <p className="text-slate-600 text-sm mb-3">{config.description}</p>
                  
                  {/* Best Practice Note */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 mb-3">
                    <div className="text-xs font-bold text-yellow-800 mb-1">Best Practice:</div>
                    <div className="text-xs text-yellow-700">{config.bestPractice}</div>
                  </div>
                  
                  {/* Daily Quota Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Daily Progress</span>
                      <span className="font-bold text-slate-800">{quota.completed}/{quota.target}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className={clsx(
                          "h-2 rounded-full transition-all duration-300",
                          progress >= 100 ? "bg-green-500" : progress >= 75 ? "bg-blue-500" : progress >= 50 ? "bg-yellow-500" : "bg-red-500"
                        )} 
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <div className="text-xs text-slate-600 text-center">{progress}% Complete</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tasks List with Enhanced PA-UR Features */}
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              {selectedTaskType === 'all' ? 'All PA-UR Reviews' : taskTypeConfig[selectedTaskType as keyof typeof taskTypeConfig]?.label} 
              ({filteredTasks.length})
            </h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2">
                <Phone className="h-4 w-4" />
                P2P Queue
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Clinical Documentation
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredTasks.map((task, index) => {
              const config = taskTypeConfig[task.taskType];
              const isOverdue = task.status === 'OVERDUE';
              const isPending = task.status === 'PENDING';
              const isHighRisk = task.denialRisk === 'HIGH';

              return (
                <div 
                  key={task.id}
                  className={clsx(
                    "p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-lg",
                    isOverdue ? "border-red-300 bg-red-50" : 
                    isHighRisk ? "border-orange-300 bg-orange-50" :
                    isPending ? "border-yellow-300 bg-yellow-50" :
                    "border-slate-200 bg-white/60 hover:border-slate-300"
                  )}
                >
                  <div className="flex items-start gap-6">
                    {/* Task Icon with Risk Indicator */}
                    <div className={clsx("p-3 rounded-xl relative", config.color)}>
                      <config.icon className="h-6 w-6" />
                      {isHighRisk && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
                      )}
                    </div>

                    {/* Patient Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex-1">
                          <div className="font-bold text-slate-900 text-lg">{task.patient.firstName} {task.patient.lastName}</div>
                          <div className="text-sm text-slate-600 font-medium">{task.patient.fin} • MRN: {task.patient.mrn}</div>
                        </div>
                        
                        {/* Priority and Risk Badges */}
                        <div className="flex gap-2">
                          <span className={clsx(
                            "px-3 py-1 rounded-full text-sm font-bold border",
                            task.priority === 'HIGH' && "bg-red-100 text-red-800 border border-red-300",
                            task.priority === 'MEDIUM' && "bg-yellow-100 text-yellow-800 border border-yellow-300",
                            task.priority === 'LOW' && "bg-green-100 text-green-800 border border-green-300",
                            task.priority === 'CRITICAL' && "bg-purple-100 text-purple-800 border border-purple-300"
                          )}>
                            {task.priority}
                          </span>
                          
                          <span className={clsx(
                            "px-3 py-1 rounded-full text-sm font-bold border",
                            task.denialRisk === 'HIGH' && "bg-red-100 text-red-800 border border-red-300",
                            task.denialRisk === 'MEDIUM' && "bg-yellow-100 text-yellow-800 border border-yellow-300",
                            task.denialRisk === 'LOW' && "bg-green-100 text-green-800 border border-green-300"
                          )}>
                            {task.denialRisk} Risk
                          </span>
                        </div>
                      </div>

                      {/* Task Details with PA-UR Focus */}
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="text-sm font-bold text-slate-700">Due Time</div>
                          <div className="flex items-center gap-2 text-slate-800">
                            <Clock className="h-4 w-4" />
                            {format(task.dueDate, 'HH:mm')}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="text-sm font-bold text-slate-700">Revenue at Risk</div>
                          <div className="flex items-center gap-2 text-slate-800">
                            <DollarSign className="h-4 w-4" />
                            ${task.revenueAtRisk?.toLocaleString()}
                          </div>
                        </div>
                        
                        <div className="lg:col-span-2 space-y-2">
                          <div className="font-bold text-slate-900">{task.patient.unit}</div>
                          <div className="text-slate-700 font-medium">{task.patient.diagnoses[0]?.description || 'Diagnosis pending'}</div>
                          <div className="flex gap-2 mt-2">
                            <span className="px-2 py-1 bg-blue-600 text-white rounded-lg font-medium text-xs">{task.patient.insurance}</span>
                            <span className="px-2 py-1 bg-slate-600 text-white rounded-lg font-medium text-xs">Day {task.patient.lengthOfStay}</span>
                            <span className="px-2 py-1 bg-purple-600 text-white rounded-lg font-medium text-xs">CMI: {task.patient.cmi.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Clinical Justification */}
                      {task.clinicalJustification && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                          <div className="text-sm font-bold text-blue-800 mb-1">Clinical Justification:</div>
                          <div className="text-sm text-blue-700">{task.clinicalJustification}</div>
                        </div>
                      )}

                      {/* Action Buttons and Status */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-3">
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Review Case
                          </button>
                          {task.denialRisk === 'HIGH' && (
                            <button className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              P2P Call
                            </button>
                          )}
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2">
                            <MessageCircle className="h-4 w-4" />
                            Physician Collab
                          </button>
                          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors">
                            Documentation
                          </button>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-slate-600">Assigned: {task.assignedTo}</span>
                          {task.lastReviewDate && (
                            <span className="text-slate-500">
                              Last review: {format(task.lastReviewDate, 'MM/dd HH:mm')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTasks.length === 0 && (
            <div className="text-center py-12">
              <Activity className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-600 mb-2">No cases found</h3>
              <p className="text-slate-500">
                {selectedTaskType === 'all' 
                  ? 'All PA-UR reviews are up to date.' 
                  : `No ${taskTypeConfig[selectedTaskType as keyof typeof taskTypeConfig]?.label.toLowerCase()} cases require attention.`
                }
              </p>
            </div>
          )}
        </div>

        {/* Status Review Tasks - All PA-UR Reviews */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-6 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <div className="p-2 bg-indigo-500 rounded-lg mr-3">
                    <ClipboardList className="w-6 h-6 text-white" />
                  </div>
                  Status Review Tasks - All PA-UR Reviews (30)
                </h2>
                <p className="text-gray-600 mt-1">Comprehensive patient review queue with real-time status and risk assessment</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  P2P Queue
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Clinical Documentation
                </button>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Analytics
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 max-h-[800px] overflow-y-auto">
            <div className="space-y-4">
              {/* Patient Review Cards */}
              {[
                {
                  name: "Patricia Brown", 
                  fin: "KH101530", 
                  mrn: "MR892233", 
                  priority: "HIGH", 
                  riskLevel: "MEDIUM", 
                  dueTime: "00:27", 
                  revenue: "$42,000", 
                  department: "Medical/Surgical Units", 
                  diagnosis: "Cerebral infarction, unspecified", 
                  insurance: "Harvard Pilgrim Health Care", 
                  day: "8", 
                  cmi: "3.35", 
                  justification: "Clinical instability and need for frequent medication adjustments support continued inpatient status.",
                  actions: ["Review Case", "Physician Collab", "Documentation"],
                  assigned: "Michael Brown, RN"
                },
                {
                  name: "Patricia Brown", 
                  fin: "KH101530", 
                  mrn: "MR892233", 
                  priority: "HIGH", 
                  riskLevel: "HIGH", 
                  dueTime: "00:27", 
                  revenue: "$28,000", 
                  department: "Medical/Surgical Units", 
                  diagnosis: "Cerebral infarction, unspecified", 
                  insurance: "Harvard Pilgrim Health Care", 
                  day: "8", 
                  cmi: "3.35", 
                  justification: "Interdisciplinary care coordination required for optimal outcomes and discharge planning.",
                  actions: ["Review Case", "P2P Call", "Physician Collab", "Documentation"],
                  assigned: "Lisa Martinez, RN"
                },
                {
                  name: "Jessica Davis", 
                  fin: "KH101532", 
                  mrn: "MR981552", 
                  priority: "HIGH", 
                  riskLevel: "LOW", 
                  dueTime: "07:27", 
                  revenue: "$31,500", 
                  department: "Heart and Vascular Center", 
                  diagnosis: "Urinary tract infection, site not specified", 
                  insurance: "Aetna", 
                  day: "1", 
                  cmi: "2.30", 
                  justification: "Complex medical condition with multiple comorbidities necessitating inpatient level of care for safe management.",
                  actions: ["Review Case", "Physician Collab", "Documentation"],
                  assigned: "Dr. Manoj Musabek, MD"
                },
                {
                  name: "Robert Robinson", 
                  fin: "KH101533", 
                  mrn: "MR699072", 
                  priority: "HIGH", 
                  riskLevel: "MEDIUM", 
                  dueTime: "04:27", 
                  revenue: "$72,000", 
                  department: "Surgical Services", 
                  diagnosis: "Heart failure, unspecified", 
                  insurance: "Aetna", 
                  day: "10", 
                  cmi: "2.10", 
                  justification: "Clinical instability and need for frequent medication adjustments support continued inpatient status.",
                  actions: ["Review Case", "Physician Collab", "Documentation"],
                  assigned: "Dr. Mark Stevens, MD"
                },
                {
                  name: "John Jackson", 
                  fin: "KH101534", 
                  mrn: "MR501015", 
                  priority: "HIGH", 
                  riskLevel: "HIGH", 
                  dueTime: "11:27", 
                  revenue: "$28,000", 
                  department: "Observation Unit", 
                  diagnosis: "Acute respiratory failure", 
                  insurance: "Tufts Health Plan", 
                  day: "8", 
                  cmi: "2.45", 
                  justification: "Interdisciplinary care coordination required for optimal outcomes and discharge planning.",
                  actions: ["Review Case", "P2P Call", "Physician Collab", "Documentation"],
                  assigned: "Michael Brown, RN",
                  lastReview: "08/18 18:27"
                },
                {
                  name: "Anthony Johnson", 
                  fin: "KH101535", 
                  mrn: "MR368145", 
                  priority: "HIGH", 
                  riskLevel: "HIGH", 
                  dueTime: "10:27", 
                  revenue: "$30,000", 
                  department: "Emergency Department", 
                  diagnosis: "Fracture of unspecified part of neck of right femur", 
                  insurance: "Harvard Pilgrim Health Care", 
                  day: "9", 
                  cmi: "2.25", 
                  justification: "Clinical instability and need for frequent medication adjustments support continued inpatient status.",
                  actions: ["Review Case", "P2P Call", "Physician Collab", "Documentation"],
                  assigned: "James Wilson, RN"
                },
                {
                  name: "Mary Johnson", 
                  fin: "KH101538", 
                  mrn: "MR610548", 
                  priority: "CRITICAL", 
                  riskLevel: "MEDIUM", 
                  dueTime: "19:27", 
                  revenue: "$48,000", 
                  department: "Heart and Vascular Center", 
                  diagnosis: "Epilepsy, unspecified, not intractable", 
                  insurance: "Harvard Pilgrim Health Care", 
                  day: "10", 
                  cmi: "1.90", 
                  justification: "Risk stratification indicates high probability of deterioration without inpatient monitoring and intervention.",
                  actions: ["Review Case", "Physician Collab", "Documentation"],
                  assigned: "James Wilson, RN"
                },
                {
                  name: "Sarah Jackson", 
                  fin: "KH101539", 
                  mrn: "MR689072", 
                  priority: "HIGH", 
                  riskLevel: "LOW", 
                  dueTime: "03:27", 
                  revenue: "$45,000", 
                  department: "Intensive Care Unit", 
                  diagnosis: "Panniculitis, unspecified", 
                  insurance: "Blue Cross Blue Shield of Rhode Island", 
                  day: "4", 
                  cmi: "1.90", 
                  justification: "Complex medical condition with multiple comorbidities necessitating inpatient level of care for safe management.",
                  actions: ["Review Case", "Physician Collab", "Documentation"],
                  assigned: "Dr. Manoj Musabek, MD",
                  lastReview: "08/16 11:27"
                },
                {
                  name: "Michael Anderson", 
                  fin: "KH101550", 
                  mrn: "MR206310", 
                  priority: "HIGH", 
                  riskLevel: "HIGH", 
                  dueTime: "12:27", 
                  revenue: "$42,000", 
                  department: "Observation Unit", 
                  diagnosis: "Constipation, unspecified", 
                  insurance: "Medicare", 
                  day: "15", 
                  cmi: "3.05", 
                  justification: "Patient meets inpatient criteria due to severity of Constipation, unspecified requiring continuous monitoring and IV therapy.",
                  actions: ["Review Case", "P2P Call", "Physician Collab", "Documentation"],
                  assigned: "Lisa Martinez, RN",
                  lastReview: "08/17 20:27"
                }
              ].map((patient, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-start gap-6">
                    {/* Priority & Risk Indicators */}
                    <div className="flex flex-col items-center gap-2">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${
                        patient.priority === 'CRITICAL' ? 'bg-red-100 text-red-800 border-red-300' :
                        patient.priority === 'HIGH' ? 'bg-orange-100 text-orange-800 border-orange-300' :
                        patient.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                        'bg-gray-100 text-gray-800 border-gray-300'
                      }`}>
                        {patient.priority}
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        patient.riskLevel === 'HIGH' ? 'bg-red-50 text-red-700' :
                        patient.riskLevel === 'MEDIUM' ? 'bg-yellow-50 text-yellow-700' :
                        'bg-green-50 text-green-700'
                      }`}>
                        {patient.riskLevel} Risk
                      </div>
                    </div>

                    {/* Patient Information */}
                    <div className="flex-1">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div>
                            <h3 className="text-lg font-bold text-slate-900">{patient.name}</h3>
                            <p className="text-sm text-slate-600 font-medium">{patient.fin} • MRN: {patient.mrn}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Department:</span>
                              <span className="font-medium">{patient.department}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Diagnosis:</span>
                              <span className="font-medium text-right max-w-xs">{patient.diagnosis}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Insurance:</span>
                              <span className="font-medium">{patient.insurance}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">LOS:</span>
                              <span className="font-medium">Day {patient.day}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">CMI:</span>
                              <span className="font-medium">{patient.cmi}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <div className="text-center">
                              <div className="text-xs text-slate-600">Due Time</div>
                              <div className="text-lg font-bold text-red-600">{patient.dueTime}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xs text-slate-600">Revenue at Risk</div>
                              <div className="text-lg font-bold text-green-600">{patient.revenue}</div>
                            </div>
                          </div>

                          <div className="bg-slate-50 rounded-lg p-3">
                            <div className="text-xs font-medium text-slate-600 mb-1">Clinical Justification:</div>
                            <p className="text-sm text-slate-700 leading-relaxed">{patient.justification}</p>
                          </div>

                          {patient.lastReview && (
                            <div className="text-xs text-slate-500">
                              Last review: {patient.lastReview}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons & Assignment */}
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {patient.actions.map((action, actionIndex) => (
                              <button 
                                key={actionIndex}
                                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                                  action === 'P2P Call' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' :
                                  action === 'Review Case' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                                  action === 'Physician Collab' ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' :
                                  'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                              >
                                {action}
                              </button>
                            ))}
                          </div>
                          <div className="text-xs text-slate-600">
                            Assigned: <span className="font-medium">{patient.assigned}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Review Tasks Section */}
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Status Review Tasks</h2>
              <p className="text-slate-600 mt-1">All PA-UR Reviews with comprehensive case management</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2">
                <Phone className="h-4 w-4" />
                P2P Queue
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Clinical Documentation
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </button>
            </div>
          </div>

          {/* Status Review Task List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {/* Patricia Brown - First Case */}
            <div className="p-4 rounded-xl border-2 border-orange-300 bg-orange-50 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-orange-200">
                  <Stethoscope className="h-5 w-5 text-orange-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-lg text-slate-900">Patricia Brown</div>
                      <div className="text-sm text-slate-600">KH101530 • MRN: MR892233</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH</span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">MEDIUM Risk</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div className="text-sm">
                      <span className="text-slate-500">Due Time:</span>
                      <div className="font-medium text-red-600">00:27</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Revenue at Risk:</span>
                      <div className="font-bold text-green-700">$42,000</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Unit:</span>
                      <div className="font-medium">Medical/Surgical Units</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Day:</span>
                      <div className="font-medium">8</div>
                      <span className="text-xs text-slate-500 ml-1">CMI: 3.35</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-sm text-slate-600 mb-1">Cerebral infarction, unspecified • Harvard Pilgrim Health Care</div>
                    <div className="text-sm italic text-slate-700 bg-white/70 p-2 rounded">
                      Clinical instability and need for frequent medication adjustments support continued inpatient status.
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">Review Case</button>
                      <button className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700">Physician Collab</button>
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Documentation</button>
                    </div>
                    <div className="text-xs text-slate-500">Assigned: Michael Brown, RN</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Patricia Brown - Second Case with P2P */}
            <div className="p-4 rounded-xl border-2 border-red-300 bg-red-50 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-red-200">
                  <Phone className="h-5 w-5 text-red-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-lg text-slate-900">Patricia Brown</div>
                      <div className="text-sm text-slate-600">KH101530 • MRN: MR892233</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH</span>
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH Risk</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div className="text-sm">
                      <span className="text-slate-500">Due Time:</span>
                      <div className="font-medium text-red-600">00:27</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Revenue at Risk:</span>
                      <div className="font-bold text-green-700">$28,000</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Unit:</span>
                      <div className="font-medium">Medical/Surgical Units</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Day:</span>
                      <div className="font-medium">8</div>
                      <span className="text-xs text-slate-500 ml-1">CMI: 3.35</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-sm text-slate-600 mb-1">Cerebral infarction, unspecified • Harvard Pilgrim Health Care</div>
                    <div className="text-sm italic text-slate-700 bg-white/70 p-2 rounded">
                      Interdisciplinary care coordination required for optimal outcomes and discharge planning.
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">Review Case</button>
                      <button className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">P2P Call</button>
                      <button className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700">Physician Collab</button>
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Documentation</button>
                    </div>
                    <div className="text-xs text-slate-500">Assigned: Lisa Martinez, RN</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Jessica Davis */}
            <div className="p-4 rounded-xl border-2 border-orange-300 bg-orange-50 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-orange-200">
                  <Heart className="h-5 w-5 text-orange-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-lg text-slate-900">Jessica Davis</div>
                      <div className="text-sm text-slate-600">KH101532 • MRN: MR981552</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH</span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">LOW Risk</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div className="text-sm">
                      <span className="text-slate-500">Due Time:</span>
                      <div className="font-medium text-yellow-600">07:27</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Revenue at Risk:</span>
                      <div className="font-bold text-green-700">$31,500</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Unit:</span>
                      <div className="font-medium">Heart and Vascular Center</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Day:</span>
                      <div className="font-medium">1</div>
                      <span className="text-xs text-slate-500 ml-1">CMI: 2.30</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-sm text-slate-600 mb-1">Urinary tract infection, site not specified • Aetna</div>
                    <div className="text-sm italic text-slate-700 bg-white/70 p-2 rounded">
                      Complex medical condition with multiple comorbidities necessitating inpatient level of care for safe management.
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">Review Case</button>
                      <button className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700">Physician Collab</button>
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Documentation</button>
                    </div>
                    <div className="text-xs text-slate-500">Assigned: Dr. Manoj Musabek, MD</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Robert Robinson - First Case */}
            <div className="p-4 rounded-xl border-2 border-orange-300 bg-orange-50 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-orange-200">
                  <Activity className="h-5 w-5 text-orange-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-lg text-slate-900">Robert Robinson</div>
                      <div className="text-sm text-slate-600">KH101533 • MRN: MR699072</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH</span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">MEDIUM Risk</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div className="text-sm">
                      <span className="text-slate-500">Due Time:</span>
                      <div className="font-medium text-green-600">04:27</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Revenue at Risk:</span>
                      <div className="font-bold text-green-700">$72,000</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Unit:</span>
                      <div className="font-medium">Surgical Services</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Day:</span>
                      <div className="font-medium">10</div>
                      <span className="text-xs text-slate-500 ml-1">CMI: 2.10</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-sm text-slate-600 mb-1">Heart failure, unspecified • Aetna</div>
                    <div className="text-sm italic text-slate-700 bg-white/70 p-2 rounded">
                      Clinical instability and need for frequent medication adjustments support continued inpatient status.
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">Review Case</button>
                      <button className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700">Physician Collab</button>
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Documentation</button>
                    </div>
                    <div className="text-xs text-slate-500">Assigned: Dr. Mark Stevens, MD</div>
                  </div>
                </div>
              </div>
            </div>

            {/* John Jackson - P2P Case */}
            <div className="p-4 rounded-xl border-2 border-red-300 bg-red-50 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-red-200">
                  <AlertTriangle className="h-5 w-5 text-red-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-lg text-slate-900">John Jackson</div>
                      <div className="text-sm text-slate-600">KH101534 • MRN: MR501015</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH</span>
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">HIGH Risk</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div className="text-sm">
                      <span className="text-slate-500">Due Time:</span>
                      <div className="font-medium text-yellow-600">11:27</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Revenue at Risk:</span>
                      <div className="font-bold text-green-700">$28,000</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Unit:</span>
                      <div className="font-medium">Observation Unit</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-500">Day:</span>
                      <div className="font-medium">8</div>
                      <span className="text-xs text-slate-500 ml-1">CMI: 2.45</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-sm text-slate-600 mb-1">Acute respiratory failure • Tufts Health Plan</div>
                    <div className="text-sm italic text-slate-700 bg-white/70 p-2 rounded">
                      Interdisciplinary care coordination required for optimal outcomes and discharge planning.
                    </div>
                    <div className="text-xs text-blue-600 mt-1">Last review: 08/18 18:27</div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">Review Case</button>
                      <button className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">P2P Call</button>
                      <button className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700">Physician Collab</button>
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Documentation</button>
                    </div>
                    <div className="text-xs text-slate-500">Assigned: Michael Brown, RN</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Show More Button */}
            <div className="text-center py-4">
              <button className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors">
                Show More Cases (25 remaining)
              </button>
            </div>
          </div>
        </div>

        {/* PA-UR Program Success Indicators */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">How a Great PA-UR Program Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="h-8 w-8" />
                <h3 className="text-lg font-bold">Clinical Excellence</h3>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li>• Physician Advisor-led case reviews</li>
                <li>• Evidence-based medical necessity determinations</li>
                <li>• Proactive denial prevention strategies</li>
                <li>• Real-time clinical documentation improvement</li>
              </ul>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="h-8 w-8" />
                <h3 className="text-lg font-bold">Collaborative Approach</h3>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li>• Physician-to-physician communication</li>
                <li>• Interdisciplinary team coordination</li>
                <li>• Case management integration</li>
                <li>• Quality improvement partnerships</li>
              </ul>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-8 w-8" />
                <h3 className="text-lg font-bold">Revenue Protection</h3>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li>• Early intervention and prevention</li>
                <li>• Optimal reimbursement strategies</li>
                <li>• Length of stay optimization</li>
                <li>• Appeal success rate improvement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
