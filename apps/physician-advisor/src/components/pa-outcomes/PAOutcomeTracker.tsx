'use client';

import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  User, 
  MessageSquare, 
  ArrowUp, 
  Phone, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar,
  Filter,
  Search
} from 'lucide-react';

interface PAOutcome {
  id: string;
  patientFin: string;
  patientName: string;
  taskType: 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW';
  outcome: string;
  freeTextNote: string;
  physicianAdvisor: string;
  timestamp: Date;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ESCALATED';
  payer?: string;
  los?: number;
  admissionDate?: Date;
}

interface PAOutcomeTrackerProps {
  physicianId: string;
}

// Mock PA outcomes data
const mockPAOutcomes: PAOutcome[] = [
  {
    id: '1',
    patientFin: 'KH123456',
    patientName: 'Smith, John',
    taskType: 'OBS_REVIEW',
    outcome: 'Upgrade to IP - continued Hospital level of care required - day 3 stay',
    freeTextNote: 'Patient requires continued inpatient level of care. Complex medical management needed for CHF exacerbation with multiple comorbidities. Reviewed clinical documentation and nursing notes.',
    physicianAdvisor: 'Manoj Gurung, MD, PA',
    timestamp: new Date('2025-07-10T08:30:00'),
    priority: 'HIGH',
    status: 'COMPLETED',
    los: 3,
    admissionDate: new Date('2025-07-07')
  },
  {
    id: '2',
    patientFin: 'KH123457',
    patientName: 'Johnson, Mary',
    taskType: 'APPEALS_DENIALS',
    outcome: 'Denial review - Schedule P2P - discharged after 4 days with hospital-level of care required',
    freeTextNote: 'Great progress note on 5/6/25 by Dr Nadeem. Patient showed clear medical necessity for inpatient stay. Documented clinical deterioration and need for IV medications and monitoring.',
    physicianAdvisor: 'Ahmad Muammar, MD, PA',
    timestamp: new Date('2025-07-09T14:15:00'),
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    payer: 'UHC',
    los: 4,
    admissionDate: new Date('2025-07-05')
  },
  {
    id: '3',
    patientFin: 'KH123458',
    patientName: 'Wilson, Robert',
    taskType: 'P2P',
    outcome: 'P2P log - Denial upheld - Dr Patel UHC',
    freeTextNote: 'Conducted P2P call with Dr Patel from UHC. Despite presenting clinical evidence and documentation, denial was upheld. Discussed alternative treatment options and discharge planning.',
    physicianAdvisor: 'Pooja Verma, MD, PA',
    timestamp: new Date('2025-07-08T16:45:00'),
    priority: 'HIGH',
    status: 'ESCALATED',
    payer: 'UHC',
    los: 5,
    admissionDate: new Date('2025-07-03')
  },
  {
    id: '4',
    patientFin: 'KH123459',
    patientName: 'Davis, Sarah',
    taskType: 'APPEALS_DENIALS',
    outcome: 'Send to Next level appeal',
    freeTextNote: 'After unsuccessful P2P, preparing case for next level appeal. Gathering additional clinical documentation and expert opinion. Strong case for medical necessity based on clinical criteria.',
    physicianAdvisor: 'Pooja Verma, MD, PA',
    timestamp: new Date('2025-07-07T11:20:00'),
    priority: 'MEDIUM',
    status: 'IN_PROGRESS',
    payer: 'Anthem',
    los: 6,
    admissionDate: new Date('2025-07-01')
  },
  {
    id: '5',
    patientFin: 'KH123460',
    patientName: 'Brown, Michael',
    taskType: 'OBS_REVIEW',
    outcome: 'Continued observation status - clinical monitoring required',
    freeTextNote: 'Patient stable but requires continued observation for potential complications. Monitoring cardiac enzymes and vital signs. Will reassess in 24 hours for potential discharge.',
    physicianAdvisor: 'Manoj Gurung, MD, PA',
    timestamp: new Date('2025-07-06T09:10:00'),
    priority: 'MEDIUM',
    status: 'PENDING',
    los: 2,
    admissionDate: new Date('2025-07-04')
  }
];

