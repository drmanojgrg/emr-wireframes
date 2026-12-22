'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  ExternalLink,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';

// RCM Data Types
export interface RCMCaseData {
  fin: string;
  patientName: string;
  hospitalStatus: 'IP' | 'OBS' | 'OP';
  adtFeedClass: 'IP' | 'OBS' | 'OP';
  insuranceType: string;
  initialDenial?: 'RETRO' | 'CONCURRENT' | 'REDMISSION';
  flaggedForP2P: boolean;
  p2pOutcome?: 'APPROVED' | 'DENIED' | 'PENDING';
  appealLetter?: string;
  level2Outcome?: 'APPROVED' | 'DENIED' | 'PENDING';
  iroJocOutcome?: 'APPROVED' | 'DENIED' | 'PENDING';
  paFinalClass: 'IP' | 'OBS' | 'OP';
  claimFinalClass: 'IP' | 'OBS' | 'OP';
  revenueAllowed?: number;
  claimStatus: 'PAID' | 'PENDING' | 'DENIED' | 'APPROVED_PENDING_PAY';
  statusHistory: string;
  mismatchFlag: boolean; // Red flag when ADT and PA outcome don't match
  flaggedCases: {
    highRisk: boolean;
    complexCase: boolean;
    multipleAppeals: boolean;
    revenueAtRisk: boolean;
    complianceIssue: boolean;
    physicianEscalation: boolean;
    payerPattern: boolean;
    timeoutRisk: boolean;
  };
}

export interface RCMMetrics {
  initialDenialRate: number;
  observationRate: number;
  p2pOverturnRate: number;
  appealWinRate: number;
  overallOverturnRate: number;
  totalRevenue: number;
  totalCases: number;
  monthlyData: {
    totalIPClaims: number;
    initialDenials: number;
    totalFinalizedClaims: number;
    finalObsClaims: number;
    successfulP2Ps: number;
    totalP2Ps: number;
    level2Wins: number;
    totalLevel2Appeals: number;
    totalAppealsWon: number;
    totalAppeals: number;
  };
}

