'use client';

import { Clock, CheckCircle, AlertTriangle, Calendar, Target, TrendingUp, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export function URDailyWorkflow() {
  const [showBlitzTooltip, setShowBlitzTooltip] = useState(false);
  const workflowSteps = [
    {
      time: '10:00 AM',
      title: 'Morning - Blitz Data Review',
      description: 'Use Blitz data as primary driver for daily workflow prioritization',
      status: 'completed',
      tasks: [
        'Review all IP Day 1 Yellow in Blitz (patients planned for discharge today)',
        'Review Observation Red (patients not being discharged)',
        'Create comprehensive task notes for each case',
        'Priority flag cases requiring immediate intervention'
      ]
    },
    {
      time: '11:00 AM',
      title: 'Communications & Messaging',
      description: 'Coordinate with clinical teams and case management',
      status: 'current',
      tasks: [
        'Message MD/PA using Haiku',
        'Coordinate with Denials CM team',
        'Send alerts for status change requirements',
        'Document communication attempts and responses'
      ]
    },
    {
      time: '1:00 PM',
      title: 'Status Optimization Review',
      description: 'Ensure appropriate patient status assignments',
      status: 'pending',
      tasks: [
        'Apply InterQual criteria for all new admits',
        'Review borderline IP vs Observation cases',
        'Coordinate status changes with attending physicians',
        'Monitor 2MN rule compliance for Medicare Advantage'
      ]
    },
    {
      time: '1:00 PM',
      title: 'Afternoon Follow-up',
      description: 'Follow up on status changes and complete documentation',
      status: 'pending',
      tasks: [
        'Track status change implementations',
        'Complete all pending documentation',
        'Review discharge readiness assessments',
        'Update case management on barriers'
      ]
    },
    {
      time: '4:00 PM',
      title: 'Evening UR Preparation',
      description: 'Prepare comprehensive handoff for evening shift',
      status: 'pending',
      tasks: [
        'All observation review preparation',
        'Screen setup to run MCG/InterQual',
        'Prepare priority case list for evening team',
        'Document pending decisions and rationale'
      ]
    },
    {
      time: '5:00 PM',
      title: 'End of Day - Metrics & Handoff',
      description: 'Update dashboard metrics and prepare handoff notes',
      status: 'pending',
      tasks: [
        'Update dashboard metrics and KPIs',
        'Log all completed tasks and outcomes',
        'Prepare detailed handoff notes for evening UR',
        'Review observation rate targets (18-22%)'
      ]
    }
  ];

  const dailyExpectations = [
    {
      metric: 'Reviews Completed',
      target: '15-20',
      current: '12',
      status: 'on-track'
    },
    {
      metric: 'Denial Rate',
      target: '<5%',
      current: '3.2%',
      status: 'good'
    },
    {
      metric: 'Average LOS',
      target: '4.2 days',
      current: '4.1 days',
      status: 'good'
    },
    {
      metric: 'Documentation Time',
      target: '<30min',
      current: '25min',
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

  const getMetricStatus = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-50';
      case 'on-track': return 'text-blue-600 bg-blue-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'critical': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const BlitzTooltip = () => (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
      onClick={() => setShowBlitzTooltip(false)}
    >
      <div 
        className="w-[900px] h-[700px] bg-white rounded-lg shadow-2xl border border-gray-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-12 bg-gray-100 border-b border-gray-300 flex items-center justify-between px-4">
          <h3 className="font-semibold text-gray-800">Discharge Readiness System</h3>
          <div className="flex space-x-2">
            <button 
              onClick={() => window.open('/discharge-readiness-system.pdf', '_blank')}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
            >
              Open PDF
            </button>
            <button 
              onClick={() => setShowBlitzTooltip(false)}
              className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700"
            >
              Close
            </button>
          </div>
        </div>
        <div className="w-full h-[calc(100%-48px)] bg-white flex items-center justify-center p-8">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-800 mb-3">Discharge Readiness System</h4>
              <p className="text-gray-600 mb-6 max-w-md">
                This infographic shows the Blitz Data system for tracking patient discharge readiness 
                using color-coded indicators (Red, Yellow, Green) to optimize daily workflow and improve 
                patient flow efficiency.
              </p>
              <div className="space-y-2 text-sm text-gray-700 mb-6">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span>Red: Not ready for discharge</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span>Yellow: Planned for discharge today</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Green: Ready for discharge</span>
                </div>
              </div>
              <button 
                onClick={() => window.open('/discharge-readiness-system.pdf', '_blank')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                View Full Infographic
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl border border-white/20 backdrop-blur-sm">
        <div className="flex items-center space-x-4 mb-6">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Calendar className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              UR Daily Workflow
            </h1>
            <p className="text-blue-100 text-lg">Clear expectations for daily utilization review activities</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          {dailyExpectations.map((metric, index) => (
            <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30 hover:bg-white/25 transition-all duration-300 transform hover:scale-105">
              <div className="text-sm text-blue-100 font-medium mb-2">{metric.metric}</div>
              <div className="text-2xl font-bold mb-1">{metric.current}</div>
              <div className="text-xs text-blue-200">Target: {metric.target}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Workflow Timeline */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-8 border-b border-gray-200/50">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <div className="p-2 bg-blue-500 rounded-lg mr-3">
              <Clock className="w-6 h-6 text-white" />
            </div>
            Daily Timeline & Expectations
          </h2>
          <p className="text-gray-600 mt-2 text-lg">Structured approach to daily UR responsibilities</p>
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
                    <div className="w-1 h-20 bg-gradient-to-b from-blue-200 to-indigo-200 mt-4 rounded-full"></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-12">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-sm font-bold text-blue-600 bg-blue-100 px-4 py-2 rounded-full border border-blue-200">
                      {step.time}
                    </span>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      {step.title.includes('Blitz Data') && (
                        <div className="relative">
                          <HelpCircle 
                            className="w-5 h-5 text-blue-500 cursor-pointer hover:text-blue-700 transition-colors duration-200" 
                            onClick={() => setShowBlitzTooltip(true)}
                          />
                          {showBlitzTooltip && <BlitzTooltip />}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 text-lg leading-relaxed">{step.description}</p>
                  
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200/50 shadow-sm">
                    <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      Key Tasks:
                    </h4>
                    <ul className="space-y-3">
                      {step.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="text-sm text-gray-700 flex items-center bg-white/70 p-3 rounded-lg border border-white/50">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mr-3"></div>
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

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <div className="p-2 bg-green-500 rounded-lg mr-3">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            Daily Success Metrics
          </h3>
          <div className="space-y-6">
            {dailyExpectations.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-5 rounded-xl border-2 border-gray-100 bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-all duration-300">
                <div>
                  <div className="font-bold text-gray-900 text-lg">{metric.metric}</div>
                  <div className="text-sm text-gray-600 mt-1">Target: {metric.target}</div>
                </div>
                <div className={`px-5 py-2 rounded-full text-sm font-bold shadow-sm ${getMetricStatus(metric.status)}`}>
                  {metric.current}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <div className="p-2 bg-red-500 rounded-lg mr-3">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            Critical Focus Areas
          </h3>
          <div className="space-y-4">
            <div className="p-5 bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="font-bold text-red-900 text-lg">Inappropriate Admissions</div>
              <div className="text-sm text-red-700 mt-2">Immediate review and intervention required</div>
            </div>
            <div className="p-5 bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="font-bold text-yellow-900 text-lg">Extended Length of Stay</div>
              <div className="text-sm text-yellow-700 mt-2">Monitor patients {'>'}5 days continuously</div>
            </div>
            <div className="p-5 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="font-bold text-blue-900 text-lg">Discharge Planning</div>
              <div className="text-sm text-blue-700 mt-2">Coordinate with case management daily</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
