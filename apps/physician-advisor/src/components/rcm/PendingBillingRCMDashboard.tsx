'use client';

import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  DollarSign, 
  AlertCircle, 
  FileText, 
  Calendar,
  Filter,
  Search,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { FirebaseService } from '@/services/firebaseService';
import { Patient } from '@/types';

interface PendingBillingMetrics {
  totalPendingClaims: number;
  totalPendingAmount: number;
  averageDaysInPending: number;
  pendingByStatus: Record<string, number>;
  pendingByPayer: Record<string, number>;
  agingBuckets: {
    '0-30': number;
    '31-60': number;
    '61-90': number;
    '90+': number;
  };
}

interface PendingBillingRCMDashboardProps {
  physicianId: string;
}

export function PendingBillingRCMDashboard({ physicianId }: PendingBillingRCMDashboardProps) {
  const [pendingPatients, setPendingPatients] = useState<Patient[]>([]);
  const [metrics, setMetrics] = useState<PendingBillingMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'PENDING_SUBMISSION' | 'SUBMITTED' | 'UNDER_REVIEW'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'admissionDate' | 'claimAmount' | 'daysPending'>('daysPending');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    loadPendingBillingData();
  }, [physicianId]);

  const loadPendingBillingData = async () => {
    try {
      setLoading(true);
      
      // Get all patients
      const allPatients = await FirebaseService.getPatients();
      
      // Filter patients with pending billing (not adjudicated)
      const pendingBillingPatients = allPatients.filter(patient => 
        patient.billingStatus && 
        ['PENDING_SUBMISSION', 'SUBMITTED', 'UNDER_REVIEW'].includes(patient.billingStatus.claimStatus)
      );
      
      setPendingPatients(pendingBillingPatients);
      
      // Calculate metrics
      const totalPendingAmount = pendingBillingPatients.reduce((sum, patient) => 
        sum + (patient.billingStatus?.claimAmount || 0), 0
      );
      
      const pendingByStatus = pendingBillingPatients.reduce((acc, patient) => {
        const status = patient.billingStatus?.claimStatus || 'UNKNOWN';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const pendingByPayer = pendingBillingPatients.reduce((acc, patient) => {
        acc[patient.insurance] = (acc[patient.insurance] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      // Calculate aging buckets
      const now = new Date();
      const agingBuckets = pendingBillingPatients.reduce((acc, patient) => {
        const daysPending = Math.floor((now.getTime() - patient.dischargeDate!.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysPending <= 30) acc['0-30']++;
        else if (daysPending <= 60) acc['31-60']++;
        else if (daysPending <= 90) acc['61-90']++;
        else acc['90+']++;
        
        return acc;
      }, { '0-30': 0, '31-60': 0, '61-90': 0, '90+': 0 });
      
      const averageDaysInPending = pendingBillingPatients.reduce((sum, patient) => {
        const daysPending = Math.floor((now.getTime() - patient.dischargeDate!.getTime()) / (1000 * 60 * 60 * 24));
        return sum + daysPending;
      }, 0) / pendingBillingPatients.length;
      
      setMetrics({
        totalPendingClaims: pendingBillingPatients.length,
        totalPendingAmount,
        averageDaysInPending,
        pendingByStatus,
        pendingByPayer,
        agingBuckets
      });
      
    } catch (error) {
      console.error('Error loading pending billing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDaysPending = (patient: Patient) => {
    if (!patient.dischargeDate) return 0;
    const now = new Date();
    return Math.floor((now.getTime() - patient.dischargeDate.getTime()) / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING_SUBMISSION':
        return 'bg-red-100 text-red-800';
      case 'SUBMITTED':
        return 'bg-yellow-100 text-yellow-800';
      case 'UNDER_REVIEW':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAgingColor = (days: number) => {
    if (days <= 30) return 'text-green-600';
    if (days <= 60) return 'text-yellow-600';
    if (days <= 90) return 'text-orange-600';
    return 'text-red-600';
  };

  const filteredAndSortedPatients = pendingPatients
    .filter(patient => {
      const matchesFilter = filter === 'ALL' || patient.billingStatus?.claimStatus === filter;
      const matchesSearch = 
        patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.fin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.insurance.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'admissionDate':
          aValue = a.admissionDate.getTime();
          bValue = b.admissionDate.getTime();
          break;
        case 'claimAmount':
          aValue = a.billingStatus?.claimAmount || 0;
          bValue = b.billingStatus?.claimAmount || 0;
          break;
        case 'daysPending':
          aValue = getDaysPending(a);
          bValue = getDaysPending(b);
          break;
        default:
          return 0;
      }
      
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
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
          <h2 className="text-2xl font-bold text-gray-900">Pending Billing RCM Dashboard</h2>
          <p className="text-gray-600">Claims not yet adjudicated - Pre-adjudication status</p>
        </div>
        <div className="text-sm text-gray-500">
          {filteredAndSortedPatients.length} pending claims
        </div>
      </div>

      {/* Metrics Cards */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-8 w-8 text-red-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Pending Claims</p>
                <p className="text-2xl font-semibold text-gray-900">{metrics.totalPendingClaims}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Pending Amount</p>
                <p className="text-2xl font-semibold text-gray-900">
                  ${metrics.totalPendingAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Avg Days Pending</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {metrics.averageDaysInPending.toFixed(1)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <AlertCircle className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">90+ Days Aging</p>
                <p className="text-2xl font-semibold text-gray-900">{metrics.agingBuckets['90+']}</p>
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
            <option value="PENDING_SUBMISSION">Pending Submission</option>
            <option value="SUBMITTED">Submitted</option>
            <option value="UNDER_REVIEW">Under Review</option>
          </select>
        </div>
        <div className="flex items-center space-x-2 flex-1">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by patient name, FIN, or payer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Pending Claims Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Pending Claims</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => toggleSort('admissionDate')}
                >
                  <div className="flex items-center">
                    Admission Date
                    {sortBy === 'admissionDate' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />
                    )}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => toggleSort('claimAmount')}
                >
                  <div className="flex items-center">
                    Claim Amount
                    {sortBy === 'claimAmount' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => toggleSort('daysPending')}
                >
                  <div className="flex items-center">
                    Days Pending
                    {sortBy === 'daysPending' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />
                    )}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Diagnosis
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedPatients.map((patient) => {
                const daysPending = getDaysPending(patient);
                return (
                  <tr key={patient.fin} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {patient.firstName} {patient.lastName}
                        </div>
                        <div className="text-sm text-gray-500">{patient.fin}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {patient.admissionDate.toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {patient.insurance}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(patient.billingStatus?.claimStatus || '')}`}>
                        {patient.billingStatus?.claimStatus.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${patient.billingStatus?.claimAmount?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${getAgingColor(daysPending)}`}>
                        {daysPending} days
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {patient.diagnoses[0]?.description}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredAndSortedPatients.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No pending claims found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
