'use client';

import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Users,
  BarChart3,
  Activity,
  CheckCircle,
  Clock,
  FileText,
  AlertTriangle,
  TrendingUp,
  Hospital,
  UserCheck,
  Calendar,
  MessageSquare,
  Shield,
  Target,
  Stethoscope,
  Brain,
  Zap,
  DollarSign
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  status: 'completed' | 'current' | 'pending';
  progress: number;
  category: 'ur' | 'pa' | 'appeal' | 'auth' | 'rcm';
}

interface AnimatedWorkflowProps {
  className?: string;
  showProgress?: boolean;
  autoAnimate?: boolean;
}

const workflowSteps: WorkflowStep[] = [
  {
    id: 'blitz-review',
    title: 'Blitz Data Review',
    description: 'MD-provided plan of daily patient census, DC (e.g. Echo pending) vs Estimated LOS',
    icon: Brain,
    status: 'completed',
    progress: 100,
    category: 'ur'
  },
  {
    id: 'case-assessment',
    title: 'Case Assessment',
    description: 'Status review (IP day 1 dc plan, IP not meeting Criteria, Obs-passing 2 MN), DRG validation and readmissions review',
    icon: ClipboardList,
    status: 'current',
    progress: 75,
    category: 'pa'
  },
  {
    id: 'physician-review',
    title: 'Physician Review',
    description: 'PA clinical decision and documentation',
    icon: Stethoscope,
    status: 'current',
    progress: 45,
    category: 'pa'
  },
  {
    id: 'utilization-check',
    title: 'Utilization Check',
    description: 'Medicare compliance and appropriateness',
    icon: Shield,
    status: 'pending',
    progress: 0,
    category: 'ur'
  },
  {
    id: 'appeal-prep',
    title: 'Appeal Automation',
    description: 'AI leveraged Full processing and submission',
    icon: FileText,
    status: 'pending',
    progress: 0,
    category: 'appeal'
  },
  {
    id: 'rcm-contract-review',
    title: 'RCM Contract Reviews',
    description: 'Automated contract analysis and dollars at risk assessment',
    icon: DollarSign,
    status: 'pending',
    progress: 0,
    category: 'rcm'
  },
  {
    id: 'outcome-tracking',
    title: 'Outcome Tracking',
    description: 'Performance metrics and quality measures',
    icon: TrendingUp,
    status: 'pending',
    progress: 0,
    category: 'rcm'
  }
];

const AnimatedWorkflow: React.FC<AnimatedWorkflowProps> = ({
  className = '',
  showProgress = true,
  autoAnimate = true
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    if (!autoAnimate) return;

    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 4);
      setCurrentStep(prev => (prev + 1) % workflowSteps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [autoAnimate]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ur': return 'from-blue-500 to-cyan-500';
      case 'pa': return 'from-purple-500 to-pink-500';
      case 'appeal': return 'from-orange-500 to-red-500';
      case 'auth': return 'from-green-500 to-emerald-500';
      case 'rcm': return 'from-yellow-500 to-amber-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-400/10';
      case 'current': return 'text-blue-400 bg-blue-400/10';
      case 'pending': return 'text-gray-400 bg-gray-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Main Workflow Container */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-slate-700/50 p-8 relative overflow-hidden">
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 rounded-3xl"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-2xl animate-pulse"></div>
        
        {/* Status Indicator */}
        <div className="relative z-10 mb-8">
          <div className="flex items-center justify-end mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400 font-medium">Live Processing</span>
            </div>
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="relative z-10 space-y-4">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCurrent = step.status === 'current';
            
            return (
              <div
                key={step.id}
                className={`relative flex items-center space-x-4 p-4 rounded-xl border transition-all duration-500 ${
                  isActive 
                    ? 'bg-slate-700/70 border-blue-400/50 transform scale-105 shadow-xl' 
                    : 'bg-slate-800/30 border-slate-600/30 hover:bg-slate-700/40'
                } ${
                  isCurrent ? 'animate-pulse' : ''
                }`}
                style={{
                  animationDelay: `${index * 200}ms`
                }}
              >
                {/* Connection Line */}
                {index < workflowSteps.length - 1 && (
                  <div className="absolute left-8 top-full w-0.5 h-4 bg-gradient-to-b from-slate-600 to-transparent"></div>
                )}

                {/* Status Icon */}
                <div className={`relative p-3 rounded-xl ${getStatusColor(step.status)} flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                  {step.status === 'current' && (
                    <div className="absolute inset-0 rounded-xl border-2 border-blue-400 animate-ping"></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-white truncate">{step.title}</h4>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(step.category)} text-white`}>
                      {step.category.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{step.description}</p>
                  
                  {/* Progress Bar */}
                  {showProgress && (
                    <div className="w-full bg-slate-700 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full bg-gradient-to-r ${getCategoryColor(step.category)} transition-all duration-1000`}
                        style={{ width: `${step.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>

                {/* Status Badge */}
                <div className="flex-shrink-0">
                  {step.status === 'completed' && (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  )}
                  {step.status === 'current' && (
                    <div className="w-5 h-5 border-2 border-blue-400 rounded-full animate-spin border-t-transparent"></div>
                  )}
                  {step.status === 'pending' && (
                    <Clock className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Statistics */}
        <div className="relative z-10 mt-8 pt-6 border-t border-slate-600/50">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-1">
              <div className="text-2xl font-bold text-green-400">94%</div>
              <div className="text-xs text-gray-400">Success Rate</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-blue-400">2.3min</div>
              <div className="text-xs text-gray-400">Avg Time</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-purple-400">247</div>
              <div className="text-xs text-gray-400">Cases Today</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Indicators */}
      <div className="absolute -top-4 -right-4 space-y-2">
        <div className="bg-green-500 text-white p-2 rounded-full shadow-lg animate-bounce">
          <Zap className="w-4 h-4" />
        </div>
        <div className="bg-blue-500 text-white p-2 rounded-full shadow-lg animate-pulse">
          <Target className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default AnimatedWorkflow;
