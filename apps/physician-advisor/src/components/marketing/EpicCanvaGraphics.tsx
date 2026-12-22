'use client';

import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Activity,
  Users,
  Clock,
  DollarSign,
  Shield,
  Target,
  Download,
  Share2,
  Edit3,
  Palette,
  RotateCcw,
  Save,
  Eye,
  Settings
} from 'lucide-react';

interface EpicDataPoint {
  id: string;
  timestamp: string;
  value: number;
  category: string;
  department: string;
  metadata?: Record<string, any>;
}

interface GraphicsTemplate {
  id: string;
  name: string;
  type: 'bar' | 'line' | 'donut' | 'metric' | 'heatmap' | 'timeline';
  layout: 'single' | 'grid-2x2' | 'grid-3x1' | 'dashboard';
  colorScheme: string[];
  background: string;
  dimensions: { width: number; height: number };
}

export function EpicCanvaGraphics() {
  const [epicData, setEpicData] = useState<EpicDataPoint[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('dashboard');
  const [isEditing, setIsEditing] = useState(false);
  const [customizations, setCustomizations] = useState({
    title: 'Hospital Operations Dashboard',
    colorScheme: 'blue',
    showMetrics: true,
    showTrends: true,
    department: 'all'
  });

  // Mock Epic EHR data simulation
  useEffect(() => {
    const generateEpicData = () => {
      const departments = ['Emergency', 'ICU', 'Surgery', 'Cardiology', 'Oncology'];
      const categories = ['Admissions', 'Discharges', 'Length of Stay', 'Readmissions', 'Denials'];

      const data: EpicDataPoint[] = [];

      for (let i = 0; i < 50; i++) {
        data.push({
          id: `epic-${i}`,
          timestamp: new Date(Date.now() - (i * 24 * 60 * 60 * 1000)).toISOString(),
          value: Math.floor(Math.random() * 100) + 10,
          category: categories[Math.floor(Math.random() * categories.length)],
          department: departments[Math.floor(Math.random() * departments.length)],
          metadata: {
            epicId: `EPIC${1000 + i}`,
            provider: `Dr. Smith${i % 5}`,
            unit: i % 2 === 0 ? 'patients' : 'percentage'
          }
        });
      }

      setEpicData(data);
    };

    generateEpicData();
  }, []);

  const templates: GraphicsTemplate[] = [
    {
      id: 'dashboard',
      name: 'Executive Dashboard',
      type: 'metric',
      layout: 'grid-2x2',
      colorScheme: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      dimensions: { width: 1200, height: 800 }
    },
    {
      id: 'operations',
      name: 'Operations Monitor',
      type: 'bar',
      layout: 'grid-3x1',
      colorScheme: ['#059669', '#0891B2', '#7C3AED'],
      background: 'white',
      dimensions: { width: 1400, height: 600 }
    },
    {
      id: 'clinical',
      name: 'Clinical Metrics',
      type: 'line',
      layout: 'single',
      colorScheme: ['#DC2626', '#EA580C', '#CA8A04'],
      background: 'linear-gradient(to right, #f8fafc, #e2e8f0)',
      dimensions: { width: 1000, height: 600 }
    },
    {
      id: 'financial',
      name: 'Financial Overview',
      type: 'donut',
      layout: 'grid-2x2',
      colorScheme: ['#16A34A', '#2563EB', '#9333EA', '#DC2626'],
      background: '#1F2937',
      dimensions: { width: 1200, height: 700 }
    }
  ];

  const colorSchemes = {
    blue: ['#3B82F6', '#1D4ED8', '#1E40AF', '#1E3A8A'],
    green: ['#10B981', '#059669', '#047857', '#065F46'],
    purple: ['#8B5CF6', '#7C3AED', '#6D28D9', '#5B21B6'],
    orange: ['#F59E0B', '#D97706', '#B45309', '#92400E'],
    medical: ['#DC2626', '#059669', '#3B82F6', '#7C3AED']
  };

  const getMetricsByDepartment = (department: string) => {
    const filtered = department === 'all'
      ? epicData
      : epicData.filter(d => d.department === department);

    return {
      admissions: filtered.filter(d => d.category === 'Admissions').length,
      avgLOS: filtered.filter(d => d.category === 'Length of Stay')
        .reduce((acc, curr) => acc + curr.value, 0) / Math.max(1, filtered.filter(d => d.category === 'Length of Stay').length),
      readmissionRate: filtered.filter(d => d.category === 'Readmissions')
        .reduce((acc, curr) => acc + curr.value, 0) / Math.max(1, filtered.filter(d => d.category === 'Readmissions').length),
      denialRate: filtered.filter(d => d.category === 'Denials')
        .reduce((acc, curr) => acc + curr.value, 0) / Math.max(1, filtered.filter(d => d.category === 'Denials').length)
    };
  };

  const renderDashboardGraphics = () => {
    const template = templates.find(t => t.id === selectedTemplate);
    const metrics = getMetricsByDepartment(customizations.department);

    return (
      <div
        className="w-full h-full rounded-2xl p-8 text-white relative overflow-hidden"
        style={{
          background: template?.background || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '600px'
        }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-12"></div>
        </div>

        {/* Header */}
        <div className="relative z-10 mb-8">
          <h1 className="text-4xl font-bold mb-2">{customizations.title}</h1>
          <p className="text-white/80">Real-time Epic EHR Integration • Live Dashboard</p>
        </div>

        {/* Main Metrics Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-white" />
              <div className="text-2xl font-bold">+12%</div>
            </div>
            <div className="text-3xl font-bold mb-1">{metrics.admissions}</div>
            <div className="text-white/80">Daily Admissions</div>
            <div className="mt-2 bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30">
            <div className="flex items-center justify-between mb-4">
              <Clock className="w-8 h-8 text-white" />
              <div className="text-2xl font-bold">-8%</div>
            </div>
            <div className="text-3xl font-bold mb-1">{metrics.avgLOS.toFixed(1)}</div>
            <div className="text-white/80">Avg Length of Stay</div>
            <div className="mt-2 bg-white/20 rounded-full h-2">
              <div className="bg-green-400 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30">
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-8 h-8 text-white" />
              <div className="text-2xl font-bold">-15%</div>
            </div>
            <div className="text-3xl font-bold mb-1">{metrics.readmissionRate.toFixed(1)}%</div>
            <div className="text-white/80">Readmission Rate</div>
            <div className="mt-2 bg-white/20 rounded-full h-2">
              <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30">
            <div className="flex items-center justify-between mb-4">
              <Shield className="w-8 h-8 text-white" />
              <div className="text-2xl font-bold">-22%</div>
            </div>
            <div className="text-3xl font-bold mb-1">{metrics.denialRate.toFixed(1)}%</div>
            <div className="text-white/80">Denial Rate</div>
            <div className="mt-2 bg-white/20 rounded-full h-2">
              <div className="bg-red-400 h-2 rounded-full" style={{ width: '30%' }}></div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trend Chart */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Weekly Trends
            </h3>
            <div className="h-40 flex items-end space-x-2">
              {[65, 78, 82, 91, 87, 94, 88].map((value, index) => (
                <div key={index} className="flex-1 bg-white/30 rounded-t" style={{ height: `${value}%` }}>
                  <div className="w-full bg-blue-400 rounded-t" style={{ height: '100%' }}></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-white/70">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

          {/* Department Breakdown */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Department Performance
            </h3>
            <div className="space-y-3">
              {['Emergency', 'ICU', 'Surgery', 'Cardiology'].map((dept, index) => {
                const performance = [92, 87, 95, 89][index];
                return (
                  <div key={dept}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">{dept}</span>
                      <span className="text-sm font-bold">{performance}%</span>
                    </div>
                    <div className="bg-white/20 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full"
                        style={{ width: `${performance}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Epic Integration Status */}
        <div className="absolute bottom-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
          <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
          Epic Live
        </div>
      </div>
    );
  };

  const exportGraphics = () => {
    // Simulate export functionality
    alert('Graphics exported! In production, this would generate a high-resolution image file.');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Epic Canva Graphics Studio</h1>
            <p className="text-gray-600">Create stunning dashboards with live Epic EHR data</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${isEditing ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
                }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditing ? 'Exit Edit' : 'Edit Mode'}</span>
            </button>
            <button
              onClick={exportGraphics}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Controls Panel */}
        {isEditing && (
          <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Customization Panel</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Template Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                <select
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  {templates.map(template => (
                    <option key={template.id} value={template.id}>
                      {template.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Scheme */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Color Scheme</label>
                <select
                  value={customizations.colorScheme}
                  onChange={(e) => setCustomizations({ ...customizations, colorScheme: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  {Object.keys(colorSchemes).map(scheme => (
                    <option key={scheme} value={scheme}>
                      {scheme.charAt(0).toUpperCase() + scheme.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Department Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  value={customizations.department}
                  onChange={(e) => setCustomizations({ ...customizations, department: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="all">All Departments</option>
                  <option value="Emergency">Emergency</option>
                  <option value="ICU">ICU</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Cardiology">Cardiology</option>
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dashboard Title</label>
                <input
                  type="text"
                  value={customizations.title}
                  onChange={(e) => setCustomizations({ ...customizations, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Graphics Canvas */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {renderDashboardGraphics()}
        </div>
      </div>

      {/* Epic Data Summary */}
      <div className="max-w-7xl mx-auto mt-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-600" />
            Epic EHR Data Integration Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{epicData.length}</div>
              <div className="text-gray-600">Data Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">5</div>
              <div className="text-gray-600">Departments</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">Real-time</div>
              <div className="text-gray-600">Updates</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">24/7</div>
              <div className="text-gray-600">Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
