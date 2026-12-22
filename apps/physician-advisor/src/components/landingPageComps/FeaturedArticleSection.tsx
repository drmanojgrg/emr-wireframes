'use client';

import React from 'react';
import { AlertTriangle, ExternalLink, Clock, Eye } from 'lucide-react';
import Link from 'next/link';

interface FeaturedArticleSectionProps {
  className?: string;
}

export default function FeaturedArticleSection({ className = '' }: FeaturedArticleSectionProps) {
  return (
    <section className={`py-16 bg-gradient-to-br from-slate-900 via-red-950/30 to-slate-900 relative overflow-hidden ${className}`}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 to-orange-900/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-900/30 border border-red-400/50 rounded-full px-4 py-2 mb-6">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-red-300 font-medium text-sm">Featured Investigation</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Must-Read Healthcare Investigation
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            The shocking truth about how Epic's business model extracts billions from healthcare
          </p>
        </div>

        {/* Featured Article Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/60 to-red-900/20 border border-red-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm hover:border-red-400/50 transition-all duration-300 group">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Article Content */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-red-200 transition-colors">
                    Epic EMR: <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Healthcare Colonialism</span> Through Engineered Complexity
                  </h3>
                  
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    How Epic deliberately ships broken workflows, then charges hospitals $300-500/hour to fix them. 
                    While Judy Faulkner accumulates $75,000/hour, patients can't be discharged because homeless 
                    shelters are defunded. This is healthcare colonialism.
                  </p>
                </div>

                {/* Article Stats */}
                <div className="flex items-center space-x-6 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>15 min read</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>Critical investigation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span className="text-red-300">Healthcare system exposé</span>
                  </div>
                </div>

                {/* Key Points */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                    <h4 className="text-red-300 font-semibold text-sm mb-2">The Tesla Analogy</h4>
                    <p className="text-gray-300 text-xs">Why Epic implementations are like buying car parts instead of a working vehicle</p>
                  </div>
                  
                  <div className="bg-orange-900/20 border border-orange-400/30 rounded-lg p-4">
                    <h4 className="text-orange-300 font-semibold text-sm mb-2">4-Phase Revenue Strategy</h4>
                    <p className="text-gray-300 text-xs">How Epic extracts maximum profit through engineered complexity</p>
                  </div>
                  
                  <div className="bg-yellow-900/20 border border-yellow-400/30 rounded-lg p-4">
                    <h4 className="text-yellow-300 font-semibold text-sm mb-2">The Pricing Reality</h4>
                    <p className="text-gray-300 text-xs">Why larger hospitals pay MORE per physician - no economies of scale</p>
                  </div>
                  
                  <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                    <h4 className="text-red-300 font-semibold text-sm mb-2">Moral Urgency</h4>
                    <p className="text-gray-300 text-xs">How Epic's profits prevent patient discharges and defund social services</p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="lg:col-span-1 text-center lg:text-left">
                <div className="bg-slate-900/50 border border-red-400/30 rounded-2xl p-6 space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3">
                      Shocking Evidence
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Judy's hourly wealth:</span>
                        <span className="text-red-300 font-bold">$75,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Epic consulting rate:</span>
                        <span className="text-orange-300 font-bold">$300-500/hr</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Market penetration:</span>
                        <span className="text-yellow-300 font-bold">78%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Customer loss rate:</span>
                        <span className="text-red-300 font-bold">~0%</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-600 pt-6 space-y-4">
                    <Link 
                      href="/epic-colonialism"
                      className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-xl hover:from-red-500 hover:to-orange-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2 group"
                    >
                      <span>Read Full Investigation</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    
                    <p className="text-xs text-gray-400 text-center">
                      Written by healthcare physicians who've witnessed Epic's impact firsthand
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            This investigation reveals how Epic's monopoly diverts healthcare resources from patient care to billionaire wealth accumulation. 
            The evidence is irrefutable, the pattern is clear, and the moral urgency is undeniable.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/epic-colonialism"
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-xl hover:from-red-500 hover:to-orange-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2"
            >
              <AlertTriangle className="w-5 h-5" />
              <span>Read the Full Investigation</span>
            </Link>
            
            <Link 
              href="/smart"
              className="px-8 py-4 bg-slate-800 border border-slate-600 text-white font-bold rounded-xl hover:bg-slate-700 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>See Our Solutions</span>
              <ExternalLink className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}