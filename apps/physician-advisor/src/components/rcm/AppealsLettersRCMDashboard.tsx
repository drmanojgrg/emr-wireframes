'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  DollarSign, 
  TrendingUp,
  AlertTriangle,
  Filter,
  Search,
  Eye,
  Download
} from 'lucide-react';
import { comprehensiveHospitalData } from '@/utils/comprehensiveHospitalData';

interface AppealLetter {
  id: string;
  patientFin: string;
  patientName: string;
  diagnosis: string;
  payer: string;
  letterContent: string;
  status: 'WON' | 'LOST' | 'PENDING';
  submittedDate: Date;
  responseDate?: Date;
  createdBy: string;
  appealAmount?: number;
  denialReason?: string;
}

interface AppealMetrics {
  totalAppeals: number;
  appealsWon: number;
  appealsLost: number;
  appealsPending: number;
  winRate: number;
  totalAppealAmount: number;
  recoveredAmount: number;
  appealsByPayer: Record<string, { total: number; won: number; amount: number }>;
}

interface AppealsLettersRCMDashboardProps {
  physicianId: string;
}

export function AppealsLettersRCMDashboard({ physicianId }: AppealsLettersRCMDashboardProps) {
  const [appealLetters, setAppealLetters] = useState<AppealLetter[]>([]);
  const [metrics, setMetrics] = useState<AppealMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'WON' | 'LOST' | 'PENDING'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<AppealLetter | null>(null);

  useEffect(() => {
    loadAppealLettersData();
  }, [physicianId]);

  const loadAppealLettersData = async () => {
    try {
      setLoading(true);
      
      // Get appeal letters from comprehensive data
      const appealLettersData = comprehensiveHospitalData.appealLetters;
      
      // Convert to AppealLetter format with additional fields
      const letters: AppealLetter[] = appealLettersData.map(letter => ({
        ...letter,
        status: letter.status as 'WON' | 'LOST',
        appealAmount: Math.floor(Math.random() * 15000) + 5000, // Random appeal amounts
        denialReason: ['Level of care', 'Medical necessity', 'Documentation', 'Service not covered'][Math.floor(Math.random() * 4)]
      }));
      
      setAppealLetters(letters);
      
      // Calculate metrics
      const totalAppeals = letters.length;
      const appealsWon = letters.filter(l => l.status === 'WON').length;
      const appealsLost = letters.filter(l => l.status === 'LOST').length;
      const appealsPending = letters.filter(l => l.status === 'PENDING').length;
      const winRate = totalAppeals > 0 ? (appealsWon / totalAppeals) * 100 : 0;
      
      const totalAppealAmount = letters.reduce((sum, letter) => sum + (letter.appealAmount || 0), 0);
      const recoveredAmount = letters
        .filter(l => l.status === 'WON')
        .reduce((sum, letter) => sum + (letter.appealAmount || 0), 0);
      
      const appealsByPayer = letters.reduce((acc, letter) => {
        if (!acc[letter.payer]) {
          acc[letter.payer] = { total: 0, won: 0, amount: 0 };
        }
        acc[letter.payer].total++;
        acc[letter.payer].amount += letter.appealAmount || 0;
        if (letter.status === 'WON') {
          acc[letter.payer].won++;
        }
        return acc;
      }, {} as Record<string, { total: number; won: number; amount: number }>);
      
      setMetrics({
        totalAppeals,
        appealsWon,
        appealsLost,
        appealsPending,
        winRate,
        totalAppealAmount,
        recoveredAmount,
        appealsByPayer
      });
      
    } catch (error) {
      console.error('Error loading appeal letters data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'WON':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'LOST':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'PENDING':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'WON':
        return 'bg-green-100 text-green-800';
      case 'LOST':
        return 'bg-red-100 text-red-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredLetters = appealLetters.filter(letter => {
    const matchesFilter = filter === 'ALL' || letter.status === filter;
    const matchesSearch = 
      letter.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      letter.patientFin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      letter.payer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      letter.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const downloadAppealLetter = (letter: AppealLetter) => {
    const blob = new Blob([letter.letterContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Appeal_Letter_${letter.patientFin}_${letter.submittedDate.toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
          <h2 className="text-2xl font-bold text-gray-900">Appeals Letters RCM Dashboard</h2>
          <p className="text-gray-600">Post-adjudication appeals management and tracking</p>
        </div>
        <div className="text-sm text-gray-500">
          {filteredLetters.length} appeal letters
        </div>
      </div>

      {/* Metrics Cards */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <FileText className="h-6 w-6 text-blue-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-500">Total Appeals</p>
                <p className="text-xl font-semibold text-gray-900">{metrics.totalAppeals}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-500">Appeals Won</p>
                <p className="text-xl font-semibold text-gray-900">{metrics.appealsWon}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <TrendingUp className="h-6 w-6 text-purple-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-500">Win Rate</p>
                <p className="text-xl font-semibold text-gray-900">{metrics.winRate.toFixed(1)}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <DollarSign className="h-6 w-6 text-green-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-500">Recovered Amount</p>
                <p className="text-xl font-semibold text-gray-900">${metrics.recoveredAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Clock className="h-6 w-6 text-yellow-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-500">Pending</p>
                <p className="text-xl font-semibold text-gray-900">{metrics.appealsPending}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All Status</option>
            <option value="WON">Won</option>
            <option value="LOST">Lost</option>
            <option value="PENDING">Pending</option>
          </select>
        </div>
        <div className="flex items-center space-x-2 flex-1">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by patient, FIN, payer, or diagnosis..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Appeal Letters Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Appeal Letters</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Diagnosis
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Appeal Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLetters.map((letter) => (
                <tr key={letter.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{letter.patientName}</div>
                      <div className="text-sm text-gray-500">{letter.patientFin}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {letter.diagnosis}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {letter.payer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(letter.status)}
                      <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(letter.status)}`}>
                        {letter.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${letter.appealAmount?.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {letter.submittedDate.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {letter.createdBy}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedLetter(letter)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Letter"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => downloadAppealLetter(letter)}
                        className="text-green-600 hover:text-green-900"
                        title="Download Letter"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Letter Detail Modal */}
      {selectedLetter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Appeal Letter Details</h3>
              <button
                onClick={() => setSelectedLetter(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
                <p className="text-gray-900">{selectedLetter.patientName} ({selectedLetter.patientFin})</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis</label>
                <p className="text-gray-900">{selectedLetter.diagnosis}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payer</label>
                <p className="text-gray-900">{selectedLetter.payer}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <div className="flex items-center">
                  {getStatusIcon(selectedLetter.status)}
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedLetter.status)}`}>
                    {selectedLetter.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Appeal Letter Content</label>
              <div className="bg-gray-50 p-4 rounded-lg border max-h-96 overflow-y-auto">
                <pre className="text-sm text-gray-900 whitespace-pre-wrap font-mono">
                  {selectedLetter.letterContent}
                </pre>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => downloadAppealLetter(selectedLetter)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Download className="w-4 h-4 inline mr-2" />
                Download Letter
              </button>
              <button
                onClick={() => setSelectedLetter(null)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {filteredLetters.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No appeal letters found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