export function PAOutcomeTracker({ }: PAOutcomeTrackerProps) {
  const [outcomes, setOutcomes] = useState<PAOutcome[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOutcome, setSelectedOutcome] = useState<PAOutcome | null>(null);

  useEffect(() => {
    // Simulate loading PA outcomes
    const timer = setTimeout(() => {
      setOutcomes(mockPAOutcomes.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()));
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredOutcomes = outcomes.filter(outcome => {
    const matchesFilter = filter === 'ALL' || outcome.taskType === filter;
    const matchesSearch = outcome.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         outcome.patientFin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         outcome.outcome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         outcome.physicianAdvisor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status: PAOutcome['status']) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'IN_PROGRESS':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'ESCALATED':
        return <ArrowUp className="w-5 h-5 text-red-500" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTaskTypeIcon = (taskType: PAOutcome['taskType']) => {
    switch (taskType) {
      case 'P2P':
        return <Phone className="w-4 h-4 text-blue-500" />;
      case 'APPEALS_DENIALS':
        return <FileText className="w-4 h-4 text-red-500" />;
      case 'OBS_REVIEW':
        return <User className="w-4 h-4 text-green-500" />;
      default:
        return <MessageSquare className="w-4 h-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: PAOutcome['priority']) => {
    switch (priority) {
      case 'HIGH':
        return 'border-l-red-500 bg-red-50';
      case 'MEDIUM':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'LOW':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    return timestamp.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
          <h2 className="text-2xl font-bold text-gray-900">PA Outcomes & Notes</h2>
          <p className="text-gray-600">P2P and Appeals/Denials Queue - Earliest First</p>
        </div>
        <div className="text-sm text-gray-500">
          {filteredOutcomes.length} total outcomes
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'ALL' | 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW')}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All Types</option>
            <option value="P2P">P2P</option>
            <option value="APPEALS_DENIALS">Appeals & Denials</option>
            <option value="OBS_REVIEW">Observation Review</option>
          </select>
        </div>
        <div className="flex items-center space-x-2 flex-1">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by patient, FIN, outcome, or PA..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Outcomes List */}
      <div className="space-y-4">
        {filteredOutcomes.map((outcome) => (
          <div
            key={outcome.id}
            className={`border-l-4 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${getPriorityColor(outcome.priority)}`}
            onClick={() => setSelectedOutcome(outcome)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getTaskTypeIcon(outcome.taskType)}
                  <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    {outcome.taskType.replace('_', ' ')}
                  </span>
                  {getStatusIcon(outcome.status)}
                  <span className="text-sm text-gray-500">
                    {outcome.status.replace('_', ' ')}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 mb-3">
                  <div>
                    <span className="font-medium text-gray-900">{outcome.patientName}</span>
                    <span className="text-gray-500 ml-2">({outcome.patientFin})</span>
                  </div>
                  {outcome.payer && (
                    <div className="text-sm text-gray-600">
                      Payer: {outcome.payer}
                    </div>
                  )}
                  {outcome.los && (
                    <div className="text-sm text-gray-600">
                      LOS: {outcome.los} days
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <h4 className="font-medium text-gray-900 mb-1">Outcome:</h4>
                  <p className="text-gray-700">{outcome.outcome}</p>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-1">PA Notes:</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{outcome.freeTextNote}</p>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{outcome.physicianAdvisor}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatTimestamp(outcome.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOutcomes.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No PA outcomes found matching your criteria.</p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedOutcome && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full m-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">PA Outcome Details</h3>
              <button
                onClick={() => setSelectedOutcome(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
                  <p className="text-gray-900">{selectedOutcome.patientName} ({selectedOutcome.patientFin})</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Task Type</label>
                  <p className="text-gray-900">{selectedOutcome.taskType.replace('_', ' ')}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <p className="text-gray-900">{selectedOutcome.status.replace('_', ' ')}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <p className="text-gray-900">{selectedOutcome.priority}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Outcome</label>
                <p className="text-gray-900">{selectedOutcome.outcome}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PA Notes</label>
                <p className="text-gray-900 bg-gray-50 p-3 rounded-md">{selectedOutcome.freeTextNote}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Physician Advisor</label>
                  <p className="text-gray-900">{selectedOutcome.physicianAdvisor}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Timestamp</label>
                  <p className="text-gray-900">{formatTimestamp(selectedOutcome.timestamp)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
