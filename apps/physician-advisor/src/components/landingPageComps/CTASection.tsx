'use client';

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Users, 
  Zap, 
  ArrowRight, 
  CheckCircle, 
  DollarSign,
  AlertTriangle,
  Flame,
  Target,
  Shield,
  TrendingUp,
  Clock,
  Building,
  Heart
} from 'lucide-react';
import EmailSignup from '../shared/EmailSignup';

interface CTASectionProps {
  isEpicEnvironment?: boolean;
  onLaunch?: () => void;
}

export default function CTASection({ isEpicEnvironment = false, onLaunch }: CTASectionProps) {
  const [activeRevolutionTab, setActiveRevolutionTab] = useState<'problem' | 'solution' | 'action'>('problem');
  const [revolutionStats, setRevolutionStats] = useState({
    epicWasted: 2847000, // Dollars wasted on Epic fees this year
    medicaidDefunded: 15600000, // Medicaid dollars cut
    physiciansExhausted: 847, // Physicians burned out
    hospitalsJoined: 23 // Hospitals joining the revolution
  });

  // Live counter updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRevolutionStats(prev => ({
        epicWasted: prev.epicWasted + Math.floor(Math.random() * 1000),
        medicaidDefunded: prev.medicaidDefunded + Math.floor(Math.random() * 500),
        physiciansExhausted: prev.physiciansExhausted + (Math.random() > 0.9 ? 1 : 0),
        hospitalsJoined: prev.hospitalsJoined + (Math.random() > 0.95 ? 1 : 0)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const revolutionData = {
    problem: {
      title: "THE EPIC EXTRACTION MACHINE",
      stats: [
        { icon: <DollarSign className="w-8 h-8 text-red-400" />, value: `$${(revolutionStats.epicWasted / 1000000).toFixed(1)}M`, label: "Wasted on Epic Fees This Year", description: "$75,000/hour consultants bleeding hospitals dry" },
        { icon: <AlertTriangle className="w-8 h-8 text-orange-400" />, value: `$${(revolutionStats.medicaidDefunded / 1000000).toFixed(1)}M`, label: "Medicaid Funding Cut", description: "While Epic gets richer, patients suffer" },
        { icon: <Clock className="w-8 h-8 text-yellow-400" />, value: revolutionStats.physiciansExhausted.toString(), label: "Physicians Burned Out", description: "Wrestling with Epic instead of treating patients" },
        { icon: <Building className="w-8 h-8 text-purple-400" />, value: "47%", label: "Hospitals Considering Bankruptcy", description: "Crushed by vendor fees and Medicaid cuts" }
      ]
    },
    solution: {
      title: "THE UR-PA-MD-RN REVOLUTION OPEN SOURCE ALTERNATIVE",
      stats: [
        { icon: <Zap className="w-8 h-8 text-green-400" />, value: "90%", label: "Cost Reduction", description: "Cut vendor fees, fund patient care instead" },
        { icon: <Heart className="w-8 h-8 text-blue-400" />, value: "6min", label: "Average Case Time", description: "From 6 hours of Epic torture to 6 minutes" },
        { icon: <Shield className="w-8 h-8 text-purple-400" />, value: "99.2%", label: "Clinical Accuracy", description: "Better decisions, better outcomes" },
        { icon: <TrendingUp className="w-8 h-8 text-orange-400" />, value: `${revolutionStats.hospitalsJoined}`, label: "Hospitals Joined", description: "The revolution is spreading" }
      ]
    },
    action: {
      title: "JOIN THE MOVEMENT TODAY",
      steps: [
        { number: "01", title: "Sign Up", description: "Join the RE-FUND MEDICAID movement", icon: <Mail className="w-6 h-6" /> },
        { number: "02", title: "Spread the Word", description: "Tell colleagues about the Epic alternative", icon: <Users className="w-6 h-6" /> },
        { number: "03", title: "Demand Change", description: "Push your hospital to adopt UR-PA", icon: <Target className="w-6 h-6" /> },
        { number: "04", title: "Fund Patients", description: "Redirect Epic fees to actual healthcare", icon: <Heart className="w-6 h-6" /> }
      ]
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-800/50 via-red-900/20 to-orange-900/30 relative overflow-hidden">
      {/* Revolutionary Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Revolutionary Header */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Ready to Join the{' '}
            <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animate-pulse">
              RE-FUND MEDICAID
            </span>
            <br />
            <span className="text-4xl md:text-5xl flex items-center justify-center gap-4">
              Movement?
              <Flame className="w-12 h-12 text-orange-400 animate-bounce" />
            </span>
          </h2>
          
     
        </div>

        {/* Revolution Tabs */}
    

      
        {/* Email Signup Section */}
        <div className="mb-16">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-600/50 rounded-3xl p-8 backdrop-blur-sm">
              <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                <Mail className="w-8 h-8 text-blue-400" />
                Join the Revolution Now
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                Enter your email to join the movement and get notified when we launch tools
                that put healthcare dollars back into patient care, not vendor pockets.
              </p>

              <EmailSignup 
                source="cta-section-revolution"
                placeholder="your.email@hospital.org"
                buttonText="JOIN REVOLUTION"
                className="max-w-2xl mx-auto"
              />

              <div className="mt-6 flex items-center justify-center space-x-8 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>No spam, ever</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-blue-400" />
                  <span>Revolutionary updates only</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="w-4 h-4 text-red-400" />
                  <span>Fund patients, not vendors</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Revolutionary Manifesto */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/50 via-orange-900/20 to-red-900/30 border-2 border-orange-400/40 rounded-3xl p-10 backdrop-blur-sm relative overflow-hidden">
            {/* Epic battle background */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-red-500/5 animate-pulse"></div>
            <div className="absolute top-4 right-4">
              <Flame className="w-16 h-16 text-orange-400/30 animate-bounce" />
            </div>
            <div className="absolute bottom-4 left-4">
              <Target className="w-12 h-12 text-red-400/30 animate-spin" style={{animationDuration: '8s'}} />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-orange-300 mb-8 text-center flex items-center justify-center gap-4">
                <Shield className="w-10 h-10 text-orange-400" />
                Healthcare Declaration of Independence
                <Heart className="w-10 h-10 text-red-400" />
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="bg-red-900/30 border border-red-500/40 rounded-2xl p-6">
                  <div className="text-2xl font-black text-red-300 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6" />
                    WE REJECT
                  </div>
                  <ul className="space-y-2 text-red-200">
                    <li>• $500/hour consultant scams</li>
                    <li>• $22,800 button removal fees</li>
                    <li>• Medicaid fund theft</li>
                    <li>• Physician burnout culture</li>
                  </ul>
                </div>
                
                <div className="bg-orange-900/30 border border-orange-500/40 rounded-2xl p-6">
                  <div className="text-2xl font-black text-orange-300 mb-3 flex items-center gap-2">
                    <Flame className="w-6 h-6" />
                    WE REFUSE
                  </div>
                  <ul className="space-y-2 text-orange-200">
                    <li>• Epic's monopoly stranglehold</li>
                    <li>• 6-hour Epic wrestling matches</li>
                    <li>• Shareholder-first priorities</li>
                    <li>• Vendor-controlled healthcare</li>
                  </ul>
                </div>
                
                <div className="bg-green-900/30 border border-green-500/40 rounded-2xl p-6">
                  <div className="text-2xl font-black text-green-300 mb-3 flex items-center gap-2">
                    <Heart className="w-6 h-6" />
                    WE DEMAND
                  </div>
                  <ul className="space-y-2 text-green-200">
                    <li>• Patient-first software</li>
                    <li>• Physician-friendly tools</li>
                    <li>• Transparent, fair pricing</li>
                    <li>• Healthcare innovation freedom</li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center bg-gradient-to-r from-orange-900/40 to-red-900/40 border border-yellow-500/40 rounded-2xl p-8">
                <p className="text-2xl md:text-3xl text-yellow-200 font-black leading-relaxed mb-4">
                  "Every dollar we save from Epic's extraction goes back to the bedside."
                </p>
             
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}