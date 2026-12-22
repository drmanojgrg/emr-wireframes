// SMART on FHIR App Landing Page - Modular Architecture
'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, BookOpen, ExternalLink } from 'lucide-react';
import { useSMART } from '@/contexts/SMARTContext';
import GoogleSignIn from '@/components/auth/GoogleSignIn';

// Import our modular landing components
import {
  HeroSection
} from '@/components/landingPageComps';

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
              
              <GoogleSignIn />
              
              {isEpicEnvironment && (
                <div className="flex items-center space-x-2 bg-green-500/10 border border-green-400/20 rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300 font-medium text-sm">Epic Environment</span>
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
      </main>

   
    </div>
  );
}

export default SMARTLandingPage;