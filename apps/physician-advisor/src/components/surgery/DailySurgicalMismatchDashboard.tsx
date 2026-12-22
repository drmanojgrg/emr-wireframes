'use client';

import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Clock,
  User,
  Calendar,
  FileText,
  TrendingUp,
  Filter,
  Download,
  RefreshCw,
  Eye,
  DollarSign,
  Shield,
  Activity
} from 'lucide-react';
import EstimatedLOSCalculator from '../tools/EstimatedLOSCalculator';
import { checkMedicareInpatientOnly, IPOCheckResult } from '@/utils/medicareInpatientOnlyList';

interface SurgicalMismatchCase {
  id: string;
  patientInfo: {
    name: string;
    mrn: string;
    dob: string;
    age: number;
  };
  surgeryInfo: {
    cptCode: string;
    description: string;
    surgeonName: string;
    surgeryDate: string;
    preOpNote: string;
    estimatedLOS: number;
  };
  admissionInfo: {
    admissionType: 'inpatient' | 'observation' | 'outpatient';
    admissionDate: string;
    currentLOS: number;
    expectedDischarge: string;
  };
  payerInfo: {
    insurance: string;
    plan: string;
  };
  mismatchDetails: {
    type: 'ipo_violation' | 'los_mismatch' | 'both';
    ipoViolation: boolean;
    losEstimate: number;
    actualAdmissionType: string;
    recommendedAction: string;
    financialImpact: number;
    riskLevel: 'high' | 'medium' | 'low';
  };
  clinicalInfo: {
    diagnosis: string;
    comorbidities: string[];
    complications: string[];
  };
}

