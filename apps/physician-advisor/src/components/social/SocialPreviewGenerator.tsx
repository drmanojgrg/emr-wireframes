'use client';

import React from 'react';
import { 
  Activity, 
  BarChart3, 
  Stethoscope, 
  Zap, 
  CheckCircle,
  TrendingUp,
  Shield
} from 'lucide-react';

// This component generates a social media preview image (1200x630)
// Can be used with tools like Puppeteer or similar to generate actual images
export default function SocialPreviewGenerator() {
  return (
    <div 
      className="relative w-[1200px] h-[630px] bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden"
      style={{ 
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-between h-full px-16">
        {/* Left Side - Text Content */}
        <div className="flex-1 max-w-2xl">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Kent Hospital</h1>
              <p className="text-blue-200 text-lg">UR-PA Platform</p>
            </div>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            AI-Powered Clinical
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Decision Support
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Revolutionary UR-PA workflow engine with real-time automation.
            <br />
            Transform healthcare operations with intelligent decision support.
          </p>

          {/* Key Metrics */}
          <div className="flex space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">94%</div>
              <div className="text-sm text-blue-200">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">2.3min</div>
              <div className="text-sm text-blue-200">Avg Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">247</div>
              <div className="text-sm text-blue-200">Cases/Day</div>
            </div>
          </div>
        </div>

        {/* Right Side - Workflow Visualization */}
        <div className="flex-1 max-w-lg">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-slate-700/50 p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Workflow Engine</h3>
                  <p className="text-xs text-gray-400">Real-time processing</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-400 font-medium">Active</span>
              </div>
            </div>

            {/* Workflow Steps */}
            <div className="space-y-3">
              {[
                { icon: BarChart3, title: 'Blitz Review', status: 'completed', color: 'green' },
                { icon: CheckCircle, title: 'Case Assessment', status: 'current', color: 'blue' },
                { icon: Stethoscope, title: 'PA Review', status: 'current', color: 'blue' },
                { icon: Shield, title: 'Compliance Check', status: 'pending', color: 'gray' },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-3 rounded-xl ${
                      step.status === 'current' 
                        ? 'bg-blue-500/20 border border-blue-400/50' 
                        : 'bg-slate-700/30'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      step.color === 'green' ? 'bg-green-500/20 text-green-400' :
                      step.color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-white">{step.title}</div>
                    </div>
                    {step.status === 'completed' && (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    )}
                    {step.status === 'current' && (
                      <div className="w-4 h-4 border-2 border-blue-400 rounded-full animate-spin border-t-transparent"></div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Stats */}
            <div className="mt-6 pt-4 border-t border-slate-600/50">
              <div className="flex justify-between text-center">
                <div>
                  <div className="text-lg font-bold text-white">Real-time</div>
                  <div className="text-xs text-gray-400">Processing</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-green-400">99.8%</div>
                  <div className="text-xs text-gray-400">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Brand */}
      <div className="absolute bottom-6 left-16 flex items-center space-x-2 text-blue-200">
        <TrendingUp className="w-5 h-5" />
        <span className="text-sm font-medium">kent-hospital-urpa.vercel.app</span>
      </div>

      {/* Floating Action Indicators */}
      <div className="absolute top-6 right-6 space-y-2">
        <div className="bg-green-500 text-white p-2 rounded-full shadow-lg">
          <Zap className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}