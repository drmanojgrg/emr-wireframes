'use client';

import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, User, Calendar, FileText, TrendingUp, Filter, Download, RefreshCw, Eye, ArrowRightCircle, Repeat } from 'lucide-react';

interface PlacementIssueCase {
  id: string;
  patientInfo: {
    name: string;
    mrn: string;
    dob: string;
    age: number;
  };
  admissionInfo: {
    admissionType: 'inpatient' | 'observation' | 'outpatient';
    admissionDate: string;
    currentLOS: number;
    expectedDischarge: string;
    readmissionWithin30Days: boolean;
    previousDischargeDate?: string;
  };
  payerInfo: {
    insurance: string;
    plan: string;
  };
  issueDetails: {
    type: 'placement' | 'long_stay' | 'readmission' | 'multiple';
    description: string;
    riskLevel: 'high' | 'medium' | 'low';
    recommendedAction: string;
    financialImpact: number;
  };
  clinicalInfo: {
    diagnosis: string;
    comorbidities: string[];
    complications: string[];
  };
}

const PlacementIssuesDashboard: React.FC = () => {
  const [cases, setCases] = useState<PlacementIssueCase[]>([]);
  const [filteredCases, setFilteredCases] = useState<PlacementIssueCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    issueType: 'all',
    riskLevel: 'all',
    payer: 'all',
    dateRange: '7'
  });
  const [selectedCase, setSelectedCase] = useState<PlacementIssueCase | null>(null);

  useEffect(() => {
    loadCases();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [cases, filters]);

  const loadCases = async () => {
    setLoading(true);
    // Mock data for demonstration
    const mockCases: PlacementIssueCase[] = [
      {
        id: 'PI-001',
        patientInfo: {
          name: 'Linda Carter',
          mrn: 'MRN123456',
          dob: '1940-05-10',
          age: 85
        },
        admissionInfo: {
          admissionType: 'observation',
          admissionDate: '2025-07-15',
          currentLOS: 8,
          expectedDischarge: '2025-07-23',
          readmissionWithin30Days: false
        },
        payerInfo: {
          insurance: 'Medicare',
          plan: 'Medicare Part A'
        },
        issueDetails: {
          type: 'long_stay',
          description: 'Observation > 7 days',
          riskLevel: 'high',
          recommendedAction: 'Review for inpatient conversion and discharge planning',
          financialImpact: 12000
        },
        clinicalInfo: {
          diagnosis: 'CHF exacerbation',
          comorbidities: ['Hypertension', 'COPD'],
          complications: []
        }
      },
      {
        id: 'PI-002',
        patientInfo: {
          name: 'John Smith',
          mrn: 'MRN654321',
          dob: '1955-11-20',
          age: 69
        },
        admissionInfo: {
          admissionType: 'inpatient',
          admissionDate: '2025-07-01',
          currentLOS: 10,
          expectedDischarge: '2025-07-11',
          readmissionWithin30Days: true,
          previousDischargeDate: '2025-06-20'
        },
        payerInfo: {
          insurance: 'Aetna',
          plan: 'Aetna Gold'
        },
        issueDetails: {
          type: 'readmission',
          description: 'Readmission within 30 days',
          riskLevel: 'medium',
          recommendedAction: 'Review for preventable readmission and care coordination',
          financialImpact: 9000
        },
        clinicalInfo: {
          diagnosis: 'Pneumonia',
          comorbidities: ['Diabetes'],
          complications: ['Sepsis']
        }
      },
      {
        id: 'PI-003',
        patientInfo: {
          name: 'Emily Davis',
          mrn: 'MRN789012',
          dob: '1972-03-30',
          age: 53
        },
        admissionInfo: {
          admissionType: 'observation',
          admissionDate: '2025-07-18',
          currentLOS: 9,
          expectedDischarge: '2025-07-27',
          readmissionWithin30Days: false
        },
        payerInfo: {
          insurance: 'Medicaid',
          plan: 'Medicaid Managed Care'
        },
        issueDetails: {
          type: 'placement',
          description: 'Placement issue - awaiting SNF bed',
          riskLevel: 'medium',
          recommendedAction: 'Coordinate with SNF and case management',
          financialImpact: 7000
        },
        clinicalInfo: {
          diagnosis: 'Stroke',
          comorbidities: ['Atrial fibrillation'],
          complications: ['Dysphagia']
        }
      }
    ];
    setCases(mockCases);
    setLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...cases];
    if (filters.issueType !== 'all') {
      filtered = filtered.filter(c => c.issueDetails.type === filters.issueType);
    }
    if (filters.riskLevel !== 'all') {
      filtered = filtered.filter(c => c.issueDetails.riskLevel === filters.riskLevel);
    }
    if (filters.payer !== 'all') {
      filtered = filtered.filter(c => c.payerInfo.insurance.toLowerCase().includes(filters.payer.toLowerCase()));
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

  const getIssueTypeColor = (type: string) => {
    switch (type) {
      case 'placement': return 'bg-blue-100 text-blue-800';
      case 'long_stay': return 'bg-orange-100 text-orange-800';
      case 'readmission': return 'bg-purple-100 text-purple-800';
      case 'multiple': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <ArrowRightCircle className="w-8 h-8 mr-3 text-blue-600" />
          Placement Issues & Long Stay Review
        </h1>
        <p className="mt-2 text-gray-600">
          Identify placement issues, {'>'}7 day LOS stays, and readmission cases for review and care coordination
        </p>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 mr-2 text-gray-600" />
          <h3 className="text-lg font-medium text-gray-900">Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type</label>
            <select
              value={filters.issueType}
              onChange={e => setFilters({ ...filters, issueType: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="all">All Types</option>
              <option value="placement">Placement Issues</option>
              <option value="long_stay">LOS {'>'} 7 Days</option>
              <option value="readmission">Readmission</option>
              <option value="multiple">Multiple</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Risk Level</label>
            <select
              value={filters.riskLevel}
              onChange={e => setFilters({ ...filters, riskLevel: e.target.value })}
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
              onChange={e => setFilters({ ...filters, payer: e.target.value })}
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
              onChange={e => setFilters({ ...filters, dateRange: e.target.value })}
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
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Cases Requiring Review</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient & Case</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Admission Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <span className="ml-2">Loading cases...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No cases found for the selected filters.</td>
                </tr>
              ) : (
                filteredCases.map(case_ => (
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
                        <div className="text-sm font-medium text-gray-900">{case_.admissionInfo.admissionType.toUpperCase()}</div>
                        <div className="text-sm text-gray-500">Admit Date: {case_.admissionInfo.admissionDate}</div>
                        <div className="text-sm text-gray-500">Current LOS: {case_.admissionInfo.currentLOS} days</div>
                        {case_.admissionInfo.readmissionWithin30Days && (
                          <div className="text-sm text-purple-600">Readmission within 30 days</div>
                        )}
                        {case_.admissionInfo.previousDischargeDate && (
                          <div className="text-xs text-gray-400">Prev Discharge: {case_.admissionInfo.previousDischargeDate}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getIssueTypeColor(case_.issueDetails.type)}`}>{case_.issueDetails.type.replace('_', ' ').toUpperCase()}</span>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskLevelColor(case_.issueDetails.riskLevel)}`}>{case_.issueDetails.riskLevel.toUpperCase()} RISK</span>
                        <div className="text-sm text-gray-900 font-medium">${case_.issueDetails.financialImpact.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{case_.issueDetails.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedCase(case_)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => setSelectedCase(null)}
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold mb-4">Case Review: {selectedCase.id}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Admission Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Admission Type:</strong> {selectedCase.admissionInfo.admissionType}</div>
                  <div><strong>Admit Date:</strong> {selectedCase.admissionInfo.admissionDate}</div>
                  <div><strong>Current LOS:</strong> {selectedCase.admissionInfo.currentLOS} days</div>
                  <div><strong>Expected Discharge:</strong> {selectedCase.admissionInfo.expectedDischarge}</div>
                  {selectedCase.admissionInfo.readmissionWithin30Days && (
                    <div className="text-purple-600">Readmission within 30 days</div>
                  )}
                  {selectedCase.admissionInfo.previousDischargeDate && (
                    <div className="text-xs text-gray-400">Prev Discharge: {selectedCase.admissionInfo.previousDischargeDate}</div>
                  )}
                </div>
              </div>
              <div className="md:col-span-2 bg-orange-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center text-orange-800">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Issue Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="mb-2">
                      <strong>Issue Type:</strong>
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getIssueTypeColor(selectedCase.issueDetails.type)}`}>{selectedCase.issueDetails.type.replace('_', ' ').toUpperCase()}</span>
                    </div>
                    <div className="mb-2">
                      <strong>Risk Level:</strong>
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskLevelColor(selectedCase.issueDetails.riskLevel)}`}>{selectedCase.issueDetails.riskLevel.toUpperCase()}</span>
                    </div>
                    <div><strong>Financial Impact:</strong> ${selectedCase.issueDetails.financialImpact.toLocaleString()}</div>
                  </div>
                  <div>
                    <div><strong>Description:</strong> {selectedCase.issueDetails.description}</div>
                    <div><strong>Recommended Action:</strong> {selectedCase.issueDetails.recommendedAction}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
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
    </div>
  );
};

export default PlacementIssuesDashboard;
