'use client';

import { Bell, User, LogOut, Home, Menu, X } from 'lucide-react';
import { Physician } from '@/components/auth/PhysicianLogin';
import { DashboardView } from '@/types/dashboard';
import { useState } from 'react';

interface HeaderProps {
  physician?: Physician;
  onViewChange?: (view: DashboardView) => void;
}

export function Header({ physician, onViewChange }: HeaderProps) {
  const [showQuickNav, setShowQuickNav] = useState(false);

  const handleLogout = () => {
    window.location.reload(); // Simple logout by refreshing the page
  };

  const quickNavItems = [
    { id: 'ur-dashboard' as const, label: 'UR Dashboard', icon: Home, action: () => onViewChange?.('ur-dashboard') },
    { id: 'pa-dashboard' as const, label: 'PA Dashboard', icon: User, action: () => onViewChange?.('pa-dashboard') },
  ];

  return (
    <header className="epic-header fixed w-full top-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Home className="w-6 h-6 text-blue-400 mr-3" />
            <h1 className="text-xl font-bold text-white">Manoj Gurung, MD & Yayra Musabek, MD UR-PA</h1>
          </div>

          {/* Quick Navigation - Apple Style */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Navigation placeholder for future features */}
          </div>

          <div className="flex items-center space-x-4">
            {/* Mobile Quick Nav Toggle */}
            <button
              onClick={() => setShowQuickNav(!showQuickNav)}
              className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors"
            >
              {showQuickNav ? <X size={20} /> : <Menu size={20} />}
            </button>

            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md relative transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div className="text-sm">
                  <div className="font-medium text-white">
                    {physician?.name || 'Physician Advisor'}
                  </div>
                  <div className="text-gray-300">
                    {physician?.specialization || 'Manoj Gurung, MD & Yayra Musabek, MD'}
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Quick Navigation Dropdown */}
        {showQuickNav && (
          <div className="md:hidden mt-4 bg-slate-800 rounded-lg shadow-lg border border-slate-600">
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-300 mb-3">Quick Navigation</h3>
              <div className="space-y-2">
                {quickNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="flex items-center space-x-3 p-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors w-full"
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
