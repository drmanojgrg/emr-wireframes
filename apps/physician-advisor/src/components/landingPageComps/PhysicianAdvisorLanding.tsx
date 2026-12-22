'use client';

import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Users, 
  TrendingUp, 
  Shield, 
  Clock, 
  DollarSign,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Target,
  Zap,
  Heart,
  Award,
  Globe,
  Phone,
  Mail,
  Calendar,
  Download,
  Play,
  FileText,
  Stethoscope,
  Database,
  Monitor,
  AlertTriangle,
  Settings,
  Star,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Brain,
  Workflow
} from 'lucide-react';
import AnimatedWorkflow from '@/components/hero/AnimatedWorkflow';
import AnimatedDashboard from '@/components/hero/AnimatedDashboard';

export function PhysicianAdvisorLanding() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const keyMetrics = [
    {
      title: 'Revenue Protection',
      value: '$2.5M+',
      subtitle: 'Annual Savings',
      icon: DollarSign,
      color: 'green',
      description: 'Through proactive denial prevention and optimization'
    },
    {
      title: 'Efficiency Gain',
      value: '40%',
      subtitle: 'Time Reduction',
      icon: Clock,
      color: 'blue',
      description: 'In manual review processes and decision cycles'
    },
    {
      title: 'Compliance Rate',
      value: '98.5%',
      subtitle: 'Medicare IPO',
      icon: Shield,
      color: 'purple',
      description: 'Automated compliance with regulatory requirements'
    },
    {
      title: 'Denial Rate',
      value: '<3%',
      subtitle: 'Industry Leading',
      icon: Target,
      color: 'orange',
      description: 'Proactive management reduces denial rates'
    }
  ];

  const platformFeatures = [
    {
      category: 'Clinical Decision Support',
      icon: Stethoscope,
      features: [
        'Real-time status assignment guidance',
        'Evidence-based clinical criteria',
        'Automated InterQual integration',
        'Physician advisor workflow optimization',
        'Clinical documentation improvement'
      ],
      color: 'blue'
    },
    {
      category: 'Revenue Cycle Optimization',
      icon: DollarSign,
      features: [
        'Observation rate management (18-22%)',
        'Denial prevention workflows',
        'Case mix index optimization',
        'DSH maximization strategies',
        'MCC/CC capture enhancement'
      ],
      color: 'green'
    },
    {
      category: 'Compliance Management',
      icon: Shield,
      features: [
        'Medicare IPO 100% compliance',
        '2MN rule automated checking',
        'Regulatory reporting automation',
        'Audit trail maintenance',
        'Quality measure tracking'
      ],
      color: 'purple'
    },
    {
      category: 'Workflow Automation',
      icon: Workflow,
      features: [
        'Smart case identification triggers',
        'Automated task routing',
        'Real-time alert systems',
        'Epic EMR integration',
        'Dashboard centralization'
      ],
      color: 'orange'
    }
  ];

  const implementationPhases = [
    {
      phase: 'Discovery & Assessment',
      duration: '2-3 weeks',
      icon: BookOpen,
      activities: [
        'Current workflow analysis',
        'Epic integration assessment',
        'Stakeholder requirement gathering',
        'ROI baseline establishment',
        'Implementation roadmap creation'
      ]
    },
    {
      phase: 'Configuration & Setup',
      duration: '4-6 weeks',
      icon: Settings,
      activities: [
        'Epic SMART on FHIR integration',
        'Workflow configuration',
        'User role setup',
        'Dashboard customization',
        'Security implementation'
      ]
    },
    {
      phase: 'Training & Go-Live',
      duration: '2-3 weeks',
      icon: Users,
      activities: [
        'Physician advisor training',
        'UR team onboarding',
        'Pilot program execution',
        'Performance monitoring',
        'Go-live support'
      ]
    },
    {
      phase: 'Optimization & Support',
      duration: 'Ongoing',
      icon: TrendingUp,
      activities: [
        'Performance optimization',
        'Continuous improvement',
        'Analytics and reporting',
        'System updates',
        '24/7 support'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      title: 'Chief Medical Officer',
      hospital: 'Metro General Hospital',
      quote: 'The platform has transformed our utilization review process. We\'ve seen a 35% reduction in review time while improving compliance.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      title: 'Director of Revenue Cycle',
      hospital: 'Regional Medical Center',
      quote: 'Revenue protection of $1.8M in the first year alone. The ROI was immediate and continues to grow.',
      rating: 5
    },
    {
      name: 'Dr. Patricia Williams',
      title: 'Physician Advisor',
      hospital: 'University Health System',
      quote: 'Finally, a system that understands physician workflow. It integrates seamlessly with Epic and enhances our decision-making.',
      rating: 5
    }
  ];

  const colorClasses = {
    green: {
      bg: 'bg-green-500',
      light: 'bg-green-100',
      text: 'text-green-600',
      border: 'border-green-200'
    },
    blue: {
      bg: 'bg-blue-500',
      light: 'bg-blue-100',
      text: 'text-blue-600',
      border: 'border-blue-200'
    },
    purple: {
      bg: 'bg-purple-500',
      light: 'bg-purple-100',
      text: 'text-purple-600',
      border: 'border-purple-200'
    },
    orange: {
      bg: 'bg-orange-500',
      light: 'bg-orange-100',
      text: 'text-orange-600',
      border: 'border-orange-200'
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <div className={`inline-flex items-center space-x-2 mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Activity className="w-8 h-8" />
              </div>
              <div className="text-2xl font-bold">Physician Advisor Platform</div>
            </div>
            
            <h1 className={`text-6xl font-bold mb-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
              Transform Your Hospital's
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Utilization Review Process
              </span>
            </h1>
            
            <p className={`text-xl text-blue-100 mb-10 max-w-4xl mx-auto transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
              Optimize observation rates, reduce denials, ensure Medicare compliance, and capture missed revenues 
              with our physician advisor-driven platform that seamlessly integrates with Epic EMR.
            </p>
            
            <div className={`flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors flex items-center space-x-2 shadow-lg">
                <Play className="w-5 h-5" />
        
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Schedule Consultation</span>
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyMetrics.map((metric, index) => {
              const Icon = metric.icon;
              const colors = colorClasses[metric.color as keyof typeof colorClasses];
              
              return (
                <div 
                  key={index} 
                  className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 transition-all duration-700 hover:bg-white/20 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
                  style={{ transitionDelay: `${800 + index * 200}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <Icon className="w-6 h-6" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/60" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{metric.value}</div>
                  <div className="text-white/80 font-medium mb-1">{metric.title}</div>
                  <div className="text-sm text-white/60">{metric.subtitle}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Platform Features */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Comprehensive Platform Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Driven by our excellent team of physician advisors with unique software 
              that plugs into Epic EMR for high-quality PA work in lean capacity utilization.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {platformFeatures.map((category, index) => {
              const Icon = category.icon;
              const colors = colorClasses[category.color as keyof typeof colorClasses];
              
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-4 ${colors.light} rounded-2xl`}>
                      <Icon className={`w-8 h-8 ${colors.text}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
                  </div>
                  
                  <ul className="space-y-3">
                    {category.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Workflow and Dashboard Demo */}
      <div className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 hero-float-up">
              Live Platform <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Demonstration</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto mb-8 hero-float-up" style={{animationDelay: '0.2s'}}>
              Experience real-time workflow automation and comprehensive analytics that drive clinical excellence
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Animated Workflow Component */}
            <div className="hero-workflow workflow-card workflow-pulse">
              <AnimatedWorkflow 
                className="max-w-lg mx-auto lg:mx-0"
                showProgress={true}
                autoAnimate={true}
              />
            </div>

            {/* Animated Dashboard Component */}
            <div className="hero-dashboard dashboard-card dashboard-glow">
              <AnimatedDashboard 
                className="max-w-lg mx-auto lg:mx-0"
                autoAnimate={true}
                showCharts={true}
              />
            </div>
          </div>

          {/* Platform Benefits */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center hero-float-up" style={{animationDelay: '0.4s'}}>
              <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full w-16 h-16 mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Revenue Protection</h3>
              <p className="text-blue-200 text-sm">Reduce denials and capture missed revenue opportunities</p>
            </div>
            
            <div className="text-center hero-float-up" style={{animationDelay: '0.6s'}}>
              <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full w-16 h-16 mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Efficiency Gains</h3>
              <p className="text-blue-200 text-sm">Streamlined workflows reduce average review time</p>
            </div>
            
            <div className="text-center hero-float-up" style={{animationDelay: '0.8s'}}>
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-16 h-16 mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Compliance</h3>
              <p className="text-blue-200 text-sm">Maintain Medicare compliance with automated checks</p>
            </div>
            
            <div className="text-center hero-float-up" style={{animationDelay: '1.0s'}}>
              <div className="p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full w-16 h-16 mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Quality Metrics</h3>
              <p className="text-blue-200 text-sm">Continuous improvement through data-driven insights</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Utilization Review Process?</h3>
              <p className="text-blue-200 mb-6">Join leading hospitals already using our platform to optimize care delivery and financial outcomes.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:from-yellow-300 hover:to-orange-300 transition-colors flex items-center justify-center space-x-2 shadow-lg">
                  <Play className="w-5 h-5" />
                  <span>Request Live Demo</span>
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Schedule Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Epic Integration Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Seamless Epic EMR Integration
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our platform integrates directly into your Epic environment using SMART on FHIR standards, 
                requiring minimal IT resources and zero workflow disruption.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Native Epic Integration</h4>
                    <p className="text-gray-600">Works within Hyperspace with single sign-on authentication</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">HIPAA Compliant</h4>
                    <p className="text-gray-600">Enterprise-grade security with Epic's native audit trails</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Real-time Data Sync</h4>
                    <p className="text-gray-600">Live ADT feeds and clinical data integration</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
              <div className="text-center mb-6">
                <Monitor className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Epic Integration Dashboard</h3>
                <p className="text-gray-600">Live view of system integration status</p>
              </div>
              
              <div className="space-y-4">
                {['Hyperspace', 'ADT Feeds', 'Clinical Data', 'Revenue Cycle'].map((module, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-xl">
                    <span className="font-medium text-gray-900">{module}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-600 font-bold">Connected</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Timeline */}
      <div className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Implementation Timeline</h2>
            <p className="text-xl text-gray-300">
              Structured approach to platform deployment with minimal disruption
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {implementationPhases.map((phase, index) => {
              const Icon = phase.icon;
              
              return (
                <div key={index} className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl font-bold text-blue-400">{index + 1}</div>
                    <div className="text-sm text-gray-400">{phase.duration}</div>
                  </div>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon className="w-6 h-6 text-blue-400" />
                    <h3 className="text-lg font-bold">{phase.phase}</h3>
                  </div>
                  
                  <ul className="space-y-2">
                    {phase.activities.map((activity, activityIndex) => (
                      <li key={activityIndex} className="flex items-start space-x-2">
                        <ChevronRight className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">What Our Partners Say</h2>
            <p className="text-xl text-gray-600">Trusted by leading health systems nationwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-gray-700 mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-blue-600 font-medium">{testimonial.title}</div>
                  <div className="text-gray-600">{testimonial.hospital}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Utilization Review?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Join leading health systems optimizing their revenue cycle with our physician advisor platform
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Calendar className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Free Consultation</h3>
              <p className="text-sm text-blue-100">Discuss your specific needs</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Monitor className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Live Demo</h3>
              <p className="text-sm text-blue-100">See the platform in action</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <BarChart3 className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">ROI Analysis</h3>
              <p className="text-sm text-blue-100">Custom impact projections</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Schedule Call</span>
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Download Brochure</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
