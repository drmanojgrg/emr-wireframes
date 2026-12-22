'use client';

import { TrendingUp, AlertTriangle, Target, DollarSign, Users, BarChart3, Activity, Clock, CheckCircle, XCircle, TrendingDown, ArrowUp, ArrowDown } from 'lucide-react';

export function ComprehensiveKPIGuide() {
  const kpiMetrics = [
    {
      title: 'Observation Rate',
      target: '18-22%',
      description: 'Percentage of total admissions placed in observation vs inpatient',
      icon: Target,
      priority: 'high',
      impact: {
        'Too High (Above 22%)': {
          effect: 'May reduce revenue and give less protection/appeal rights to patients',
          severity: 'negative',
          icon: 'down'
        },
        'Too Low (Under 18%)': {
          effect: 'Increases denials and may trigger compliance audits (especially for IP stay under 48hrs). May also decrease CMI.',
          severity: 'negative', 
          icon: 'down'
        },
        'At Target (18-22%)': {
          effect: 'Optimal balance between revenue protection and compliance',
          severity: 'positive',
          icon: 'up'
        }
      },
      actions: [
        'Review daily Blitz data and flag outliers',
        'Monitor trends weekly for pattern identification',
        'Track payer-specific observation requirements',
        'Ensure 2MN rule compliance for Medicare Advantage and Medicare'
      ],
      systemSpecific: true
    },
    {
      title: 'Denial Rate',
      target: 'Under 5%',
      description: 'The gray-zone fight of IP vs Observation status decisions',
      icon: XCircle,
      priority: 'critical',
      impact: {
        'High Rate (Above 5%)': {
          effect: 'High denial rates erode revenue and require extensive appeals process',
          severity: 'critical',
          icon: 'down'
        },
        'Low Rate (Under 5%)': {
          effect: 'Optimal performance - minimized revenue loss and administrative burden',
          severity: 'positive',
          icon: 'up'
        },
        'Trending Analysis': {
          effect: 'Track payer-specific trends and monitor overturn success rates',
          severity: 'neutral',
          icon: 'neutral'
        }
      },
      actions: [
        'Track payer-specific denial trends',
        'Monitor overturn success rates by reviewer',
        'Escalate systemic issues to administration',
        'Apply Medicare Advantage 2MN hospital level of care requirement rule',
        'Create DRG denials trend analysis',
        'Use reason for upheld denial for intervention strategies'
      ],
      specialFocus: 'Medicare Advantage plans should follow 2MN hospital level of care requirement rule'
    },
    {
      title: 'Readmission Rate',
      target: 'Under 15%',
      description: 'High-value target for quality and financial performance',
      icon: Activity,
      priority: 'high',
      impact: {
        'High Rate (Above 15%)': {
          effect: '30-day readmission penalties affect hospital reimbursement significantly',
          severity: 'critical',
          icon: 'down'
        },
        'Artificial Reduction Risk': {
          effect: 'Aggressive IP status placement may artificially lower observation but worsen readmission penalties',
          severity: 'warning',
          icon: 'down'
        },
        'Low Rate (Under 15%)': {
          effect: 'Excellent quality performance with financial benefits',
          severity: 'positive',
          icon: 'up'
        }
      },
      actions: [
        'Monitor 30-day readmissions by service line',
        'Stratify readmissions by diagnosis category',
        'Balance UR decisions with quality impact',
        'Implement PA intervention readmission checklist',
        'Focus on high-target diagnoses: COPD, CHF',
        'Track prior readmission history patterns'
      ],
      interventions: [
        'Readmission checklist packet for high-target diagnoses',
        'COPD and CHF specific protocols',
        'Prior readmission history review'
      ]
    },
    {
      title: 'Case Mix Index (CMI)',
      target: 'Above 1.5',
      description: 'Reflects patient complexity and drives hospital reimbursement',
      icon: TrendingUp,
      priority: 'high',
      impact: {
        'Low CMI (Under 1.5)': {
          effect: 'Low CMI may indicate under-documentation of patient severity - lost revenue opportunity',
          severity: 'negative',
          icon: 'down'
        },
        'High CMI (Above 1.5)': {
          effect: 'Proper documentation improves DRG assignment and reimbursement',
          severity: 'positive',
          icon: 'up'
        },
        'Optimization Focus': {
          effect: 'ICU/PRG CDI optimization focuses on IP cases approaching 48 hours',
          severity: 'neutral',
          icon: 'neutral'
        }
      },
      actions: [
        'Review daily CDI/UR flagged cases',
        'Focus on accurate diagnosis capture',
        'Trend CMI monthly for performance tracking',
        'ICU/PRG CDI optimization review',
        'Issue rapid queries for unclear documentation',
        'Align queries for 2nd day of care (not first day of service)'
      ],
      optimization: 'ICU/PRG CDI optimization focuses on IP cases approaching 48 hours'
    },
 
    {
      title: 'Medicaid Inpatient Days (DSH)',
      target: 'Maximize eligible days',
      description: 'Rare but high-value KPI for institutions serving Medicaid populations',
      icon: DollarSign,
      priority: 'medium',
      impact: {
        'High DSH Percentage': {
          effect: 'Medicaid inpatient coverage has significant financial impact for eligible hospitals',
          severity: 'positive',
          icon: 'up'
        },
        'Low DSH Percentage': {
          effect: 'Missed opportunities for DSH reimbursement - review status assignments',
          severity: 'negative',
          icon: 'down'
        },
        'Formula': {
          effect: 'DSH % = (Medicaid IP Days + Medicare SSI Days) ÷ Total IP Days',
          severity: 'neutral',
          icon: 'neutral'
        }
      },
      actions: [
        'Track inpatient utilization for Medicaid patients',
        'Local outreach to medicaid clinics',
        'Monitor payer reimbursements and DSH calculations',
        'Ensure appropriate status assignment for Medicaid patients',
        'Calculate monthly DSH impact on hospital revenue'
      ],
      tracking: {
        current_dsh_percentage: '_____%',
        monthly_medicaid_ip_days: '_____',
        monthly_total_ip_days: '_____',
        estimated_annual_dsh_payment_impact: '$______'
      }
    }
  ];

  const getStatusColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getImpactIcon = (iconType: string) => {
    switch (iconType) {
      case 'up': return <ArrowUp className="h-4 w-4 text-green-600" />;
      case 'down': return <ArrowDown className="h-4 w-4 text-red-600" />;
      case 'neutral': return <BarChart3 className="h-4 w-4 text-blue-600" />;
      default: return <BarChart3 className="h-4 w-4 text-gray-600" />;
    }
  };

  const getImpactSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'positive': return 'bg-green-50 border-green-200 text-green-800';
      case 'negative': return 'bg-red-50 border-red-200 text-red-800';
      case 'critical': return 'bg-red-100 border-red-300 text-red-900';
      case 'warning': return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'neutral': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      case 'high': return <TrendingUp className="h-4 w-4" />;
      default: return <BarChart3 className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Enhanced Header */}
      <div className="text-center mb-12">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold mb-3">
            Comprehensive KPI Guide
          </h1>
          <p className="text-xl mb-4">
            Critical performance indicators for PA-UR excellence and financial optimization
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 max-w-4xl mx-auto">
            <p className="text-lg font-medium mb-2">📊 Performance Impact Legend:</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <ArrowUp className="h-4 w-4 text-green-300" />
                <span>Positive Impact - Above Benchmark</span>
              </div>
              <div className="flex items-center space-x-2">
                <ArrowDown className="h-4 w-4 text-red-300" />
                <span>Negative Impact - Below Benchmark</span>
              </div>
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4 text-blue-300" />
                <span>Neutral/Informational</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Reference Navigation */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <Target className="h-5 w-5 text-blue-600 mr-2" />
          Quick KPI Reference
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {kpiMetrics.map((kpi, index) => {
            const IconComponent = kpi.icon;
            return (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors cursor-pointer"
                   onClick={() => document.getElementById(`kpi-${index}`)?.scrollIntoView({ behavior: 'smooth' })}>
                <IconComponent className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900">{kpi.title}</div>
                  <div className="text-sm text-blue-600 font-semibold">Target: {kpi.target}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8">
        {kpiMetrics.map((kpi, index) => {
          const IconComponent = kpi.icon;
          return (
            <div key={index} id={`kpi-${index}`} className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b-2 border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white rounded-xl shadow-md">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{kpi.title}</h3>
                      <p className="text-gray-600 text-lg">{kpi.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold border-2 ${getStatusColor(kpi.priority)}`}>
                      {getPriorityIcon(kpi.priority)}
                      <span className="ml-2 uppercase tracking-wide">{kpi.priority}</span>
                    </span>
                    <div className="text-right bg-white rounded-lg px-4 py-2 shadow-sm border">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Target</div>
                      <div className="text-xl font-bold text-blue-600">{kpi.target}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Enhanced Impact Analysis */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <AlertTriangle className="h-5 w-5 text-orange-500 mr-2" />
                      Performance Impact Analysis
                    </h4>
                    <div className="space-y-3">
                      {Object.entries(kpi.impact).map(([scenario, data]) => {
                        const impactData = data as { effect: string; severity: string; icon: string };
                        return (
                          <div key={scenario} className={`p-4 rounded-lg border-2 ${getImpactSeverityStyle(impactData.severity)}`}>
                            <div className="flex items-start space-x-3">
                              <div className="flex-shrink-0 mt-0.5">
                                {getImpactIcon(impactData.icon)}
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-bold mb-1">{scenario}</div>
                                <div className="text-sm">{impactData.effect}</div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Items */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Action Items
                    </h4>
                    <ul className="space-y-2">
                      {kpi.actions.map((action, actionIndex) => (
                        <li key={actionIndex} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Special Features */}
                {(kpi.specialFocus || kpi.interventions || kpi.tracking || kpi.guidelines) && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="grid md:grid-cols-2 gap-4">
                      {kpi.specialFocus && (
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <h5 className="font-semibold text-blue-900 mb-2">Special Focus</h5>
                          <p className="text-sm text-blue-800">{kpi.specialFocus}</p>
                        </div>
                      )}
                      
                      {kpi.interventions && (
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <h5 className="font-semibold text-green-900 mb-2">Interventions</h5>
                          <ul className="text-sm text-green-800 space-y-1">
                            {kpi.interventions.map((intervention, i) => (
                              <li key={i}>• {intervention}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {kpi.guidelines && (
                        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                          <h5 className="font-semibold text-purple-900 mb-2">Guidelines</h5>
                          <p className="text-sm text-purple-800">{kpi.guidelines}</p>
                        </div>
                      )}

                      {kpi.tracking && (
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <h5 className="font-semibold text-yellow-900 mb-2">Current Performance Tracking</h5>
                          <div className="text-sm text-yellow-800 space-y-1">
                            {Object.entries(kpi.tracking).map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="capitalize">{key.replace(/_/g, ' ')}: </span>
                                <span className="font-mono">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Dashboard */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white mt-8">
        <h2 className="text-2xl font-bold mb-4">Performance Excellence Summary</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h3 className="font-semibold mb-2 flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Financial Impact
            </h3>
            <p className="text-sm opacity-90">
              Optimizing these KPIs can result in 15-25% improvement in overall hospital revenue cycle performance
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h3 className="font-semibold mb-2 flex items-center">
              <Activity className="h-4 w-4 mr-2" />
              Quality Outcomes
            </h3>
            <p className="text-sm opacity-90">
              Balanced approach ensures patient safety while maintaining appropriate utilization standards
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h3 className="font-semibold mb-2 flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              Compliance Assurance
            </h3>
            <p className="text-sm opacity-90">
              Systematic tracking prevents audit triggers and ensures regulatory compliance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
