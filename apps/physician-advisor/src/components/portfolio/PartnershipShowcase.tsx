'use client';

import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Shield, 
  Users, 
  Target, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Zap,
  Award,
  Globe,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';

export function PartnershipShowcase() {
  const metrics = [
    {
      title: 'Revenue Protection',
      value: '$2.5M',
      period: 'Annual Savings',
      improvement: '+25%',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Efficiency Gains',
      value: '40%',
      period: 'Reduction in Manual Reviews',
      improvement: 'Time Saved',
      icon: Zap,
      color: 'blue'
    },
    {
      title: 'Compliance Rate',
      value: '98.5%',
      period: 'Medicare IPO Compliance',
      improvement: '+15%',
      icon: Shield,
      color: 'purple'
    },
    {
      title: 'Decision Speed',
      value: '60%',
      period: 'Faster Review Cycles',
      improvement: 'Improved',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  const capabilities = [
    {
      category: 'Revenue Cycle Optimization',
      items: [
        'Observation Rate Management (18-22% target)',
        'Denial Rate Reduction (<5% achieved)',
        'Case Mix Index Optimization',
        'DSH Maximization for Medicaid populations'
      ],
      icon: DollarSign,
      color: 'green'
    },
    {
      category: 'Workflow Automation',
      items: [
        'Smart Triggers for case identification',
        'Real-time alerts and notifications',
        'Integrated dashboard visibility',
        'Automated task management and routing'
      ],
      icon: Zap,
      color: 'blue'
    },
    {
      category: 'Compliance Management',
      items: [
        'Medicare IPO 100% compliance tracking',
        '2MN Rule automated compliance checks',
        'Documentation quality systematic auditing',
        'Regulatory reporting automation'
      ],
      icon: Shield,
      color: 'purple'
    },
    {
      category: 'Data Analytics & Insights',
      items: [
        'Real-time KPI benchmarking',
        'Predictive denial risk analytics',
        'Operational trend analysis',
        'Measurable ROI tracking'
      ],
      icon: BarChart3,
      color: 'orange'
    }
  ];

  const partnershipPhases = [
    {
      phase: 'Assessment & Planning',
      duration: '2-4 weeks',
      activities: [
        'Current state analysis',
        'Gap identification',
        'ROI projection',
        'Implementation roadmap'
      ]
    },
    {
      phase: 'Core Implementation',
      duration: '8-12 weeks',
      activities: [
        'Workflow automation setup',
        'Dashboard development',
        'System integration',
        'Staff training & onboarding'
      ]
    },
    {
      phase: 'Optimization',
      duration: '4-6 weeks',
      activities: [
        'Performance tuning',
        'Advanced analytics',
        'Custom feature development',
        'Go-live support'
      ]
    },
    {
      phase: 'Ongoing Partnership',
      duration: 'Continuous',
      activities: [
        'Monitoring & optimization',
        'Performance reviews',
        'System enhancements',
        'Strategic planning'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-6">
              Hospital System Optimization Partnership
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Demonstrating how strategic partnerships between technology experts and healthcare operations 
              specialists can transform hospital efficiency, compliance, and financial performance.
            </p>
            <div className="flex items-center justify-center space-x-8 text-blue-100">
              <div className="flex items-center space-x-2">
                <Users className="w-6 h-6" />
                <span className="text-lg">Technology Innovation</span>
              </div>
              <div className="text-3xl">+</div>
              <div className="flex items-center space-x-2">
                <Award className="w-6 h-6" />
                <span className="text-lg">Healthcare Operations</span>
              </div>
              <div className="text-3xl">=</div>
              <div className="flex items-center space-x-2">
                <Target className="w-6 h-6" />
                <span className="text-lg">Operational Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Proven Impact</h2>
          <p className="text-xl text-gray-600">Measurable results from hospital system optimizations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const colorClasses = {
              green: 'bg-green-500',
              blue: 'bg-blue-500',
              purple: 'bg-purple-500',
              orange: 'bg-orange-500'
            };

            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-xl ${colorClasses[metric.color as keyof typeof colorClasses]} text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-green-600 font-bold text-sm">
                    {metric.improvement}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {metric.value}
                </div>
                <div className="text-gray-600 font-medium mb-1">
                  {metric.period}
                </div>
                <div className="text-sm text-gray-500">
                  {metric.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Capabilities Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Capabilities</h2>
            <p className="text-xl text-gray-600">Comprehensive hospital system optimization expertise</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              const colorClasses = {
                green: 'text-green-600 bg-green-100',
                blue: 'text-blue-600 bg-blue-100',
                purple: 'text-purple-600 bg-purple-100',
                orange: 'text-orange-600 bg-orange-100'
              };

              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-3 rounded-xl ${colorClasses[capability.color as keyof typeof colorClasses]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {capability.category}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {capability.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Implementation Timeline */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Partnership Implementation</h2>
            <p className="text-xl text-gray-300">Structured approach to hospital system transformation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipPhases.map((phase, index) => (
              <div key={index} className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-blue-400">
                    {index + 1}
                  </div>
                  <div className="text-sm text-gray-400">
                    {phase.duration}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-4">
                  {phase.phase}
                </h3>
                <ul className="space-y-2">
                  {phase.activities.map((activity, activityIndex) => (
                    <li key={activityIndex} className="flex items-start space-x-2">
                      <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Technology Excellence</h2>
            <p className="text-xl text-gray-600">Modern, scalable, and secure healthcare technology solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Frontend Excellence</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• React/Next.js modern interfaces</li>
                <li>• TypeScript for code reliability</li>
                <li>• Responsive design systems</li>
                <li>• Real-time data synchronization</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Backend Integration</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Scalable cloud infrastructure</li>
                <li>• EMR system connectivity</li>
                <li>• HIPAA-compliant security</li>
                <li>• High-performance optimization</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-8 border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Analytics & Reporting</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Custom dashboard development</li>
                <li>• Automated reporting systems</li>
                <li>• Interactive data visualization</li>
                <li>• Flexible export capabilities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Transform Your Hospital Operations
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Partner with us to optimize efficiency, ensure compliance, and maximize financial performance
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Calendar className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Schedule Consultation</h3>
              <p className="text-sm text-blue-100">Discuss your specific needs</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <BarChart3 className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">System Demonstration</h3>
              <p className="text-sm text-blue-100">Live walkthrough of capabilities</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Target className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">ROI Analysis</h3>
              <p className="text-sm text-blue-100">Customized impact projections</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Schedule Call</span>
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-colors flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>Send Message</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