export function RCMDashboard() {
  const [rcmData, setRCMData] = useState<RCMCaseData[]>([]);
  const [metrics, setMetrics] = useState<RCMMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    // Mock RCM data - in real system, this would come from integrated data sources
    const mockRCMData: RCMCaseData[] = [
      {
        fin: '1232144214',
        patientName: 'RH',
        hospitalStatus: 'IP',
        adtFeedClass: 'IP',
        insuranceType: 'BCBS',
        initialDenial: 'RETRO',
        flaggedForP2P: true,
        p2pOutcome: 'DENIED',
        appealLetter: 'APPEAL_LETTER_001.pdf',
        level2Outcome: undefined,
        iroJocOutcome: undefined,
        paFinalClass: 'OBS',
        claimFinalClass: 'OBS',
        revenueAllowed: 0,
        claimStatus: 'APPROVED_PENDING_PAY',
        statusHistory: 'OBS→IP',
        mismatchFlag: true, // PA says OBS but ADT was IP
        flaggedCases: {
          highRisk: true,
          complexCase: true,
          multipleAppeals: true,
          revenueAtRisk: true,
          complianceIssue: false,
          physicianEscalation: false,
          payerPattern: true,
          timeoutRisk: false
        }
      },
      {
        fin: '0120374123',
        patientName: 'RI',
        hospitalStatus: 'IP',
        adtFeedClass: 'IP',
        insuranceType: 'UHC Seniors',
        initialDenial: 'RETRO',
        flaggedForP2P: false,
        p2pOutcome: undefined,
        paFinalClass: 'OBS',
        claimFinalClass: 'OBS',
        revenueAllowed: 4000,
        claimStatus: 'PAID',
        statusHistory: 'IP',
        mismatchFlag: true, // PA says OBS but ADT was IP
        flaggedCases: {
          highRisk: false,
          complexCase: false,
          multipleAppeals: false,
          revenueAtRisk: false,
          complianceIssue: true,
          physicianEscalation: false,
          payerPattern: false,
          timeoutRisk: false
        }
      },
      {
        fin: '123PIOY423',
        patientName: 'MG',
        hospitalStatus: 'IP',
        adtFeedClass: 'IP',
        insuranceType: 'Blue Chip',
        initialDenial: 'REDMISSION',
        flaggedForP2P: true,
        p2pOutcome: 'DENIED',
        appealLetter: 'APPEAL_LETTER_002.pdf',
        level2Outcome: 'DENIED',
        iroJocOutcome: undefined,
        paFinalClass: 'IP',
        claimFinalClass: 'IP',
        revenueAllowed: 0, // Lumped into prior admission
        claimStatus: 'PAID',
        statusHistory: 'OBS→IP',
        mismatchFlag: false,
        flaggedCases: {
          highRisk: true,
          complexCase: true,
          multipleAppeals: true,
          revenueAtRisk: true,
          complianceIssue: false,
          physicianEscalation: true,
          payerPattern: true,
          timeoutRisk: false
        }
      },
      {
        fin: '123412512',
        patientName: 'HG',
        hospitalStatus: 'IP',
        adtFeedClass: 'IP',
        insuranceType: 'FFS Medicare',
        initialDenial: undefined,
        flaggedForP2P: false,
        p2pOutcome: undefined,
        paFinalClass: 'IP',
        claimFinalClass: 'IP',
        revenueAllowed: 3600,
        claimStatus: 'PAID',
        statusHistory: 'IP',
        mismatchFlag: false,
        flaggedCases: {
          highRisk: false,
          complexCase: false,
          multipleAppeals: false,
          revenueAtRisk: false,
          complianceIssue: false,
          physicianEscalation: false,
          payerPattern: false,
          timeoutRisk: false
        }
      },
      {
        fin: '1232134124',
        patientName: 'GT',
        hospitalStatus: 'OBS',
        adtFeedClass: 'OBS',
        insuranceType: 'BCBS',
        initialDenial: 'CONCURRENT',
        flaggedForP2P: true,
        p2pOutcome: 'APPROVED',
        paFinalClass: 'IP',
        claimFinalClass: 'IP',
        revenueAllowed: 0,
        claimStatus: 'APPROVED_PENDING_PAY',
        statusHistory: 'OBS',
        mismatchFlag: false,
        flaggedCases: {
          highRisk: false,
          complexCase: true,
          multipleAppeals: false,
          revenueAtRisk: false,
          complianceIssue: false,
          physicianEscalation: false,
          payerPattern: false,
          timeoutRisk: true
        }
      }
    ];

    const mockMetrics: RCMMetrics = {
      initialDenialRate: 3.8, // 42/1100 * 100
      observationRate: 10.7, // 118/1100 * 100
      p2pOverturnRate: 68.0, // 17/25 * 100
      appealWinRate: 54.5, // 12/22 * 100
      overallOverturnRate: 73.3, // 33/45 * 100
      totalRevenue: 7600,
      totalCases: 5,
      monthlyData: {
        totalIPClaims: 1100,
        initialDenials: 42,
        totalFinalizedClaims: 1100,
        finalObsClaims: 118,
        successfulP2Ps: 17,
        totalP2Ps: 25,
        level2Wins: 12,
        totalLevel2Appeals: 22,
        totalAppealsWon: 33,
        totalAppeals: 45
      }
    };

    // Simulate data loading
    setTimeout(() => {
      setRCMData(mockRCMData);
      setMetrics(mockMetrics);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID': return 'text-green-600 bg-green-100';
      case 'APPROVED_PENDING_PAY': return 'text-blue-600 bg-blue-100';
      case 'PENDING': return 'text-yellow-600 bg-yellow-100';
      case 'DENIED': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getOutcomeColor = (outcome?: string) => {
    switch (outcome) {
      case 'APPROVED': return 'text-green-600 bg-green-100';
      case 'DENIED': return 'text-red-600 bg-red-100';
      case 'PENDING': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const MetricCard = ({ title, value, target, icon, color }: {
    title: string;
    value: string;
    target?: string;
    icon: React.ReactNode;
    color: 'green' | 'red' | 'blue' | 'yellow';
  }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-2xl font-bold ${color === 'green' ? 'text-green-600' : 
                                          color === 'red' ? 'text-red-600' : 
                                          color === 'blue' ? 'text-blue-600' : 
                                          'text-yellow-600'}`}>
            {value}
          </p>
          {target && (
            <p className="text-xs text-gray-500">Target: {target}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color === 'green' ? 'bg-green-100' : 
                                           color === 'red' ? 'bg-red-100' : 
                                           color === 'blue' ? 'bg-blue-100' : 
                                           'bg-yellow-100'}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  const filteredData = rcmData.filter(item => {
    if (filter === 'ALL') return true;
    if (filter === 'MISMATCHED') return item.mismatchFlag;
    if (filter === 'P2P') return item.flaggedForP2P;
    if (filter === 'APPEALS') return item.appealLetter;
    if (filter === 'FLAGGED') return Object.values(item.flaggedCases).some(flag => flag);
    if (filter === 'HIGH_RISK') return item.flaggedCases.highRisk;
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">RCM Dashboard</h2>
          <p className="text-sm text-gray-600">
            Centralized Revenue Cycle Management for Care New England
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 flex items-center">
            <Download className="w-4 h-4 mr-1" />
            Export
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 flex items-center">
            <RefreshCw className="w-4 h-4 mr-1" />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard
            title="Initial Denial Rate"
            value={`${metrics.initialDenialRate}%`}
            target="<5%"
            icon={<TrendingDown className="w-6 h-6" />}
            color="green"
          />
          <MetricCard
            title="Observation Rate"
            value={`${metrics.observationRate}%`}
            target="<23%"
            icon={<Clock className="w-6 h-6" />}
            color="green"
          />
          <MetricCard
            title="P2P Overturn Rate"
            value={`${metrics.p2pOverturnRate}%`}
            target="60-70%"
            icon={<TrendingUp className="w-6 h-6" />}
            color="green"
          />
          <MetricCard
            title="Appeal Win Rate"
            value={`${metrics.appealWinRate}%`}
            target="≥50%"
            icon={<CheckCircle className="w-6 h-6" />}
            color="green"
          />
          <MetricCard
            title="Overall Overturn Rate"
            value={`${metrics.overallOverturnRate}%`}
            target=">70%"
            icon={<TrendingUp className="w-6 h-6" />}
            color="green"
          />
        </div>
      )}

      {/* Red Flag Alerts */}
      {filteredData.filter(item => item.flaggedCases.highRisk || item.mismatchFlag).length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <h3 className="text-lg font-semibold text-red-900">High Priority Alerts</h3>
          </div>
          <div className="space-y-2">
            {filteredData
              .filter(item => item.flaggedCases.highRisk || item.mismatchFlag)
              .map((item) => (
                <div key={item.fin} className="bg-white rounded-md p-3 border border-red-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-red-900">
                        {item.fin} - {item.patientName}
                      </div>
                      <div className="ml-4 flex gap-2">
                        {item.mismatchFlag && (
                          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                            Status Mismatch
                          </span>
                        )}
                        {item.flaggedCases.highRisk && (
                          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                            High Risk
                          </span>
                        )}
                        {item.flaggedCases.revenueAtRisk && (
                          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                            Revenue at Risk
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-sm text-red-700">
                      {item.insuranceType} • {item.claimStatus}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <Filter className="w-5 h-5 text-gray-500" />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm"
        >
          <option value="ALL">All Cases</option>
          <option value="MISMATCHED">Mismatched Cases</option>
          <option value="P2P">P2P Cases</option>
          <option value="APPEALS">Appeal Cases</option>
          <option value="FLAGGED">Flagged Cases</option>
          <option value="HIGH_RISK">High Risk Cases</option>
        </select>
        <span className="text-sm text-gray-500">
          Showing {filteredData.length} of {rcmData.length} cases
        </span>
      </div>

      {/* RCM Data Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  FIN / Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status History
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Insurance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Denial Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  P2P
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Appeals
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Final Class
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.fin} className={item.mismatchFlag ? 'bg-red-50' : ''}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {item.fin}
                          {item.mismatchFlag && (
                            <AlertTriangle className="w-4 h-4 text-red-500 inline ml-1" />
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{item.patientName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.statusHistory}
                    {item.mismatchFlag && (
                      <div className="text-xs text-red-600 mt-1">
                        ADT: {item.adtFeedClass} ≠ PA: {item.paFinalClass}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.insuranceType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.initialDenial ? (
                      <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                        {item.initialDenial}
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.flaggedForP2P ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-blue-600">Yes</span>
                        {item.p2pOutcome && (
                          <span className={`px-2 py-1 text-xs rounded-full ${getOutcomeColor(item.p2pOutcome)}`}>
                            {item.p2pOutcome}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.appealLetter ? (
                      <div className="flex items-center space-x-2">
                        <a 
                          href={`/appeals/${item.appealLetter}`}
                          className="text-blue-600 hover:text-blue-800 flex items-center"
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        {item.level2Outcome && (
                          <span className={`px-2 py-1 text-xs rounded-full ${getOutcomeColor(item.level2Outcome)}`}>
                            {item.level2Outcome}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <div>PA: {item.paFinalClass}</div>
                      <div className="text-gray-500">Claim: {item.claimFinalClass}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.revenueAllowed ? (
                      <span className="font-medium text-green-600">
                        ${item.revenueAllowed.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-gray-400">$0</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(item.claimStatus)}`}>
                      {item.claimStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">
            ${metrics?.totalRevenue.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500">From {metrics?.totalCases} cases</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Mismatch Alerts</h3>
          <p className="text-3xl font-bold text-red-600">
            {filteredData.filter(item => item.mismatchFlag).length}
          </p>
          <p className="text-sm text-gray-500">Cases requiring attention</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Flagged Cases</h3>
          <p className="text-3xl font-bold text-orange-600">
            {filteredData.filter(item => Object.values(item.flaggedCases).some(flag => flag)).length}
          </p>
          <p className="text-sm text-gray-500">Cases with risk flags</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Active P2P Cases</h3>
          <p className="text-3xl font-bold text-blue-600">
            {filteredData.filter(item => item.flaggedForP2P && item.p2pOutcome === 'PENDING').length}
          </p>
          <p className="text-sm text-gray-500">Pending outcomes</p>
        </div>
      </div>
    </div>
  );
}