const DailySurgicalMismatchDashboard: React.FC = () => {
  const [mismatchCases, setMismatchCases] = useState<SurgicalMismatchCase[]>([]);
  const [filteredCases, setFilteredCases] = useState<SurgicalMismatchCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState<SurgicalMismatchCase | null>(null);
  const [showLOSCalculator, setShowLOSCalculator] = useState(false);
  const [filters, setFilters] = useState({
    mismatchType: 'all',
    riskLevel: 'all',
    payer: 'all',
    dateRange: '7'
  });

  useEffect(() => {
    loadMismatchCases();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [mismatchCases, filters]);

  const loadMismatchCases = async () => {
    setLoading(true);
    
    // Generate mock surgical mismatch cases
    const mockCases: SurgicalMismatchCase[] = [
      {
        id: 'SMC-001',
        patientInfo: {
          name: 'Robert Johnson',
          mrn: 'MRN789012',
          dob: '1955-03-15',
          age: 70
        },
        surgeryInfo: {
          cptCode: '27447',
          description: 'Total knee arthroplasty',
          surgeonName: 'Dr. Michael Chen',
          surgeryDate: '2025-07-25',
          preOpNote: 'Complex revision case, expected 4-5 day stay for PT/OT',
          estimatedLOS: 4
        },
        admissionInfo: {
          admissionType: 'observation',
          admissionDate: '2025-07-25',
          currentLOS: 1,
          expectedDischarge: '2025-07-27'
        },
        payerInfo: {
          insurance: 'Medicare',
          plan: 'Medicare Part A'
        },
        mismatchDetails: {
          type: 'both',
          ipoViolation: true,
          losEstimate: 4,
          actualAdmissionType: 'observation',
          recommendedAction: 'Convert to inpatient immediately - IPO violation',
          financialImpact: 15000,
          riskLevel: 'high'
        },
        clinicalInfo: {
          diagnosis: 'Severe osteoarthritis, right knee',
          comorbidities: ['Diabetes Type 2', 'Hypertension', 'Obesity'],
          complications: []
        }
      },
      {
        id: 'SMC-002',
        patientInfo: {
          name: 'Maria Rodriguez',
          mrn: 'MRN345678',
          dob: '1968-08-22',
          age: 57
        },
        surgeryInfo: {
          cptCode: '47562',
          description: 'Laparoscopic cholecystectomy',
          surgeonName: 'Dr. Sarah Kim',
          surgeryDate: '2025-07-24',
          preOpNote: 'Complicated case with adhesions, anticipate 3-4 day recovery',
          estimatedLOS: 3
        },
        admissionInfo: {
          admissionType: 'observation',
          admissionDate: '2025-07-24',
          currentLOS: 2,
          expectedDischarge: '2025-07-26'
        },
        payerInfo: {
          insurance: 'Aetna',
          plan: 'Aetna Better Health'
        },
        mismatchDetails: {
          type: 'los_mismatch',
          ipoViolation: false,
          losEstimate: 3,
          actualAdmissionType: 'observation',
          recommendedAction: 'Consider inpatient conversion for anticipated LOS > 2 days',
          financialImpact: 8500,
          riskLevel: 'medium'
        },
        clinicalInfo: {
          diagnosis: 'Cholelithiasis with acute cholecystitis',
          comorbidities: ['COPD', 'Smoking history'],
          complications: ['Perioperative bleeding']
        }
      },
      {
        id: 'SMC-003',
        patientInfo: {
          name: 'James Wilson',
          mrn: 'MRN901234',
          dob: '1945-12-10',
          age: 79
        },
        surgeryInfo: {
          cptCode: '33533',
          description: 'Coronary artery bypass, single vessel',
          surgeonName: 'Dr. Robert Adams',
          surgeryDate: '2025-07-23',
          preOpNote: 'High-risk patient, anticipated ICU stay 2-3 days, total LOS 5-7 days',
          estimatedLOS: 6
        },
        admissionInfo: {
          admissionType: 'observation',
          admissionDate: '2025-07-23',
          currentLOS: 3,
          expectedDischarge: '2025-07-29'
        },
        payerInfo: {
          insurance: 'Medicare',
          plan: 'Medicare Advantage'
        },
        mismatchDetails: {
          type: 'both',
          ipoViolation: true,
          losEstimate: 6,
          actualAdmissionType: 'observation',
          recommendedAction: 'URGENT: Convert to inpatient - IPO violation, high financial risk',
          financialImpact: 35000,
          riskLevel: 'high'
        },
        clinicalInfo: {
          diagnosis: 'Coronary artery disease, single vessel',
          comorbidities: ['Heart failure', 'Diabetes', 'Chronic kidney disease'],
          complications: ['Post-op atrial fibrillation']
        }
      }
    ];

    // Check IPO violations for each case
    const casesWithIPO = mockCases.map(case_ => {
      const ipoResult = checkMedicareInpatientOnly([case_.surgeryInfo.cptCode]);
      return {
        ...case_,
        mismatchDetails: {
          ...case_.mismatchDetails,
          ipoViolation: ipoResult.isInpatientOnly
        }
      };
    });

    setMismatchCases(casesWithIPO);
    setLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...mismatchCases];

    if (filters.mismatchType !== 'all') {
      filtered = filtered.filter(case_ => case_.mismatchDetails.type === filters.mismatchType);
    }

    if (filters.riskLevel !== 'all') {
      filtered = filtered.filter(case_ => case_.mismatchDetails.riskLevel === filters.riskLevel);
    }

    if (filters.payer !== 'all') {
      filtered = filtered.filter(case_ => case_.payerInfo.insurance.toLowerCase().includes(filters.payer.toLowerCase()));
    }

    setFilteredCases(filtered);
  };

  const getRiskLevelColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMismatchTypeColor = (type: string) => {
    switch (type) {
      case 'ipo_violation': return 'bg-red-100 text-red-800';
      case 'los_mismatch': return 'bg-orange-100 text-orange-800';
      case 'both': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLOSCalculatorPatient = (case_: SurgicalMismatchCase) => ({
    name: case_.patientInfo.name,
    dob: case_.patientInfo.dob,
    diagnosis: case_.clinicalInfo.diagnosis,
    procedure: case_.surgeryInfo.description,
    payer: case_.payerInfo.insurance,
    age: case_.patientInfo.age,
    comorbidities: case_.clinicalInfo.comorbidities.join(', ')
  });

  const exportToCSV = () => {
    const headers = ['Case ID', 'Patient', 'Surgery', 'Admission Type', 'Risk Level', 'Financial Impact', 'Action Required'];
    const rows = filteredCases.map(case_ => [
      case_.id,
      case_.patientInfo.name,
      case_.surgeryInfo.description,
      case_.admissionInfo.admissionType,
      case_.mismatchDetails.riskLevel,
      `$${case_.mismatchDetails.financialImpact.toLocaleString()}`,
      case_.mismatchDetails.recommendedAction
    ]);
    
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `surgical-mismatch-review-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <AlertTriangle className="w-8 h-8 mr-3 text-red-600" />
              Daily Surgical Mismatch Review
            </h1>
            <p className="mt-2 text-gray-600">
              Monitor IPO violations and LOS mismatches for surgical cases admitted as observation
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={loadMismatchCases}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button
              onClick={exportToCSV}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Mismatches</p>
                <p className="text-2xl font-bold text-gray-900">{filteredCases.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">IPO Violations</p>
                <p className="text-2xl font-bold text-red-600">
                  {filteredCases.filter(c => c.mismatchDetails.ipoViolation).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">LOS Mismatches</p>
                <p className="text-2xl font-bold text-orange-600">
                  {filteredCases.filter(c => c.mismatchDetails.type === 'los_mismatch' || c.mismatchDetails.type === 'both').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Financial Impact</p>
                <p className="text-2xl font-bold text-green-600">
                  ${filteredCases.reduce((sum, c) => sum + c.mismatchDetails.financialImpact, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 mr-2 text-gray-600" />
          <h3 className="text-lg font-medium text-gray-900">Filters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mismatch Type</label>
            <select
              value={filters.mismatchType}
              onChange={(e) => setFilters({ ...filters, mismatchType: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="all">All Types</option>
              <option value="ipo_violation">IPO Violations</option>
              <option value="los_mismatch">LOS Mismatches</option>
              <option value="both">Both</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Risk Level</label>
            <select
              value={filters.riskLevel}
              onChange={(e) => setFilters({ ...filters, riskLevel: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="all">All Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payer</label>
            <select
              value={filters.payer}
              onChange={(e) => setFilters({ ...filters, payer: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="all">All Payers</option>
              <option value="medicare">Medicare</option>
              <option value="medicaid">Medicaid</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="1">Today</option>
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cases Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Mismatch Cases Requiring Review</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient & Case
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Surgery Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Admission Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mismatch Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <span className="ml-2">Loading cases...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    No mismatch cases found for the selected filters.
                  </td>
                </tr>
              ) : (
                filteredCases.map((case_) => (
                  <tr key={case_.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{case_.patientInfo.name}</div>
                        <div className="text-sm text-gray-500">MRN: {case_.patientInfo.mrn}</div>
                        <div className="text-sm text-gray-500">Age: {case_.patientInfo.age}</div>
                        <div className="text-xs text-gray-400">{case_.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{case_.surgeryInfo.description}</div>
                        <div className="text-sm text-gray-500">CPT: {case_.surgeryInfo.cptCode}</div>
                        <div className="text-sm text-gray-500">Surgeon: {case_.surgeryInfo.surgeonName}</div>
                        <div className="text-sm text-gray-500">Date: {case_.surgeryInfo.surgeryDate}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="flex items-center mb-1">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            case_.admissionInfo.admissionType === 'observation' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {case_.admissionInfo.admissionType.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">Current LOS: {case_.admissionInfo.currentLOS} days</div>
                        <div className="text-sm text-gray-500">Est. LOS: {case_.surgeryInfo.estimatedLOS} days</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMismatchTypeColor(case_.mismatchDetails.type)}`}>
                          {case_.mismatchDetails.type.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskLevelColor(case_.mismatchDetails.riskLevel)}`}>
                          {case_.mismatchDetails.riskLevel.toUpperCase()} RISK
                        </span>
                        <div className="text-sm text-gray-900 font-medium">
                          ${case_.mismatchDetails.financialImpact.toLocaleString()}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedCase(case_)}
                          className="text-blue-600 hover:text-blue-900"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedCase(case_);
                            setShowLOSCalculator(true);
                          }}
                          className="text-green-600 hover:text-green-900"
                          title="LOS Calculator"
                        >
                          <Activity className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Details Modal */}
      {selectedCase && !showLOSCalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => setSelectedCase(null)}
              aria-label="Close"
            >
              ×
            </button>
            
            <h2 className="text-2xl font-bold mb-4">Case Review: {selectedCase.id}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Patient Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Patient Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {selectedCase.patientInfo.name}</div>
                  <div><strong>MRN:</strong> {selectedCase.patientInfo.mrn}</div>
                  <div><strong>DOB:</strong> {selectedCase.patientInfo.dob}</div>
                  <div><strong>Age:</strong> {selectedCase.patientInfo.age}</div>
                  <div><strong>Insurance:</strong> {selectedCase.payerInfo.insurance}</div>
                </div>
              </div>

              {/* Surgery Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Surgery Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Procedure:</strong> {selectedCase.surgeryInfo.description}</div>
                  <div><strong>CPT Code:</strong> {selectedCase.surgeryInfo.cptCode}</div>
                  <div><strong>Surgeon:</strong> {selectedCase.surgeryInfo.surgeonName}</div>
                  <div><strong>Surgery Date:</strong> {selectedCase.surgeryInfo.surgeryDate}</div>
                  <div><strong>Estimated LOS:</strong> {selectedCase.surgeryInfo.estimatedLOS} days</div>
                </div>
              </div>

              {/* Mismatch Analysis */}
              <div className="md:col-span-2 bg-red-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center text-red-800">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Mismatch Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="mb-2">
                      <strong>Mismatch Type:</strong>
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMismatchTypeColor(selectedCase.mismatchDetails.type)}`}>
                        {selectedCase.mismatchDetails.type.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <div className="mb-2">
                      <strong>Risk Level:</strong>
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskLevelColor(selectedCase.mismatchDetails.riskLevel)}`}>
                        {selectedCase.mismatchDetails.riskLevel.toUpperCase()}
                      </span>
                    </div>
                    <div><strong>IPO Violation:</strong> {selectedCase.mismatchDetails.ipoViolation ? 'Yes' : 'No'}</div>
                    <div><strong>Financial Impact:</strong> ${selectedCase.mismatchDetails.financialImpact.toLocaleString()}</div>
                  </div>
                  <div>
                    <div><strong>Current Admission:</strong> {selectedCase.admissionInfo.admissionType}</div>
                    <div><strong>Current LOS:</strong> {selectedCase.admissionInfo.currentLOS} days</div>
                    <div><strong>Estimated LOS:</strong> {selectedCase.mismatchDetails.losEstimate} days</div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-white rounded border-l-4 border-red-500">
                  <strong>Recommended Action:</strong>
                  <p className="mt-1">{selectedCase.mismatchDetails.recommendedAction}</p>
                </div>
              </div>

              {/* Pre-Op Note */}
              <div className="md:col-span-2 bg-blue-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3">Pre-Operative Note</h3>
                <p className="text-sm text-gray-700">{selectedCase.surgeryInfo.preOpNote}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowLOSCalculator(true);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Verify LOS with AI
              </button>
              <button
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOS Calculator Modal */}
      {selectedCase && showLOSCalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => {
                setShowLOSCalculator(false);
                setSelectedCase(null);
              }}
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-4">LOS Verification - {selectedCase.id}</h2>
            <EstimatedLOSCalculator patient={getLOSCalculatorPatient(selectedCase)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DailySurgicalMismatchDashboard;
