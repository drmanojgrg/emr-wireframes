'use client';

import React from 'react';
import { AlertTriangle, DollarSign, Shield, Zap, TrendingUp, Users, Building, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface EpicColonialismArticleProps {
  className?: string;
}

export default function EpicColonialismArticle({ className = '' }: EpicColonialismArticleProps) {
  return (
    <article className={`bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden ${className}`}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 to-orange-900/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-900/30 border border-red-400/50 rounded-full px-4 py-2 mb-6">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-red-300 font-medium text-sm">Featured Investigation</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            Epic EMR: <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Healthcare Colonialism</span> Through Engineered Complexity
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            How Epic's business model extracts billions from healthcare while patients suffer
          </p>
          
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
            <span>By Dr. Manoj Gurung & Dr. Yayra Musabek</span>
            <span>•</span>
            <span>15 min read</span>
          </div>
        </header>

        {/* Tesla Analogy */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-slate-800/40 to-blue-900/20 border border-blue-500/20 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-blue-300 mb-6 flex items-center">
              <Zap className="w-6 h-6 mr-3" />
              The Tesla Analogy
            </h2>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 mb-4">
                <strong>Imagine this:</strong> You decide to buy a Tesla.
              </p>
              
              <p className="text-gray-300 mb-4">
                But instead of receiving a fully assembled vehicle, you're given a giant crate filled with parts - some labeled, some not, some outdated. There's no manual. No guarantee the pieces fit together. Just a note saying, "Assembly required."
              </p>
              
              <p className="text-gray-300 mb-4">
                To save money, you hire a local mechanic to put it together. But they've never built a Tesla. They make it run, but it's buggy, inefficient, and missing key features.
              </p>
              
              <p className="text-gray-300 mb-6">
                Eventually, you go back to Tesla for help - only to be told the official assembly will cost three times what you originally paid.
              </p>
              
              <div className="bg-red-900/20 border-l-4 border-red-400 p-6 rounded-r-lg">
                <p className="text-red-200 font-semibold text-lg">
                  That's how Epic implementation works.
                </p>
                <p className="text-red-300 mt-2">
                  Hospitals think they're buying a ready-to-drive EHR. In reality, they're buying a box of parts - and then paying again (and again) to make it usable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Four Phase Strategy */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Epic's Four-Phase Revenue Strategy
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Phase 1 */}
            <div className="bg-gradient-to-br from-slate-800/40 to-red-900/20 border border-red-500/20 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center">
                <span className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                The Setup
              </h3>
              <p className="text-red-200 text-sm mb-3 font-semibold">"Confusing but Amazing Tools"</p>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>• Modules with placeholder dropdowns</li>
                <li>• Outdated compliance logic from 2010</li>
                <li>• Dozens of configuration options without clear guidance</li>
                <li>• Leave hospitals to "figure out" what they need</li>
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="bg-gradient-to-br from-slate-800/40 to-orange-900/20 border border-orange-500/20 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-orange-300 mb-4 flex items-center">
                <span className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                "Find Your Own Fix"
              </h3>
              <p className="text-orange-200 text-sm mb-3 font-semibold">(Expensive Discovery)</p>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>• Hospitals' IT staff struggle with integration</li>
                <li>• Hire expensive contractors who don't know Epic</li>
                <li>• Clinical staff complain about inefficiencies</li>
                <li>• Eventually call Epic for "professional services"</li>
              </ul>
            </div>

            {/* Phase 3 */}
            <div className="bg-gradient-to-br from-slate-800/40 to-yellow-900/20 border border-yellow-500/20 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-yellow-300 mb-4 flex items-center">
                <span className="bg-yellow-500 text-black w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                "Charge Them to Fix It"
              </h3>
              <p className="text-yellow-200 text-sm mb-3 font-semibold">(Revenue Generation)</p>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>• Independent consultants: $62–75/hour</li>
                <li>• <strong className="text-yellow-200">Epic's services: $300–500/hour</strong></li>
                <li>• "Best practice" implementations: $100K+</li>
                <li>• Ongoing support: 18–22% of license fees annually</li>
              </ul>
            </div>

            {/* Phase 4 */}
            <div className="bg-gradient-to-br from-slate-800/40 to-emerald-900/20 border border-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-emerald-300 mb-4 flex items-center">
                <span className="bg-emerald-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                Strengthen the Monopoly
              </h3>
              <p className="text-emerald-200 text-sm mb-3 font-semibold">(Reinvest Profits)</p>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>• Create genuinely amazing tools (Hyperspace, SlicerDicer)</li>
                <li>• Bundle them expensively</li>
                <li>• Require additional consulting to implement</li>
                <li>• Achieve 78% market penetration</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Pricing Reality */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            The Pricing Reality: No Economies of Scale
          </h2>
          
          <div className="bg-gradient-to-br from-slate-800/40 to-blue-900/20 border border-blue-500/20 rounded-2xl p-8 backdrop-blur-sm overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-400/30">
                  <th className="text-left py-3 px-4 text-blue-300 font-semibold">Practice Size</th>
                  <th className="text-right py-3 px-4 text-blue-300 font-semibold">First Year Cost</th>
                  <th className="text-right py-3 px-4 text-blue-300 font-semibold">Per Physician</th>
                  <th className="text-right py-3 px-4 text-blue-300 font-semibold">Monthly Support</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-slate-600/30">
                  <td className="py-3 px-4">Small (1-5 physicians)</td>
                  <td className="text-right py-3 px-4 font-semibold">$198K</td>
                  <td className="text-right py-3 px-4 text-red-300">$40K-200K</td>
                  <td className="text-right py-3 px-4">$3K</td>
                </tr>
                <tr className="border-b border-slate-600/30">
                  <td className="py-3 px-4">Mid-size (15 physicians)</td>
                  <td className="text-right py-3 px-4 font-semibold">$600K</td>
                  <td className="text-right py-3 px-4 text-orange-300">$40K</td>
                  <td className="text-right py-3 px-4">$15K</td>
                </tr>
                <tr className="border-b border-slate-600/30">
                  <td className="py-3 px-4">Large (75 physicians)</td>
                  <td className="text-right py-3 px-4 font-semibold">$2.6M</td>
                  <td className="text-right py-3 px-4 text-yellow-300">$35K</td>
                  <td className="text-right py-3 px-4">$45K</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Hospital (500 physicians)</td>
                  <td className="text-right py-3 px-4 font-semibold text-red-300">$85M</td>
                  <td className="text-right py-3 px-4 text-red-300 font-bold">$170K</td>
                  <td className="text-right py-3 px-4 text-red-300">$300K</td>
                </tr>
              </tbody>
            </table>
            
            <div className="mt-6 p-4 bg-red-900/20 border border-red-400/30 rounded-lg">
              <p className="text-red-200 font-semibold">
                🚨 The smoking gun: Larger systems pay MORE per physician, proving Epic exploits complexity rather than providing efficiency.
              </p>
            </div>
          </div>
        </section>

        {/* The Moral Outrage */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-red-900/30 to-orange-900/30 border border-red-400/30 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              The Systemic Injustice: Healthcare Colonialism
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <DollarSign className="w-16 h-16 text-red-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-red-300 mb-2">Judy Faulkner</h3>
                <p className="text-3xl font-black text-red-200">$75,000/hour</p>
                <p className="text-red-300 text-sm">Lifetime wealth accumulation</p>
              </div>
              
              <div className="text-center">
                <Building className="w-16 h-16 text-orange-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-orange-300 mb-2">Hospitals Pay</h3>
                <p className="text-3xl font-black text-orange-200">$300-500/hour</p>
                <p className="text-orange-300 text-sm">To fix Epic's broken workflows</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-slate-900/50 border border-red-400/50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">The Real Crime</h3>
                <p className="text-lg text-red-200 italic">
                  "Your patient can't go home because Epic's business model diverts healthcare dollars from homeless shelters to Judy Faulkner's bank account."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Spider-Man Conclusion */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-slate-800/40 to-blue-900/20 border border-blue-500/20 rounded-2xl p-8 backdrop-blur-sm text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              From Spider-Man to Healthcare Villain
            </h2>
            
            <div className="max-w-3xl mx-auto">
              <p className="text-xl text-gray-300 mb-6 italic">
                "With great power comes great responsibility"
              </p>
              
              <p className="text-gray-300 mb-6">
                Epic has taken this principle and inverted it completely. With 78% market penetration of American health records, Epic has chosen to use their great power to:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                  <p className="text-red-200 text-sm">Extract maximum wealth through engineered complexity</p>
                </div>
                <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                  <p className="text-red-200 text-sm">Shift implementation costs to already-stressed hospitals</p>
                </div>
                <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                  <p className="text-red-200 text-sm">Create artificial dependencies requiring expensive ongoing support</p>
                </div>
                <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                  <p className="text-red-200 text-sm">Divert healthcare dollars from patient care to billionaire wealth accumulation</p>
                </div>
              </div>
              
              <div className="bg-slate-900/50 border border-red-400/50 rounded-xl p-6">
                <p className="text-xl font-bold text-white mb-2">
                  This isn't just bad software - it's healthcare colonialism.
                </p>
                <p className="text-red-200">
                  The pattern is clear, the evidence is irrefutable, and the moral urgency is undeniable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-br from-emerald-900/30 to-blue-900/30 border border-emerald-400/30 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-4">
              Join the Revolution Against Healthcare Colonialism
            </h2>
            <p className="text-emerald-200 mb-6 max-w-2xl mx-auto">
              We're building open-source alternatives and best-practice wireframes to break Epic's monopoly. 
              Help us return healthcare dollars to patient care where they belong.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/smart"
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-bold rounded-xl hover:from-emerald-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2"
              >
                <span>View Our Solutions</span>
                <ExternalLink className="w-5 h-5" />
              </Link>
              
              <Link 
                href="/blog"
                className="px-8 py-4 bg-slate-800 border border-slate-600 text-white font-bold rounded-xl hover:bg-slate-700 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Read More Articles</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}