'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  Activity, 
  AlertTriangle,
  BarChart3,
  PieChart,
  Clock,
  Database
} from 'lucide-react';
import { memoryService, MemoryStats } from '@/services/memoryService';

export default function MemoryAnalytics() {
  const [stats, setStats] = useState<MemoryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month' | 'all'>('week');

  useEffect(() => {
    loadStats();
  }, [timeRange]);

  const loadStats = async () => {
    try {
      setLoading(true);
      const statsData = await memoryService.getMemoryStats();
      setStats(statsData);
    } catch (error) {
      console.error('Error loading memory analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProductivityInsights = () => {
    if (!stats) return null;

    const insights = [];
    
    if (stats.edits_today > 20) {
      insights.push({
        type: 'high_activity',
        message: 'High activity day - excellent productivity!',
        icon: TrendingUp,
        color: 'text-green-600'
      });
    }
    
    if (stats.ai_assistance_usage > stats.total_edits * 0.5) {
      insights.push({
        type: 'ai_heavy',
        message: 'Heavy AI usage - consider reviewing generated content',
        icon: BarChart3,
        color: 'text-blue-600'
      });
    }
    
    if (stats.compliance_violations > 0) {
      insights.push({
        type: 'compliance_alert',
        message: `${stats.compliance_violations} compliance violations detected`,
        icon: AlertTriangle,
        color: 'text-red-600'
      });
    }

    return insights;
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  const insights = getProductivityInsights();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Memory Analytics</h2>
          <p className="text-gray-600">AI-powered insights from your editing patterns</p>
        </div>
        
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as any)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="all">All Time</option>
        </select>
      </div>

      {/* Insights Cards */}
      {insights && insights.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((insight, index) => {
            const IconComponent = insight.icon;
            return (
              <div key={index} className="bg-white p-4 rounded-lg shadow border">
                <div className="flex items-center">
                  <IconComponent className={`w-6 h-6 ${insight.color}`} />
                  <span className={`ml-3 text-sm font-medium ${insight.color}`}>
                    {insight.message}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Activity Overview */}
          <div className="bg-white p-6 rounded-lg shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Edit Velocity</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.edits_today > 0 ? (stats.edits_today / 8).toFixed(1) : '0.0'}
                </p>
                <p className="text-xs text-gray-500">edits per hour</p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          {/* AI Efficiency */}
          <div className="bg-white p-6 rounded-lg shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">AI Efficiency</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.total_edits > 0 ? Math.round((stats.ai_assistance_usage / stats.total_edits) * 100) : 0}%
                </p>
                <p className="text-xs text-gray-500">AI-assisted edits</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
          </div>

          {/* Quality Score */}
          <div className="bg-white p-6 rounded-lg shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Quality Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.total_edits > 0 ? Math.max(0, 100 - (stats.compliance_violations / stats.total_edits) * 100).toFixed(0) : '100'}%
                </p>
                <p className="text-xs text-gray-500">compliance rate</p>
              </div>
              <PieChart className="w-8 h-8 text-green-500" />
            </div>
          </div>

          {/* Memory Usage */}
          <div className="bg-white p-6 rounded-lg shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Memory Usage</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(stats.total_edits * 0.5)}KB
                </p>
                <p className="text-xs text-gray-500">storage used</p>
              </div>
              <Database className="w-8 h-8 text-orange-500" />
            </div>
          </div>
        </div>
      )}

      {/* Top Editors */}
      {stats && stats.top_editors.length > 0 && (
        <div className="bg-white rounded-lg shadow border">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Most Active Editors</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {stats.top_editors.slice(0, 5).map((editor, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                      index === 0 ? 'bg-yellow-500' : 
                      index === 1 ? 'bg-gray-400' : 
                      index === 2 ? 'bg-amber-600' : 'bg-blue-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{editor.userId}</p>
                      <p className="text-xs text-gray-500">{editor.userRole}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{editor.count} edits</p>
                    <p className="text-xs text-gray-500">
                      {Math.round((editor.count / stats.total_edits) * 100)}% of total
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Most Edited Entities */}
      {stats && stats.most_edited_entities.length > 0 && (
        <div className="bg-white rounded-lg shadow border">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Most Edited Entities</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stats.most_edited_entities.slice(0, 6).map((entity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{entity.entityType}</p>
                    <p className="text-xs text-gray-500">{entity.entityId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{entity.count}</p>
                    <p className="text-xs text-gray-500">edits</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Memory Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start">
          <Database className="w-6 h-6 text-blue-600 mt-1" />
          <div className="ml-3">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Memory System Tips</h3>
            <ul className="space-y-1 text-sm text-blue-800">
              <li>• All edits are automatically tracked for compliance and audit purposes</li>
              <li>• AI-assisted actions are flagged for human review when necessary</li>
              <li>• PHI is automatically detected and flagged in compliance checks</li>
              <li>• Memory data can be exported for regulatory reporting</li>
              <li>• Session-based tracking helps identify workflow patterns</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
