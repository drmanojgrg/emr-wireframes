'use client';

import React, { useState } from 'react';
import { 
  Heart,
  Brain,
  Stethoscope,
  FileText,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Users,
  Shield
} from 'lucide-react';

interface ClinicalCapabilitiesProps {
  className?: string;
}

export default function ClinicalCapabilities({ className = '' }: ClinicalCapabilitiesProps) {
  const [activeCapability, setActiveCapability] = useState(0);

  const capabilities = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Cardiology Reviews",
      description: "Utilization review workflows for cardiac procedures including interventional cardiology and cardiac surgeries.",
      specialties: ["Cardiac Cath", "TAVR/TMVR", "Pacemaker/ICD", "Cardiac Surgery"],
      accuracy: "Sample",
      avgTime: "Demo",
      color: "from-red-600 to-pink-600"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Neurology & Neurosurgery",
      description: "Assessment workflows for neurological conditions and neurosurgical procedures.",
      specialties: ["Stroke Care", "Craniotomy", "Spine Surgery", "Seizure Monitoring"],
      accuracy: "Sample",
      avgTime: "Demo",
      color: "from-purple-600 to-blue-600"
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Internal Medicine",
      description: "Review workflows for complex internal medicine cases and chronic condition management.",
      specialties: ["Sepsis Care", "Multi-organ Failure", "Chronic Disease", "Complex Medical"],
      accuracy: "Sample",
      avgTime: "Demo",
      color: "from-green-600 to-emerald-600"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Surgical Procedures",
      description: "Review protocols for orthopedic, general surgery, and operative procedures.",
      specialties: ["Orthopedic", "General Surgery", "Trauma Surgery", "Emergency Procedures"],
      accuracy: "Sample",
      avgTime: "Demo",
      color: "from-orange-600 to-yellow-600"
    }
  ];

  const activeCapabilityData = capabilities[activeCapability];

  return (
    <section className={`py-20 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-800 relative overflow-hidden ${className}`}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Clinical{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Demonstration of comprehensive utilization review workflows supporting multiple clinical specialties.
          </p>
        </div>

        {/* Specialty Selection */}
        <div className="mb-12">
          <div className="grid md:grid-cols-4 gap-4">
            {capabilities.map((capability, index) => (
              <button
                key={index}
                onClick={() => setActiveCapability(index)}
                className={`p-6 rounded-xl border transition-all duration-300 text-left ${
                  activeCapability === index
                    ? 'bg-gradient-to-r ' + capability.color + ' border-transparent text-white shadow-lg transform scale-105'
                    : 'bg-slate-800/30 border-slate-700 text-gray-400 hover:border-slate-600 hover:text-white'
                }`}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className={`flex-shrink-0 ${activeCapability === index ? 'text-white' : 'text-gray-400'}`}>
                    {capability.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">
                      {capability.title}
                    </h3>
                    <div className="space-y-1">
                      <div className="text-sm opacity-80">
                        Accuracy: {capability.accuracy}
                      </div>
                      <div className="text-sm opacity-80">
                        Avg: {capability.avgTime}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Capability Details */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Capability Details */}
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${activeCapabilityData.color} rounded-2xl flex items-center justify-center text-white`}>
                  {activeCapabilityData.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">
                    {activeCapabilityData.title}
                  </h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-green-400 font-semibold">
                      {activeCapabilityData.accuracy} Accuracy
                    </span>
                    <span className="text-blue-400 font-semibold">
                      {activeCapabilityData.avgTime} Avg
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {activeCapabilityData.description}
              </p>

              {/* Specialty Areas */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">Supported Specialties:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {activeCapabilityData.specialties.map((specialty, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Decision Support */}
              <div className="bg-slate-900/50 border border-slate-600/50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4">Clinical Decision Support:</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Evidence-Based Guidelines</span>
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Real-Time Policy Verification</span>
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Automated Documentation</span>
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Appeal Optimization</span>
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Clinical Dashboard */}
            <div className="lg:pl-8">
              <div className={`bg-gradient-to-br ${activeCapabilityData.color} rounded-3xl p-8 text-white relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `
                      linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}></div>
                </div>

                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-6">Live Clinical Activity</h4>
                  
                  {/* Active Cases */}
                  <div className="space-y-4 mb-6">
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Case #UR-2024-0847</span>
                        <span className="text-xs bg-green-500/20 px-2 py-1 rounded">APPROVED</span>
                      </div>
                      <div className="text-sm opacity-90">Cardiac Cath - LAD Intervention</div>
                      <div className="text-xs opacity-75 mt-1">Reviewed in 2.4 minutes</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Case #UR-2024-0848</span>
                        <span className="text-xs bg-yellow-500/20 px-2 py-1 rounded">REVIEWING</span>
                      </div>
                      <div className="text-sm opacity-90">Spine Surgery - L4-L5 Fusion</div>
                      <div className="text-xs opacity-75 mt-1">In progress - 1.2 minutes</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Case #UR-2024-0849</span>
                        <span className="text-xs bg-blue-500/20 px-2 py-1 rounded">QUEUED</span>
                      </div>
                      <div className="text-sm opacity-90">Stroke Care - tPA Protocol</div>
                      <div className="text-xs opacity-75 mt-1">Awaiting review</div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-black">{activeCapabilityData.accuracy}</div>
                      <div className="text-xs opacity-80">Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-black">{activeCapabilityData.avgTime}</div>
                      <div className="text-xs opacity-80">Avg Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-black">24/7</div>
                      <div className="text-xs opacity-80">Available</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}