'use client';

import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import EmailSignup from '@/components/shared/EmailSignup';

interface RealityCheckSectionProps {
  className?: string;
}

export default function RealityCheckSection({ className = '' }: RealityCheckSectionProps) {
  return (
    <section className={`py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20 ${className}`}>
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

        {/* YouTube Video Section - After the comparison table */}
        <div className="mt-16">
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-800/30 border border-slate-600/30 rounded-2xl p-8 backdrop-blur-sm">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  The Real Story Behind Healthcare IT
                </h3>
                <p className="text-gray-400">
                  A brilliant breakdown of exactly why the system is broken
                </p>
              </div>
              
              <div className="aspect-video rounded-xl overflow-hidden mb-4 bg-slate-900/50">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/qoQs162YwWY"
                  title="Healthcare IT Reality"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="rounded-xl"
                ></iframe>
              </div>
              
              <div className="text-center">
                <p className="text-gray-300 text-lg italic mb-2">
                  "Respect to the zdog colleague of mine - we think the same way"
                </p>
                <p className="text-gray-500 text-sm">
                  This video perfectly captures the frustration every healthcare IT professional feels
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-600/50 rounded-2xl p-8 max-w-4xl mx-auto backdrop-blur-sm">
            <h3 className="text-3xl font-bold text-white mb-4">
              The Choice is Clear
            </h3>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              Continue paying Epic's monopoly taxes while physicians burn out and Medicaid gets defunded,
              or join the revolution that puts healthcare dollars back into patient care.
            </p>
            
            <EmailSignup 
              source="reality-check-section"
              placeholder="your.email@hospital.org"
              buttonText="Join the Revolution"
              showTrustIndicators={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}