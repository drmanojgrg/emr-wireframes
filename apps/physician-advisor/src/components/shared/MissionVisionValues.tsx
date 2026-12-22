'use client';

import { Target, Heart, Shield, TrendingUp, Users, Award, CheckCircle } from 'lucide-react';

export function MissionVisionValues() {
  const mission = {
    title: "Our Mission",
    description: "To ensure appropriate utilization of healthcare resources while maintaining the highest quality of patient care through evidence-based clinical decision making and collaborative physician leadership. Our guiding principles focus on consistency and quality - assigning correct status/DRG/MCC/CC to the patient's admission and monitoring all crucial KPIs to drive continuous improvement.",
    icon: Target
  };

  const vision = {
    title: "Our Vision", 
    description: "To be the premier physician-led utilization review program that sets the standard for clinical excellence, operational efficiency, and patient-centered care coordination with optimal financial stewardship.",
    icon: TrendingUp
  };

  const coreValues = [
    {
      title: "Clinical Excellence & Accuracy",
      description: "Evidence-based decision making with focus on appropriate status assignment and diagnosis capture.",
      icon: Award,
      principles: [
        "Assign correct admission status (IP vs Observation) consistently",
        "Optimize DRG assignment through proper documentation",
        "Capture all appropriate CC/MCC opportunities",
        "Apply 2MN rule for Medicare Advantage appropriately",
        "Ensure proper diagnosis specificity using hindsight benefit"
      ]
    },
    {
      title: "Quality & Compliance Focus",
      description: "Maintaining consistency in patient care decisions while ensuring regulatory compliance.",
      icon: Shield,
      principles: [
        "Target observation rate: 18-22% (system-specific)",
        "Monitor denial rates and overturn success",
        "Track Case Mix Index (CMI) optimization",
        "Ensure readmission prevention strategies",
        "Maintain DSH percentage optimization for Medicaid patients"
      ]
    },
    {
      title: "Collaborative Partnership",
      description: "Working hand-in-hand with clinical teams for optimal patient outcomes and documentation.",
      icon: Users,
      principles: [
        "Foster open communication with medical staff",
        "Issue rapid queries for unclear documentation",
        "Support CDI optimization initiatives",
        "Facilitate seamless care transitions",
        "Build trust through transparency and education"
      ]
    },
    {
      title: "Patient-Centered Focus",
      description: "Every decision considers the patient's clinical needs, safety, and optimal care outcomes.",
      icon: Heart,
      principles: [
        "Prioritize patient safety and wellbeing",
        "Support appropriate level of care",
        "Advocate for necessary treatments",
        "Ensure continuity of care"
      ]
    }
  ];

  const qualityCommitments = [
    {
      metric: "Medical Necessity Accuracy",
      target: ">95%",
      description: "Consistent application of evidence-based criteria"
    },
    {
      metric: "Review Timeliness", 
      target: "<24 hours",
      description: "Rapid response to clinical decision needs"
    },
    {
      metric: "Physician Satisfaction",
      target: ">90%",
      description: "Collaborative relationships with medical staff"
    },
    {
      metric: "Appeal Success Rate",
      target: ">85%",
      description: "Strong clinical documentation and advocacy"
    }
  ];

  const professionalStandards = [
    "Board-certified physician leadership in all clinical decisions",
    "Continuous medical education and training programs", 
    "Regular peer review and quality improvement initiatives",
    "Evidence-based utilization management protocols",
    "Proactive communication and consultation availability",
    "Commitment to reducing administrative burden on clinicians"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-100 p-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-2xl border border-white/20 backdrop-blur-sm">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
            Mission, Vision & Values
          </h1>
          <p className="text-indigo-100 text-xl font-medium">
            Manoj Gurung, MD & Yayra Musabek, MD UR-PA Program
          </p>
          <p className="text-indigo-200 mt-4 text-lg leading-relaxed max-w-3xl mx-auto">
            Guiding principles for excellence in utilization review and physician advisory services
          </p>
        </div>
      </div>

      {/* Mission and Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center shadow-lg">
              <mission.icon className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{mission.title}</h2>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{mission.description}</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center shadow-lg">
              <vision.icon className="w-8 h-8 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{vision.title}</h2>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{vision.description}</p>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-50 via-indigo-50 to-purple-50 p-8 border-b border-gray-200/50">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Core Values</h2>
          <p className="text-gray-600 text-center mt-3 text-lg">
            The fundamental principles that guide our practice and decision-making
          </p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-white to-gray-50">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl flex items-center justify-center shadow-lg">
                    <value.icon className="w-7 h-7 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed">{value.description}</p>
                
                <div className="space-y-3">
                  {value.principles.map((principle, principleIndex) => (
                    <div key={principleIndex} className="flex items-center text-sm text-gray-600 bg-white/70 p-3 rounded-lg border border-white/50">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {principle}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quality Commitments */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8 enhanced-card">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center gradient-text">Quality Commitments</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {qualityCommitments.map((commitment, index) => (
            <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border-2 border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300 enhanced-card">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-2">{commitment.target}</div>
              <div className="font-bold text-gray-900 mb-3 text-lg">{commitment.metric}</div>
              <div className="text-sm text-gray-600 leading-relaxed">{commitment.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Professional Standards */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8 enhanced-card">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 gradient-text">Professional Standards</h2>
        <p className="text-gray-700 mb-8 text-lg leading-relaxed">
          Our commitment to maintaining the highest standards of medical practice and utilization review
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {professionalStandards.map((standard, index) => (
            <div key={index} className="flex items-start space-x-4 p-5 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl border border-gray-200/50 hover:shadow-md transition-all duration-300 enhanced-card">
              <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mt-1">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-700 leading-relaxed">{standard}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center shadow-2xl border border-white/20 backdrop-blur-sm enhanced-card">
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Our Commitment to Excellence</h2>
        <p className="text-blue-100 mb-6 text-lg leading-relaxed max-w-3xl mx-auto">
          Every day, we strive to uphold these values in service of optimal patient care and healthcare resource stewardship.
        </p>
        <div className="text-blue-200 italic text-lg font-medium bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          "Excellence in utilization review through physician leadership, clinical expertise, and collaborative care."
        </div>
      </div>
    </div>
  );
}
