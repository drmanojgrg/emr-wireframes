'use client';

import { Clock, CheckCircle, AlertTriangle, Calendar, Target, TrendingUp, Stethoscope, FileText } from 'lucide-react';

export function PADailyWorkflow() {
  const workflowSteps = [
    {
      time: '8:00 AM',
      title: 'AM Review - UR Notes Assessment',
      description: 'Assess UR notes from prior night before 12 Noon deadline',
      status: 'completed',
      priority: 'critical',
      tasks: [
        'Review all UR notes from overnight and evening shift',
        'Prioritize cases with short LOS risk (<2 MN expected)',
        'Identify borderline criteria cases requiring immediate attention',
        'Flag cases with unclear diagnosis requiring clarification'
      ]
    },
    {
      time: '9:00 AM',
      title: 'ICU/PRG CDI Optimization',
      description: 'IP cases approaching 48 hours for proper diagnosis capture',
      status: 'current',
      priority: 'high',
      tasks: [
        'Review IP cases approaching 48-hour mark',
        'Ensure proper diagnosis capture using hindsight benefit',
        'Issue rapid queries to attendings for unclear documentation',
        'Align queries for 2nd day of care (not first day of service)'
      ]
    },
    {
      time: '10:00 AM',
      title: 'Documentation Optimization',
      description: 'Improve diagnosis specificity and ensure compliance',
      status: 'pending',
      priority: 'high',
      tasks: [
        'Focus on accurate CMI improvement strategies',
        'Review CC/MCC capture opportunities',
        'Issue real-time queries for documentation gaps',
        'Monitor DRG assignment accuracy and reimbursement impact'
      ]
    },
    {
      time: '11:00 AM',
      title: 'Readmission Prevention Review',
      description: 'High-value target cases requiring intervention packets',
      status: 'pending',
      priority: 'high',
      tasks: [
        'Review readmission checklist for high-target diagnoses',
        'Focus on COPD, CHF, and prior readmission history cases',
        'Coordinate discharge planning for quality impact balance',
        'Monitor 30-day readmission stratification by service line'
      ]
    },
    {
      time: '1:00 PM',
      title: 'Afternoon - Denials & Appeals',
      description: 'Focus on denials, appeals, and documentation improvement',
      status: 'pending',
      priority: 'critical',
      tasks: [
        'Process payer denial notifications and appeals',
        'Track denial rate trends and overturn success rates',
        'Create DRG denials trend analysis',
        'Develop institution-specific high-value MCC capture guidelines'
      ]
    },
    {
      time: '4:00 PM',
      title: 'Handoff & P2P Management',
      description: 'Communicate unresolved cases, especially pending P2P cases',
      status: 'pending',
      priority: 'medium',
      tasks: [
        'Prepare comprehensive handoff notes for next reviewer',
        'Prioritize pending P2P cases requiring immediate attention',
        'Document all unresolved clinical questions and rationale',
        'Update case status and expected resolution timelines'
      ]
    }
  ];

  const morningFocus = [
    {
      priority: 'HIGH',
      title: 'Inappropriate Inpatient Admissions',
      description: 'Primary AM focus - prevent inappropriate IP status',
      timeframe: '6:30 AM - 9:00 AM',
      actions: [
        'Review overnight ED admissions',
        'Apply medical necessity criteria',
        'Coordinate immediate status changes',
        'Document clinical rationale'
      ]
    },
    {
      priority: 'MEDIUM',
      title: 'Continued Stay Reviews',
      description: 'Ensure ongoing medical necessity',
      timeframe: '8:00 AM - 10:00 AM',
      actions: [
        'Review patients >3 days LOS',
        'Assess discharge readiness',
        'Coordinate with case management',
        'Update care plans'
      ]
    }
  ];

  const dailyMetrics = [
    {
      metric: 'Cases Reviewed',
      target: '8-12',
      current: '9',
      status: 'good'
    },
    {
      metric: 'Inappropriate IP Caught',
      target: '100%',
      current: '95%',
      status: 'good'
    },
    {
      metric: 'P2P Success Rate',
      target: '>80%',
      current: '85%',
      status: 'good'
    },
    {
      metric: 'Avg Review Time',
      target: '<45min',
      current: '38min',
      status: 'good'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'current': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'pending': return 'text-gray-600 bg-gray-50 border-gray-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-600 bg-red-50 border-red-200';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'LOW': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-100 p-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-8 text-white shadow-2xl border border-white/20 backdrop-blur-sm">
        <div className="flex items-center space-x-4 mb-6">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Stethoscope className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
              PA Daily Workflow
            </h1>
            <p className="text-purple-100 text-lg">Physician Advisor daily expectations and clinical responsibilities</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          {dailyMetrics.map((metric, index) => (
            <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30 hover:bg-white/25 transition-all duration-300 transform hover:scale-105">
              <div className="text-sm text-purple-100 font-medium mb-2">{metric.metric}</div>
              <div className="text-2xl font-bold mb-1">{metric.current}</div>
              <div className="text-xs text-purple-200">Target: {metric.target}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Morning Priority Focus */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
        <div className="bg-gradient-to-r from-red-50 via-orange-50 to-yellow-50 p-8 border-b border-gray-200/50">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <div className="p-2 bg-red-500 rounded-lg mr-3">
              <Target className="w-6 h-6 text-white" />
            </div>
            AM Priority Focus - Catch Inappropriate IP
          </h2>
          <p className="text-gray-700 mt-2 text-lg">Critical morning workflow to prevent inappropriate inpatient admissions</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {morningFocus.map((focus, index) => (
              <div key={index} className={`border-3 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${getPriorityColor(focus.priority)}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">{focus.title}</h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {focus.priority}
                  </span>
                </div>
                
                <p className="text-sm mb-4 leading-relaxed">{focus.description}</p>
                
                <div className="text-xs font-bold mb-4 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {focus.timeframe}
                </div>
                
                <div className="space-y-3">
                  {focus.actions.map((action, actionIndex) => (
                    <div key={actionIndex} className="text-sm flex items-center bg-white/50 p-3 rounded-lg border border-white/50">
                      <div className="w-2 h-2 bg-current rounded-full mr-3"></div>
                      {action}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Workflow Timeline */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden enhanced-card">
        <div className="bg-gradient-to-r from-slate-50 to-purple-50 p-8 border-b border-gray-200/50">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <div className="p-2 bg-purple-500 rounded-lg mr-3">
              <Clock className="w-6 h-6 text-white" />
            </div>
            PA Daily Timeline & Clinical Responsibilities
          </h2>
          <p className="text-gray-700 mt-2 text-lg">Structured physician advisor workflow for optimal clinical oversight</p>
        </div>

        <div className="p-8">
          <div className="space-y-8">
            {workflowSteps.map((step, index) => (
              <div key={index} className="flex space-x-6">
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-full border-3 flex items-center justify-center shadow-lg ${getStatusColor(step.status)} transition-all duration-300 hover:scale-110`}>
                    {step.status === 'completed' && <CheckCircle className="w-7 h-7" />}
                    {step.status === 'current' && <Target className="w-7 h-7" />}
                    {step.status === 'pending' && <Clock className="w-7 h-7" />}
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <div className="w-1 h-20 bg-gradient-to-b from-purple-200 to-indigo-200 mt-4 rounded-full"></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-12">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-sm font-bold text-purple-600 bg-purple-100 px-4 py-2 rounded-full border border-purple-200">
                      {step.time}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  
                  <p className="text-gray-700 mb-4 text-lg leading-relaxed">{step.description}</p>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200/50 shadow-sm">
                    <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                      Clinical Tasks:
                    </h4>
                    <ul className="space-y-3">
                      {step.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="text-sm text-gray-700 flex items-center bg-white/70 p-3 rounded-lg border border-white/50">
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full mr-3"></div>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Critical Clinical Focus */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8 enhanced-card">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <div className="p-2 bg-red-500 rounded-lg mr-3">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          Critical Clinical Focus Areas
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 enhanced-card">
            <div className="font-bold text-red-900 text-lg">Inappropriate IP Admissions</div>
            <div className="text-sm text-red-700 mt-2 leading-relaxed">Primary AM focus - catch within 24 hours</div>
            <div className="text-xs text-red-600 mt-3 font-bold bg-red-200/50 px-2 py-1 rounded">TARGET: 100% identification</div>
          </div>
          <div className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 enhanced-card">
            <div className="font-bold text-yellow-900 text-lg">Extended Length of Stay</div>
            <div className="text-sm text-yellow-700 mt-2 leading-relaxed">Monitor and justify continued necessity</div>
            <div className="text-xs text-yellow-600 mt-3 font-bold bg-yellow-200/50 px-2 py-1 rounded">TARGET: {'<'}5 day average</div>
          </div>
          <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 enhanced-card">
            <div className="font-bold text-blue-900 text-lg">Payer Communications</div>
            <div className="text-sm text-blue-700 mt-2 leading-relaxed">Effective P2P and appeal management</div>
            <div className="text-xs text-blue-600 mt-3 font-bold bg-blue-200/50 px-2 py-1 rounded">TARGET: {'>'}80% success</div>
          </div>
        </div>
      </div>
    </div>
  );
}
