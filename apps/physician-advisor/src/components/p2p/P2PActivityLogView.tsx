'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { P2PActivityLog, P2PActivityOutcome } from '@/types';
import { FirebaseService } from '@/services/firebaseService';
import { format } from 'date-fns';
import { Clock, FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface P2PActivityLogViewProps {
  className?: string;
}

export const P2PActivityLogView: React.FC<P2PActivityLogViewProps> = ({ className = '' }) => {
  const [p2pLogs, setP2pLogs] = useState<P2PActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState<'24h' | '48h' | 'all'>('48h');

  const loadP2PLogs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const logs = await FirebaseService.getP2PActivityLogs();
      setP2pLogs(logs);
    } catch (err) {
      setError('Failed to load P2P activity logs');
      console.error('Error loading P2P logs:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadP2PLogs();
  }, [loadP2PLogs]);

  const getOutcomeIcon = (outcome: P2PActivityOutcome) => {
    switch (outcome) {
      case 'IP_APPROVED':
      case 'OVERTURNED':
      case 'PARTIAL_OVERTURN':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'OBS_UPHELD':
      case 'DENIED_NEXT_LEVEL':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'PHYSICIAN_UNAVAILABLE':
      case 'NO_CALLBACK':
      case 'RN_ACCEPTS_ALTERNATE':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  const getOutcomeLabel = (outcome: P2PActivityOutcome) => {
    switch (outcome) {
      case 'IP_APPROVED':
        return 'IP Approved';
      case 'OBS_UPHELD':
        return 'OBS Upheld';
      case 'OVERTURNED':
        return 'Overturned';
      case 'DENIED_NEXT_LEVEL':
        return 'Denied → Next-Level';
      case 'PARTIAL_OVERTURN':
        return 'Partial Overturn';
      case 'PHYSICIAN_UNAVAILABLE':
        return 'Physician Unavailable';
      case 'NO_CALLBACK':
        return 'No Callback';
      case 'RN_ACCEPTS_ALTERNATE':
        return 'RN Accepts Alternate';
      default:
        return outcome;
    }
  };

  const getNextStepBadge = (nextStep: string) => {
    const badgeClass = nextStep.toLowerCase().includes('appeal') 
      ? 'bg-red-100 text-red-800'
      : nextStep.toLowerCase().includes('bill') 
      ? 'bg-green-100 text-green-800'
      : nextStep.toLowerCase().includes('remove')
      ? 'bg-blue-100 text-blue-800'
      : 'bg-gray-100 text-gray-800';
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badgeClass}`}>
        {nextStep}
      </span>
    );
  };

  // Filter logs based on time filter
  const getFilteredLogs = () => {
    if (timeFilter === 'all') {
      return p2pLogs;
    }
    
    const now = new Date();
    const hoursToFilter = timeFilter === '24h' ? 24 : 48;
    const cutoffTime = new Date(now.getTime() - hoursToFilter * 60 * 60 * 1000);
    
    return p2pLogs.filter(log => {
      const logDate = new Date(log.p2pRequestedDate);
      return logDate >= cutoffTime;
    });
  };

  const filteredLogs = getFilteredLogs();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="flex">
          <AlertCircle className="h-5 w-5 text-red-400" />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Clock className="h-5 w-5 text-gray-400 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">P2P Activity Log</h2>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value as '24h' | '48h' | 'all')}
              className="text-sm border border-gray-300 rounded-md px-3 py-1"
            >
              <option value="24h">Last 24 hours</option>
              <option value="48h">Last 48 hours</option>
              <option value="all">All records</option>
            </select>
            <button
              onClick={loadP2PLogs}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Case ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Patient
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Denial Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                P2P Requested
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Payer Rep
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Outcome
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Outcome TS
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Next Step
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {log.caseId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{log.patientName}</div>
                  <div className="text-sm text-gray-500">FIN: {log.patientFin}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{log.denialCategory}</div>
                  <div className="text-sm text-gray-500">({log.denialType})</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div>{format(log.p2pRequestedDate, 'yyyy-MM-dd')}</div>
                  <div className="text-gray-500">{log.p2pRequestedTime}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{log.payerName}</div>
                  <div className="text-sm text-gray-500">{log.payerRepresentative}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {getOutcomeIcon(log.outcome)}
                    <span className="ml-2 text-sm text-gray-900">
                      {getOutcomeLabel(log.outcome)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div>{format(log.outcomeTimestamp, 'yyyy-MM-dd')}</div>
                  <div className="text-gray-500">{format(log.outcomeTimestamp, 'HH:mm')}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getNextStepBadge(log.nextStep)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {p2pLogs.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No P2P activity logs</h3>
          <p className="mt-1 text-sm text-gray-500">
            No P2P activities found for the selected time period.
          </p>
        </div>
      )}
    </div>
  );
};
