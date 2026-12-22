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
  ClinicalCapabilities,
  CTASection
} from '@/components/landing';

interface SMARTLandingPageProps {
  onLaunchApp?: () => void;
}

export function SMARTLandingPage({ onLaunchApp }: SMARTLandingPageProps) {
  const { isEpicEnvironment, practitioner, launch } = useSMART();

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
      {/* Navigation Header */}
      <header className="absolute top-0 w-full z-50 bg-slate-900/20 backdrop-blur-md border-b border-slate-700/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Only */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="text-xl font-bold text-white">
                UR-PA
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link 
                href="/blog" 
                className="inline-flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 group"
              >
                <BookOpen className="w-4 h-4" />
                <span>Blog</span>
                <ExternalLink className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              
              {isEpicEnvironment && (
                <div className="flex items-center space-x-2 bg-green-500/10 border border-green-400/20 rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300 font-medium text-sm">Epic Environment</span>
                </div>
              )}
              
              {practitioner && (
                <div className="text-gray-300 text-sm">
                  Welcome, {practitioner.name?.[0]?.given?.[0]} {practitioner.name?.[0]?.family}
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content - Modular Sections */}
      <main>
        {/* Hero Section with 50/50 Layout and Animated Workflow */}
        <HeroSection 
          isEpicEnvironment={isEpicEnvironment}
          onGetStarted={handleLaunch}
        />

        {/* Healthcare IT Reality Check */}
        <RealityCheckSection />

        {/* Clinical Capabilities */}
        <ClinicalCapabilities />

        {/* CTA Section - RE-FUND MEDICAID Movement */}
        <CTASection 
          isEpicEnvironment={isEpicEnvironment}
          onLaunch={handleLaunch}
        />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-700/30 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#clinical" className="hover:text-white transition-colors">Clinical Capabilities</Link></li>
                <li><Link href="#security" className="hover:text-white transition-colors">Security</Link></li>
                <li><Link href="#integration" className="hover:text-white transition-colors">Epic Integration</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#documentation" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="#support" className="hover:text-white transition-colors">Support</Link></li>
                <li><Link href="#api" className="hover:text-white transition-colors">API Reference</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#press" className="hover:text-white transition-colors">Press</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="#hipaa" className="hover:text-white transition-colors">HIPAA Compliance</Link></li>
                <li><Link href="#cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700/30 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 UR-PA Intelligence Platform. All rights reserved.</p>
            <p className="mt-2">Revolutionizing healthcare utilization review, one case at a time.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default SMARTLandingPage;