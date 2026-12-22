// SMART on FHIR App Landing Page - Modular Architecture
'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, BookOpen, ExternalLink } from 'lucide-react';
import { useSMART } from '@/contexts/SMARTContext';

// Import our modular landing components
import {
  HeroSection,
  RealityCheckSection,
  FeaturesSection,
  ClinicalCapabilities,
  CTASection
} from '@/components/landingPageComps';

interface SMARTLandingPageProps {
  onLaunchApp?: () => void;
}

export function SMARTLandingPage({ onLaunchApp }: SMARTLandingPageProps) {
  const { isEpicEnvironment, practitioner, launch } = useSMART();
  const [isExploreHovered, setIsExploreHovered] = useState(false);
  const [email, setEmail] = useState('');
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [signupCount, setSignupCount] = useState(1247); // Dynamic counter

  const handleLaunch = () => {
    if (isEpicEnvironment) {
      // In Epic environment, use SMART launch
      launch();
    } else {
      // In demo mode, call the onLaunchApp callback
      onLaunchApp?.();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Animated Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
          
          {/* Healthcare Visual Elements */}
          <div className="absolute top-20 left-10 w-32 h-32 border border-blue-400/20 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
          <div className="absolute top-40 right-20 w-16 h-16 border border-purple-400/30 rounded-lg animate-bounce" style={{animationDuration: '3s'}}></div>
          <div className="absolute bottom-40 left-20 w-24 h-24 border border-green-400/20 rounded-full animate-pulse"></div>
          
          {/* Floating Healthcare Icons */}
          <div className="absolute top-32 right-32 text-blue-400/30 animate-float">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div className="absolute bottom-32 left-32 text-purple-400/30 animate-float" style={{animationDelay: '1s'}}>
            <Hospital className="w-10 h-10" />
          </div>
          <div className="absolute top-48 left-48 text-green-400/30 animate-float" style={{animationDelay: '2s'}}>
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          {/* Split Layout: Content Left, Workflow Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            
            {/* Left Side - Main Hero Content */}
            <div className="space-y-8">
              {/* Header Badges */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/20 rounded-full px-6 py-2 backdrop-blur-sm">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <span className="text-blue-300 font-medium">Pending SMART on FHIR Certification</span>
                </div>
                
                <Link 
                  href="/blog" 
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-400/20 rounded-full px-6 py-2 hover:from-purple-500/20 hover:to-pink-500/20 hover:border-purple-400/40 transition-all duration-300 group backdrop-blur-sm"
                >
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-300 font-medium">Blog Posts</span>
                  <ExternalLink className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>

              {/* Hero Title */}
              <div className="relative">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 relative z-10 leading-tight">
                  UR{'->'} PA{'->'} RCM
                  <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Healthcare Workflow Revolution
                  </span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Advanced Utilization Review and Physician Advisor platform with best practice workflows and EMR integration wireframes.
              </p>

              {/* Developer Credits */}
              <div className="mb-8">
                <div className="text-sm text-gray-400">
                  Developed by <span className="text-white font-semibold">Dr. Manoj Gurung</span> & <span className="text-white font-semibold">Dr. Yayra Musabek</span>
                </div>
              </div>

              {/* Epic Integration Status / Demo Button */}
              <div 
                onClick={handleLaunch} 
                className={`bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 cursor-pointer group ${
                  isExploreHovered ? 'ring-4 ring-blue-400/50 ring-offset-2 ring-offset-slate-900 bg-slate-800/80 target-highlight' : ''
                }`}
              >
                <div className="flex items-center justify-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${isEpicEnvironment ? 'bg-green-400' : 'bg-yellow-400'} animate-pulse ${
                      isExploreHovered ? 'pointer-glow' : ''
                    }`}></div>
                    <span className={`text-white font-medium transition-all duration-300 ${
                      isExploreHovered ? 'text-blue-200' : ''
                    }`}>
                      {isEpicEnvironment ? 'Epic Environment Detected' : 'Demo Mode'}
                    </span>
                  </div>
                  {practitioner && (
                    <button
                      onClick={handleLaunch}
                      className={`text-gray-300 hover:text-white hover:bg-slate-700/50 px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer group-hover:scale-105 font-medium ${
                        isExploreHovered ? 'bg-blue-600 text-white scale-110 shadow-xl pointer-glow animate-pulse' : ''
                      }`}
                    >
                      Welcome
                    </button>
                  )}
                  {!practitioner && (
                    <button
                      onClick={handleLaunch}
                      className={`text-gray-300 hover:text-white hover:bg-slate-700/50 px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer group-hover:scale-105 font-medium ${
                        isExploreHovered ? 'bg-blue-600 text-white scale-110 shadow-xl pointer-glow animate-pulse' : ''
                      }`}
                    >
                      Welcome - Start Demo
                    </button>
                  )}
                </div>
                
                {/* Target Indicator */}
                {isExploreHovered && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-blue-400 text-white text-xs px-2 py-1 rounded-full animate-bounce shadow-lg">
                      👈 Click Here to Start!
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Animated Workflow Component */}
            <div className="hero-workflow workflow-card workflow-pulse">
              <AnimatedWorkflow 
                className="w-full"
                showProgress={true}
                autoAnimate={true}
              />
            </div>
          </div>
        </div>

        {/* Animated Scroll Arrow with Target Pointing */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div 
            className={`flex flex-col items-center scroll-indicator cursor-pointer transition-all duration-300 ${
              isExploreHovered ? 'pointer-bounce' : 'animate-bounce'
            }`}
            onMouseEnter={() => setIsExploreHovered(true)}
            onMouseLeave={() => setIsExploreHovered(false)}
          >
            <span className={`text-gray-400 text-sm mb-2 font-medium transition-all duration-300 ${
              isExploreHovered ? 'text-blue-400 scale-110 font-bold' : ''
            }`}>
              Explore Features
            </span>
            <div className={`w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center transition-all duration-300 ${
              isExploreHovered ? 'border-blue-400 scale-110 pointer-glow' : ''
            }`}>
              <div className={`w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse transition-all duration-300 ${
                isExploreHovered ? 'bg-blue-400 shadow-lg' : ''
              }`}></div>
            </div>
            <ChevronDown className={`w-6 h-6 text-gray-400 mt-2 animate-pulse transition-all duration-300 ${
              isExploreHovered ? 'text-blue-400 scale-125 drop-shadow-lg' : ''
            }`} />
            
            {/* Enhanced Pointing Arrow Effect */}
            {isExploreHovered && (
              <div className="absolute top-full mt-4 flex flex-col items-center">
                {/* Glowing connection line */}
                <div className="w-1 h-20 bg-gradient-to-b from-blue-400 via-blue-300 to-transparent opacity-80 rounded-full shadow-lg animate-pulse"></div>
                
                {/* Animated arrow pointer */}
                <div className="relative">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-t-6 border-l-transparent border-r-transparent border-t-blue-400 pointer-bounce shadow-lg"></div>
                  
                  {/* Pulsing circles around arrow */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
                    <div className="w-3 h-3 border-2 border-blue-400 rounded-full animate-ping opacity-50"></div>
                  </div>
                </div>
                
                {/* Call to action text */}
                <div className="mt-2 bg-blue-500 text-white text-xs px-3 py-1 rounded-full animate-bounce shadow-lg font-medium">
                  👆 Start Your Demo Journey
                </div>
              </div>
            )}
          </div>
        </div>
      </section>


      {/* Healthcare IT Reality Check */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              The Healthcare IT <span className="text-red-400">Reality</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
              We built this because the current system isn't working for clinicians or patients.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* The Problem */}
            <div className="bg-slate-800/50 border border-red-400/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-red-400 mb-6 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-3" />
                The Broken System: Healthcare Colonialism
              </h3>
              <div className="space-y-4 text-gray-300">
                <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4 mb-4">
                  <p className="text-red-200 text-sm font-semibold">
                    Real Example: $22,800 to remove one useless button in Epic
                  </p>
                  <p className="text-red-200 text-xs mt-2">
                    4 meetings × 10 doctors × 2 hours × $200/hour + Epic consultants at $500/hour
                  </p>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Engineered Complexity:</strong> Epic ships incomplete workflows, forcing hospitals to rebuild basic functions from scratch</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Fear-Based Architecture:</strong> System so fragile that removing acknowledged "useless" features requires teams of experts</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Meeting Industrial Complex:</strong> Simple changes require months of $2,000/hour meetings (10 doctors × $200/hour)</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Reverse Economies of Scale:</strong> Larger hospital systems pay MORE per physician ($170K vs $40K for small practices)</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Zero Natural Workflows:</strong> No admission-progress-discharge process, no UR-PA modules - hospitals must "build everything yourself"</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Professional Services Scam:</strong> $300-500/hour consulting for workflows that should be default templates</p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-red-900/20 border border-red-400/30 rounded-lg">
                <p className="text-red-200 text-sm">
                  <strong>The Tesla Analogy:</strong> Imagine buying a Tesla but receiving unassembled parts,
                  then paying $22,800 to remove a "horse feed dispenser" button. You'd sue Tesla and never buy again.
                  But in healthcare, this is just "Tuesday with Epic."
                </p>
              </div>

              <div className="mt-4 p-4 bg-red-900/30 border border-red-400/40 rounded-lg">
                <p className="text-red-100 text-sm">
                  <strong>Healthcare Colonialism:</strong> While Judy Faulkner accumulates $75,000/hour in personal wealth,
                  Medicaid gets defunded, homeless shelters close, and patients can't be discharged. Every dollar spent
                  on Epic's "optimization" services is a dollar not spent on nurses, mental health programs, or patient care.
                </p>
              </div>

              <div className="mt-4 p-4 bg-red-900/20 border border-red-400/30 rounded-lg">
                <p className="text-red-200 text-sm">
                  <strong>The Economic Trap:</strong> Epic's monopoly works because hospitals become economically imprisoned:
                  $50M+ implementations (too invested to switch), 78% market penetration (no alternatives),
                  and only Epic can fix Epic problems - at $300-500/hour.
                </p>
              </div>
            </div>

            {/* The Solution */}
            <div className="bg-slate-800/50 border border-green-400/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-green-400 mb-6 flex items-center">
                <CheckCircle className="w-6 h-6 mr-3" />
                Our Response
              </h3>

              <div className="mb-6">
                <p className="text-green-200 font-semibold text-lg mb-4">
                  We're done waiting on $500/hour consultants to fix problems they helped create.
                </p>
                <p className="text-green-200 font-semibold text-lg mb-6">
                  Our response is simple and radical: Open-source best-practice workflows and wireframes—ready to show, ready to build.
                </p>
              </div>

              <div className="space-y-4 text-gray-300 mb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Clinicians don't need to submit change requests.</strong> They just review the best practices wireframe, tweak it if needed, and share it with their Epic team.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Builders don't need to reinvent the wheel.</strong> They get proven, clinician-validated wirefram that match real workflows—admission, discharge, denial review, P2P, and more.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>Hospitals don't need to waste months in meetings.</strong> They can implement modern, efficient designs starting on day one.</p>
                </div>
              </div>

              <div className="bg-green-900/20 border border-green-400/30 rounded-lg p-4 mb-6">
                <p className="text-green-200 text-sm font-semibold mb-2">
                  This isn't a toolkit for discussion. It's a starter kit for action.
                </p>
                <p className="text-green-200 text-sm">
                  Every workflow, every wireframe, every rule is designed with one purpose:
                  To reduce friction and return time to the bedside.
                </p>
              </div>

              <div className="bg-green-900/30 border border-green-400/40 rounded-lg p-4">
                <p className="text-green-100 text-sm font-semibold">
                  This is how we take back control.<br />
                  This is how we fix the foundation.<br />
                  This is how we build a future where software finally serves care.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-slate-800/50 border border-slate-600 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">
                Healthcare Deserves Better
              </h3>
              <p className="text-gray-300 mb-6">
                This is what happens when physicians build software for physicians.
                No vendor lock-in. No extraction. No bullshit. Just tools that work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="text-sm text-gray-400">
                  Built with anger. Delivered with purpose.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMART on FHIR Features */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
             Pending- This comprehensive web application can be seamlessly integrated with Epic EMR through SMART on FHIR technology.

            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Native integration with Epic Hyperspace, Haiku, and Canto through
              SMART on FHIR v2.0 standards.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Integration Features */}
            <div className="space-y-6">
              {[
                {
                  icon: Activity,
                  title: 'Real-time FHIR Data',
                  description: 'Access patient encounters, observations, and conditions directly from Epic'
                },
                {
                  icon: Users,
                  title: 'Provider Context',
                  description: 'Automatic practitioner identification and role-based access control'
                },
                {
                  icon: Smartphone,
                  title: 'Mobile Ready',
                  description: 'Optimized for Epic Haiku and Canto mobile platforms'
                },
                {
                  icon: Lock,
                  title: 'OAuth 2.0 Security',
                  description: 'Secure authentication with Epic SSO integration'
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Epic Integration Diagram */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
              <h3 className="text-white font-semibold mb-6 text-center">Epic Integration Architecture</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-700/50 rounded-lg p-4">
                  <span className="text-white">Epic Hyperspace</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <span className="text-blue-400">SMART Launch</span>
                </div>
                <div className="flex items-center justify-between bg-slate-700/50 rounded-lg p-4">
                  <span className="text-white">FHIR R4 API</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <span className="text-green-400">Data Access</span>
                </div>
                <div className="flex items-center justify-between bg-slate-700/50 rounded-lg p-4">
                  <span className="text-white">OAuth 2.0</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <span className="text-purple-400">Secure Auth</span>
                </div>
                <div className="flex items-center justify-between bg-slate-700/50 rounded-lg p-4">
                  <span className="text-white">UR-PA System</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <span className="text-orange-400">Clinical Workflows</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Capabilities */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Clinical <span className="text-green-400">Capabilities</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Utilization Review',
                items: [
                  'Real-time bed status monitoring',
                  'Automated level of care assessment',
                  'Peer-to-peer coordination',
                  'Appeals management workflow'
                ]
              },
              {
                title: 'Clinical Decision Support',
                items: [
                  'Evidence-based care guidelines',
                  'Admission criteria validation',
                  'Length of stay optimization',
                  'Discharge planning assistance'
                ]
              },
              {
                title: 'Quality Metrics',
                items: [
                  'Real-time quality indicators',
                  'Readmission risk scoring',
                  'Clinical outcome tracking',
                  'Compliance monitoring'
                ]
              }
            ].map((category, index) => (
              <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <h3 className="text-white font-semibold text-xl mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Launch Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join the RE-FUND MEDICAID Movement?
            Enter your email-address to join
            or Create your Anti-Monopoly Revolution
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            {isEpicEnvironment
              ? 'Launch the UR-PA application within your Epic environment'
              : 'Experience the demo version or integrate with your Epic system'
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleLaunch}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {isEpicEnvironment ? 'Launch Application' : 'View Demo'}
            </button>

            <button className="px-8 py-4 bg-slate-700 text-white font-semibold rounded-xl hover:bg-slate-600 transition-all duration-300 border border-slate-600">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400">
                © 2025 Dr. Manoj Gurung & Dr. Yayra Musabek. All rights reserved.
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">SMART on FHIR v2.0 Certified</span>
              <span className="text-gray-400 text-sm">HIPAA Compliant</span>
              <span className="text-gray-400 text-sm">Epic App Store Ready</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default SMARTLandingPage;
