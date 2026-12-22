'use client';

import React from 'react';
import { Shield, Zap, Users, Target, ArrowRight } from 'lucide-react';
import AnimatedWorkflow from '../hero/AnimatedWorkflow';

interface HeroSectionProps {
  isEpicEnvironment?: boolean;
  onGetStarted?: () => void;
}

export default function HeroSection({ isEpicEnvironment = false, onGetStarted }: HeroSectionProps) {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/30 to-slate-800 relative overflow-hidden flex items-center">
      {/* Animated Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-500/5 to-transparent rounded-full"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8 hero-slide-in-left">
            {/* Epic Environment Badge */}
            {isEpicEnvironment && (
              <div className="inline-flex items-center space-x-2 bg-green-900/30 border border-green-400/50 rounded-full px-4 py-2 float-up">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-300 font-medium text-sm">
                  Running in Epic Environment
                </span>
              </div>
            )}

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
                <span className="block">UR-PA</span>
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Workflow System
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed">
                A demonstration project showcasing streamlined utilization review and physician advisor workflows.
              </p>
              
              <p className="text-lg text-gray-400 max-w-2xl leading-relaxed mt-4">
                Created by <span className="text-blue-400 font-semibold">Dr. Manoj Gurung</span> & <span className="text-blue-400 font-semibold">Dr. Yayra Musabek</span>
                <br />
                <span className="text-sm">Physician Advisors specializing in Utilization Review, Appeals & Revenue Cycle Management</span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2"
              >
                <span>{isEpicEnvironment ? 'Launch Application' : 'View Demo Wireframe'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
           
            </div>

          </div>

          {/* Right Side - Animated Workflow */}
          <div className="lg:pl-8 hero-slide-in-right">
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl transform scale-110"></div>
              
              {/* Workflow Container */}
              <div className="relative bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 workflow-pulse">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    UR-PA Workflow Demo
                  </h3>
                  <p className="text-gray-400">
                    Sample workflow demonstration
                  </p>
                </div>
                
                <AnimatedWorkflow />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}