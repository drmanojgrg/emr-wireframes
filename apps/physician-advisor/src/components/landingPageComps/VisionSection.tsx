'use client';

import React, { useState } from 'react';
import { 
  Brain, 
  MessageSquare, 
  FileText, 
  BarChart3, 
  Shield, 
  Zap,
  CheckCircle,
  Users,
  Clock,
  Target,
  Heart,
  Activity,
  TrendingUp
} from 'lucide-react';

interface VisionSectionProps {
  className?: string;
}

export default function VisionSection({ className = '' }: VisionSectionProps) {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Clinical Intelligence",
      description: "Advanced machine learning analyzes patient data, insurance policies, and medical guidelines to provide instant, accurate utilization review decisions.",
      benefits: [
        "99.2% accuracy in denial predictions",
        "Instant policy compliance verification", 
        "Real-time risk assessment scoring",
        "Automated clinical criteria matching"
      ],
      liveStats: {
        main: "247 cases currently",
        progress: 94,
        metrics: [
          { label: "Active Cases Processing", value: "247" },
          { label: "Faster Processing", value: "90%" },
          { label: "Accuracy Rate", value: "99.2%" },
          { label: "Revenue Recovered", value: "$2.4M" },
          { label: "Epic Wrestling", value: "Zero" }
        ]
      },
      color: "from-purple-600 to-blue-600"
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Seamless P2P Communication",
      description: "Built-in peer-to-peer communication tools that connect physicians instantly, eliminating phone tag and accelerating case resolution.",
      benefits: [
        "Instant physician-to-physician connection",
        "Integrated case history and documentation",
        "Real-time status tracking and notifications", 
        "Automated follow-up scheduling"
      ],
      color: "from-green-600 to-emerald-600"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Intelligent Documentation Engine",
      description: "Smart documentation that understands medical context and generates comprehensive reports automatically.",
      benefits: [
        "Auto-generated clinical summaries",
        "Evidence-based documentation templates",
        "Real-time compliance checking",
        "Seamless EHR integration"
      ],
      color: "from-blue-600 to-cyan-600"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Advanced Analytics Dashboard", 
      description: "Comprehensive insights into utilization patterns, denial trends, and performance metrics.",
      benefits: [
        "Real-time performance monitoring",
        "Predictive analytics for denial risk",
        "ROI tracking and optimization",
        "Custom reporting and alerts"
      ],
      color: "from-orange-600 to-red-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Enterprise Security & Compliance",
      description: "Bank-level security with healthcare-specific compliance features built-in.",
      benefits: [
        "HIPAA-compliant infrastructure",
        "End-to-end encryption", 
        "Audit trails and access controls",
        "SOC 2 Type II certified"
      ],
      color: "from-red-600 to-pink-600"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Epic Integration & Workflow",
      description: "Native integration with Epic systems, eliminating the need to switch between applications.",
      benefits: [
        "SMART on FHIR integration",
        "Single sign-on (SSO)",
        "Real-time data synchronization",
        "Custom workflow automation"
      ],
      color: "from-yellow-600 to-orange-600"
    }
  ];

  const clinicalProtocols = [
    {
      specialty: "Cardiology UR Protocols",
      accuracy: "99.4%",
      avgTime: "3.2 minutes",
      description: "Advanced cardiac case review with specialized protocols for interventional procedures, device implants, and complex cardiac surgeries.",
      procedures: [
        "Cardiac Cath",
        "TAVR/TMVR", 
        "Pacemaker/ICD",
        "Cardiac Surgery"
      ],
      support: [
        "Evidence-Based Guidelines",
        "Real-Time Policy Verification",
        "Automated Documentation", 
        "Appeal Optimization"
      ]
    },
    {
      specialty: "Neurology & Neurosurgery",
      accuracy: "98.9%",
      avgTime: "2.8 minutes"
    },
    {
      specialty: "Internal Medicine",
      accuracy: "99.1%", 
      avgTime: "2.5 minutes"
    },
    {
      specialty: "Surgical Procedures",
      accuracy: "99.3%",
      avgTime: "3.1 minutes"
    }
  ];

  const liveActivity = [
    {
      caseId: "UR-2024-0847",
      status: "APPROVED",
      procedure: "Cardiac Cath - LAD Intervention",
      time: "2.4 minutes",
      statusColor: "text-green-400"
    },
    {
      caseId: "UR-2024-0848", 
      status: "REVIEWING",
      procedure: "Spine Surgery - L4-L5 Fusion",
      time: "1.2 minutes",
      statusColor: "text-blue-400"
    },
    {
      caseId: "UR-2024-0849",
      status: "QUEUED", 
      procedure: "Stroke Care - tPA Protocol",
      time: "Awaiting review",
      statusColor: "text-yellow-400"
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 ${className}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Vision Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              VISION
            </span>
          </h2>
          <h3 className="text-3xl font-bold text-white mb-8">
            Purpose-Built for Healthcare Excellence
          </h3>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Every feature designed by healthcare professionals, for healthcare professionals. 
            No more wrestling with generic software that doesn't understand your workflow.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={() => setActiveFeature(index)}
              className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                activeFeature === index
                  ? 'bg-slate-700/50 border-blue-400/50 scale-105'
                  : 'bg-slate-800/30 border-slate-600/30 hover:border-slate-500/50'
              }`}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4`}>
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Active Feature Details */}
        <div className="bg-slate-800/50 border border-slate-600/50 rounded-2xl p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-2xl font-bold text-white mb-4">
                {features[activeFeature].title}
              </h4>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {features[activeFeature].description}
              </p>
              
              <h5 className="text-lg font-semibold text-white mb-4">Key Benefits:</h5>
              <ul className="space-y-2">
                {features[activeFeature].benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Stats for AI Feature */}
            {activeFeature === 0 && features[0].liveStats && (
              <div className="bg-slate-900/50 border border-slate-600/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h5 className="text-lg font-semibold text-white">Feature Spotlight</h5>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-sm font-medium">LIVE</span>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4">
                  Live AI analysis processing {features[0].liveStats.main}
                </p>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">AI Analysis Progress</span>
                    <span className="text-blue-400 font-bold">{features[0].liveStats.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${features[0].liveStats.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {features[0].liveStats.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-lg font-bold text-white">{metric.value}</div>
                      <div className="text-xs text-gray-400">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Simple closing message */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            The Future of Healthcare Technology
          </h3>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Built by healthcare professionals, for healthcare professionals.
          </p>
        </div>
      </div>
    </section>
  );
}