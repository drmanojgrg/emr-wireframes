'use client';

import React, { useState } from 'react';
import { 
  CENTRAL_KPI_DATA, 
  getKPIsByRole, 
  getKPIsByFunctionalCategory, 
  getKPIsByRoleAndCategory,
  RoleCategory,
  FunctionalCategory,
  CentralKPIDefinition 
} from '@/types/centralizedKPIs';
import { 
  Eye, 
  XCircle, 
  Phone, 
  TrendingUp, 
  TrendingDown,
  Activity, 
  Clock, 
  CheckCircle, 
  BarChart3,
  Calendar,
  Target,
  AlertTriangle,
  Info,
  DollarSign,
  Stethoscope,
  FileText,
  Shield,
  Search,
  Filter,
  RefreshCw,
  MousePointer,
  HelpCircle,
  ArrowRight,
  Zap,
  Users
} from 'lucide-react';

interface CohesiveKPIDashboardProps {
  role: RoleCategory;
  lastUpdated?: Date;
  showAdvanced?: boolean;
}

interface KPITooltipProps {
  kpi: CentralKPIDefinition | null;
  visible: boolean;
  position: { x: number; y: number };
}

const KPITooltip: React.FC<KPITooltipProps> = ({ kpi, visible, position }) => {
  if (!visible || !kpi) return null;

  return (
    <div 
      className="fixed z-50 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 p-6 pointer-events-none"
      style={{ 
        left: Math.max(10, Math.min(position.x - 192, window.innerWidth - 410)),
        top: Math.max(10, position.y - 10),
        maxHeight: '80vh',
        overflowY: 'auto'
      }}
    >
      {/* Simple Header for Testing */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{kpi.title}</h3>
        <p className="text-sm text-gray-600">{kpi.description}</p>
      </div>

      {/* Current Performance */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-gray-600">Current</span>
            <div className="text-xl font-bold text-gray-900">{kpi.currentValue}</div>
          </div>
          <div>
            <span className="text-sm text-gray-600">Target</span>
            <div className="text-lg font-semibold text-blue-600">{kpi.target}</div>
          </div>
        </div>
      </div>

      {/* What It Means */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">What It Means</h4>
        <p className="text-sm text-gray-700">{kpi.tooltip?.whatItMeans || 'No description available'}</p>
      </div>
    </div>
  );
};

interface KPICardProps {
  kpi: CentralKPIDefinition;
  onHover: (event: React.MouseEvent, kpi: CentralKPIDefinition | null) => void;
}

const KPICard: React.FC<KPICardProps> = ({ kpi, onHover }) => {
  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      'Eye': Eye,
      'XCircle': XCircle,
      'Phone': Phone,
      'CheckCircle': CheckCircle,
      'Clock': Clock,
      'Zap': Zap,
      'FileText': FileText,
      'Shield': Shield,
      'DollarSign': DollarSign,
      'BarChart3': BarChart3
    };
    const IconComponent = iconMap[iconName] || Activity;
    return <IconComponent className="w-5 h-5" />;
  };

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'blue': 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100',
      'green': 'bg-green-50 border-green-200 text-green-800 hover:bg-green-100',
      'orange': 'bg-orange-50 border-orange-200 text-orange-800 hover:bg-orange-100',
      'purple': 'bg-purple-50 border-purple-200 text-purple-800 hover:bg-purple-100',
      'red': 'bg-red-50 border-red-200 text-red-800 hover:bg-red-100'
    };
    return colorMap[color] || 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100';
  };

  const getIconColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'blue': 'text-blue-600',
      'green': 'text-green-600',
      'orange': 'text-orange-600',
      'purple': 'text-purple-600',
      'red': 'text-red-600'
    };
    return colorMap[color] || 'text-gray-600';
  };

  return (
    <div 
      className={`rounded-lg border-2 p-6 transition-all duration-200 transform hover:scale-105 hover:shadow-lg cursor-help ${getColorClasses(kpi.color)}`}
      onMouseEnter={(e) => onHover(e, kpi)}
      onMouseLeave={(e) => onHover(e, null)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg bg-white ${getIconColorClasses(kpi.color)}`}>
            {getIconComponent(kpi.icon)}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-medium">{kpi.title}</h3>
              <Info className="w-3 h-3 opacity-50" />
            </div>
            <div className="text-2xl font-bold mt-1">
              {kpi.currentValue}
              <span className="text-sm font-normal ml-2 opacity-75">
                / {kpi.target}
              </span>
            </div>
            {kpi.subtitle && <p className="text-xs mt-1 opacity-80">{kpi.subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {kpi.trend === 'up' && <TrendingUp className="w-4 h-4" />}
          {kpi.trend === 'down' && <TrendingDown className="w-4 h-4" />}
          {kpi.trend === 'neutral' && <ArrowRight className="w-4 h-4" />}
        </div>
      </div>
    </div>
  );
};

export const CohesiveKPIDashboard: React.FC<CohesiveKPIDashboardProps> = ({
  role,
  lastUpdated = new Date(),
  showAdvanced = true
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FunctionalCategory | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [hoveredKPI, setHoveredKPI] = useState<CentralKPIDefinition | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const categories = [
    { id: 'all' as const, label: 'All KPIs', icon: BarChart3, color: 'bg-slate-600' },
    { id: 'financial' as const, label: 'Financial Impact', icon: DollarSign, color: 'bg-green-600' },
    { id: 'operational' as const, label: 'Operations', icon: Clock, color: 'bg-purple-600' },
    { id: 'quality' as const, label: 'Quality Metrics', icon: Target, color: 'bg-blue-600' },
    { id: 'compliance' as const, label: 'Compliance', icon: Shield, color: 'bg-orange-600' }
  ];

  const getRoleDisplayName = (roleCategory: RoleCategory) => {
    switch (roleCategory) {
      case 'UR': return 'Utilization Review';
      case 'PA': return 'Physician Advisor';
      case 'SHARED': return 'Integrated UR-PA';
      default: return 'Dashboard';
    }
  };

  const getFilteredKPIs = () => {
    let kpis = getKPIsByRole(role);
    
    if (selectedCategory !== 'all') {
      kpis = kpis.filter(kpi => kpi.functionalCategory === selectedCategory);
    }
    
    if (searchTerm) {
      kpis = kpis.filter(kpi => 
        kpi.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        kpi.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return kpis;
  };

  const handleKPIHover = (event: React.MouseEvent, kpi: CentralKPIDefinition | null) => {
    if (kpi) {
      const rect = event.currentTarget.getBoundingClientRect();
      setTooltipPosition({
        x: rect.left + rect.width / 2,
        y: rect.top + window.scrollY
      });
      setHoveredKPI(kpi);
    } else {
      setHoveredKPI(null);
    }
  };

  const filteredKPIs = getFilteredKPIs();
  const primaryKPIs = filteredKPIs.filter(kpi => kpi.roleCategory === 'SHARED' || kpi.roleCategory === role);
  const secondaryKPIs = filteredKPIs.filter(kpi => kpi.functionalCategory !== 'financial');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6 space-y-8">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl border border-white/20 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              {getRoleDisplayName(role)} KPI Dashboard
            </h1>
            <p className="text-blue-100 text-lg mt-2 flex items-center">
              <MousePointer className="w-5 h-5 mr-2" />
              Hover over any metric for detailed benchmarks, guidance, and context
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 border border-white/30">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-100">Last Updated</div>
              <div className="font-semibold">{lastUpdated.toLocaleTimeString()}</div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-blue-300" />
            <input
              type="text"
              placeholder="Search KPIs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-blue-200" />
            <span className="text-sm text-blue-200">Filter by category:</span>
          </div>
        </div>
      </div>

      {/* Enhanced Category Filter */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
        <div className="flex flex-wrap gap-3">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg ${
                  selectedCategory === category.id
                    ? `${category.color} text-white shadow-xl`
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
                {selectedCategory === category.id && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <div className="p-2 bg-blue-600 rounded-lg mr-3">
              <Target className="w-6 h-6 text-white" />
            </div>
            {getRoleDisplayName(role)} Performance Indicators
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <HelpCircle className="w-4 h-4" />
            <span>Hover for detailed insights • {filteredKPIs.length} metrics</span>
          </div>
        </div>
        
        {filteredKPIs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-2">No KPIs found</div>
            <div className="text-sm text-gray-400">Try adjusting your search or category filter</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredKPIs.map((kpi) => (
              <KPICard
                key={kpi.id}
                kpi={kpi}
                onHover={handleKPIHover}
              />
            ))}
          </div>
        )}
      </div>

      {/* KPI Summary */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 shadow-lg border border-green-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <div className="p-2 bg-green-600 rounded-lg mr-3">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          Performance Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-5 text-center shadow-lg border border-green-100">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {filteredKPIs.filter(kpi => kpi.status === 'excellent' || kpi.status === 'good').length}
            </div>
            <div className="text-sm text-gray-600 font-medium">KPIs On/Above Target</div>
          </div>
          <div className="bg-white rounded-xl p-5 text-center shadow-lg border border-green-100">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {filteredKPIs.filter(kpi => kpi.status === 'acceptable').length}
            </div>
            <div className="text-sm text-gray-600 font-medium">KPIs Acceptable</div>
          </div>
          <div className="bg-white rounded-xl p-5 text-center shadow-lg border border-green-100">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {filteredKPIs.filter(kpi => kpi.status === 'warning' || kpi.status === 'critical').length}
            </div>
            <div className="text-sm text-gray-600 font-medium">KPIs Need Attention</div>
          </div>
          <div className="bg-white rounded-xl p-5 text-center shadow-lg border border-green-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">{filteredKPIs.length}</div>
            <div className="text-sm text-gray-600 font-medium">Total Active KPIs</div>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      <KPITooltip
        kpi={hoveredKPI}
        visible={!!hoveredKPI}
        position={tooltipPosition}
      />
    </div>
  );
};

export default CohesiveKPIDashboard;
