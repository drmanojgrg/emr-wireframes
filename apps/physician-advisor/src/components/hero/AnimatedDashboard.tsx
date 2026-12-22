'use client';

import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Activity,
  Heart,
  Zap,
  Target,
  Shield,
  PieChart,
  Calendar,
  FileText
} from 'lucide-react';

interface MetricData {
  id: string;
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: any;
  color: string;
  description: string;
}

interface ChartData {
  name: string;
  value: number;
  color: string;
}

interface AnimatedDashboardProps {
  className?: string;
  autoAnimate?: boolean;
  showCharts?: boolean;
}

const metricsData: MetricData[] = [
  {
    id: 'denial-rate',
    title: 'Denial Rate',
    value: '8.2%',
    change: -2.1,
    trend: 'down',
    icon: Shield,
    color: 'from-green-500 to-emerald-500',
    description: 'Reduced denials this month'
  },
  {
    id: 'observation-rate',
    title: 'Obs Rate',
    value: '12.4%',
    change: -0.8,
    trend: 'down',
    icon: Heart,
    color: 'from-blue-500 to-cyan-500',
    description: 'Optimized observation status'
  },
  {
    id: 'revenue-impact',
    title: 'Revenue Impact',
    value: '$2.4M',
    change: 15.3,
    trend: 'up',
    icon: DollarSign,
    color: 'from-purple-500 to-pink-500',
    description: 'Revenue captured this quarter'
  },
  {
    id: 'case-volume',
    title: 'Cases Today',
    value: '247',
    change: 8.2,
    trend: 'up',
    icon: FileText,
    color: 'from-orange-500 to-red-500',
    description: 'Active case management'
  },
  {
    id: 'avg-los',
    title: 'Avg LOS',
    value: '3.2d',
    change: -0.3,
    trend: 'down',
    icon: Clock,
    color: 'from-indigo-500 to-blue-500',
    description: 'Length of stay optimization'
  },
  {
    id: 'compliance',
    title: 'Compliance',
    value: '98.7%',
    change: 1.2,
    trend: 'up',
    icon: CheckCircle,
    color: 'from-teal-500 to-green-500',
    description: 'Medicare compliance score'
  }
];

const chartData: ChartData[] = [
  { name: 'IP Admits', value: 45, color: '#3b82f6' },
  { name: 'Observation', value: 28, color: '#8b5cf6' },
  { name: 'ED Holds', value: 18, color: '#f59e0b' },
  { name: 'Transfers', value: 9, color: '#10b981' }
];

const AnimatedDashboard: React.FC<AnimatedDashboardProps> = ({
  className = '',
  autoAnimate = true,
  showCharts = true
}) => {
  const [activeMetric, setActiveMetric] = useState(0);
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});
  const [chartAnimation, setChartAnimation] = useState(0);

  useEffect(() => {
    if (!autoAnimate) return;

    const interval = setInterval(() => {
      setActiveMetric(prev => (prev + 1) % metricsData.length);
      setChartAnimation(prev => (prev + 1) % 100);
    }, 2000);

    return () => clearInterval(interval);
  }, [autoAnimate]);

  useEffect(() => {
    // Animate metric values on mount
    metricsData.forEach((metric, index) => {
      setTimeout(() => {
        setAnimatedValues(prev => ({
          ...prev,
          [metric.id]: 100
        }));
      }, index * 200);
    });
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-400';
      case 'down': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Main Dashboard Container */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-slate-700/50 p-8 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-blue-600/5 rounded-3xl"></div>
        <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-full blur-2xl animate-pulse"></div>
        
        {/* Header */}
        <div className="relative z-10 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Performance Dashboard</h3>
                <p className="text-sm text-gray-400">Real-time analytics & insights</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400 font-medium">Live</span>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {metricsData.map((metric, index) => {
            const Icon = metric.icon;
            const isActive = index === activeMetric;
            const animationProgress = animatedValues[metric.id] || 0;
            
            return (
              <div
                key={metric.id}
                className={`relative p-4 rounded-xl border transition-all duration-500 ${
                  isActive 
                    ? 'bg-slate-700/70 border-purple-400/50 transform scale-105 shadow-xl' 
                    : 'bg-slate-800/30 border-slate-600/30 hover:bg-slate-700/40'
                }`}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Metric Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${metric.color} bg-opacity-20`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(metric.trend)}
                    <span className={`text-xs font-medium ${getTrendColor(metric.trend)}`}>
                      {metric.change > 0 ? '+' : ''}{metric.change}%
                    </span>
                  </div>
                </div>

                {/* Metric Value */}
                <div className="mb-2">
                  <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                  <div className="text-xs text-gray-400">{metric.title}</div>
                </div>

                {/* Progress Indicator */}
                <div className="w-full bg-slate-700 rounded-full h-1">
                  <div 
                    className={`h-1 rounded-full bg-gradient-to-r ${metric.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${animationProgress}%` }}
                  ></div>
                </div>

                {/* Active Pulse Effect */}
                {isActive && (
                  <div className="absolute inset-0 rounded-xl border-2 border-purple-400 animate-ping opacity-75"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Chart Section */}
        {showCharts && (
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart Visualization */}
            <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-600/30">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-white">Case Distribution</h4>
                <PieChart className="w-5 h-5 text-purple-400" />
              </div>
              <div className="space-y-3">
                {chartData.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm text-gray-300">{item.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-700 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            backgroundColor: item.color,
                            width: `${(item.value * (chartAnimation / 100 + 1)) % 100}%`
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-white">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-time Activity Feed */}
            <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-600/30">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-white">Live Activity</h4>
                <Activity className="w-5 h-5 text-green-400 animate-pulse" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <div className="flex-1">
                    <div className="text-sm text-white">Case Approved</div>
                    <div className="text-xs text-gray-400">Patient #12847 - Surgery Auth</div>
                  </div>
                  <div className="text-xs text-gray-400">2m ago</div>
                </div>
                
                <div className="flex items-center space-x-3 p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <div className="flex-1">
                    <div className="text-sm text-white">Review Pending</div>
                    <div className="text-xs text-gray-400">Patient #12848 - Obs Review</div>
                  </div>
                  <div className="text-xs text-gray-400">5m ago</div>
                </div>
                
                <div className="flex items-center space-x-3 p-2 bg-orange-500/10 rounded-lg border border-orange-500/20">
                  <AlertTriangle className="w-4 h-4 text-orange-400" />
                  <div className="flex-1">
                    <div className="text-sm text-white">Attention Needed</div>
                    <div className="text-xs text-gray-400">Patient #12849 - Extended LOS</div>
                  </div>
                  <div className="text-xs text-gray-400">8m ago</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Summary */}
        <div className="relative z-10 mt-8 pt-6 border-t border-slate-600/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-lg font-bold text-white">24/7</div>
                <div className="text-xs text-gray-400">Monitoring</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-400">99.8%</div>
                <div className="text-xs text-gray-400">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-400">Real-time</div>
                <div className="text-xs text-gray-400">Analytics</div>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Success Indicators */}
      <div className="absolute -top-4 -left-4 space-y-2">
        <div className="bg-green-500 text-white p-2 rounded-full shadow-lg animate-bounce">
          <Target className="w-4 h-4" />
        </div>
        <div className="bg-purple-500 text-white p-2 rounded-full shadow-lg animate-pulse">
          <Zap className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default AnimatedDashboard;
