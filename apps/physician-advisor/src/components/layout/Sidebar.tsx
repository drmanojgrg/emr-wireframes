'use client';

import {
  Home,
  Users,
  BarChart3,
  FileText,
  Settings,
  Hospital,
  ClipboardList,
  Activity,
  UserCheck,
  Calendar,
  TrendingUp,
  Shield,
  Heart
} from 'lucide-react';
import { DashboardView } from '@/types/dashboard';
import { Physician } from '@/components/auth/PhysicianLogin';

interface SidebarProps {
  currentView?: DashboardView;
  onViewChange?: (view: DashboardView) => void;
  physician?: Physician;
}

export function Sidebar({ currentView, onViewChange, physician }: SidebarProps) {
  const navigationSections = [
    {
      title: 'Hospital',
      items: [
        { id: 'enhanced-dashboard' as const, label: 'Clinical Metrics', icon: BarChart3 },
      ]
    },
    {
      title: 'UR (Utilization Review)',
      items: [
        { id: 'ur-daily-workflow' as const, label: 'Daily Workflow', icon: Activity },
        { id: 'ur-dashboard' as const, label: 'Dashboard', icon: BarChart3 },
        { id: 'ur-mission-vision' as const, label: 'Mission Vision Values', icon: Heart },
      ]
    },
    {
      title: 'PA (Physician Advisor)',
      items: [
        { id: 'pa-daily-workflow' as const, label: 'Daily Workflow', icon: UserCheck },
        { id: 'pa-work-queue' as const, label: 'Work Queue', icon: ClipboardList },
        { id: 'pa-dashboard' as const, label: 'Dashboard', icon: TrendingUp },
        { id: 'pa-mission-vision' as const, label: 'Mission Vision Values', icon: Heart },
      ]
    },
    {
      title: 'System Tools',
      items: [
        { id: 'overview-rcm-dashboard' as const, label: 'Overview RCM Dashboard', icon: BarChart3 },
        { id: 'surgical-prior-auth' as const, label: 'Surgery Auth', icon: Shield },
        { id: 'cohesive-kpi-dashboard' as const, label: 'Analytics Dashboard', icon: TrendingUp },
        { id: 'unified-tasks' as const, label: 'Task Generation', icon: Settings },
        { id: 'patient-workspace' as const, label: 'Patient Workspace', icon: Users },
        { id: 'welcome' as const, label: 'Welcome Guide', icon: Home },
      ]
    }
  ];

  const handleNavClick = (viewId: DashboardView) => {
    onViewChange?.(viewId);
  };

  return (
    <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-slate-800 border-r border-slate-700 overflow-y-auto">
      <div className="p-6">
        {/* User Info */}
        <div className="mb-6 p-4 bg-slate-700/50 rounded-lg">
          <div className="text-sm font-medium text-white mb-1">
            {physician?.name || 'Manoj Gurung, MD'}
          </div>
          <div className="text-xs text-gray-300">
            {physician?.specialization || 'Hospitalist'}
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="space-y-6">
          {navigationSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item, index) => {
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={`${item.id}-${index}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`
                        w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm transition-colors
                        ${isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-300 hover:text-white hover:bg-slate-700'
                        }
                      `}
                    >
                      <item.icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-700">
          <div className="text-xs text-gray-400 text-center">
            PA-UR Excellence Program
          </div>
          <div className="text-xs text-gray-500 text-center mt-1">
            Physician Advisor & Utilization Review
          </div>
        </div>
      </div>
    </div>
  );
}
