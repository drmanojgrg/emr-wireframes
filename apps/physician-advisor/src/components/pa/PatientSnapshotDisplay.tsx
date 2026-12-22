import React from 'react';
import { 
  User, 
  Calendar, 
  Clock, 
  Activity, 
  FileText, 
  AlertTriangle,
  TrendingUp,
  Hospital,
  CreditCard,
  Flag
} from 'lucide-react';
import { PatientSnapshot, PAOutcomeLogEntry } from '@/types/pacrm';

interface PatientSnapshotDisplayProps {
  snapshot: PatientSnapshot;
}

const PatientSnapshotDisplay: React.FC<PatientSnapshotDisplayProps> = ({ snapshot }) => {
  const { patient, paOutcomeLog, activeTask, urNote } = snapshot;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const getDRGDisplay = () => {
    if (patient.drg.prior && patient.drg.current !== patient.drg.prior) {
      return (
        <div className="space-y-1">
          <div className="text-xs text-gray-500">Prior: {patient.drg.prior}</div>
          <div className="text-xs font-medium">Current: {patient.drg.current}</div>
        </div>
      );
    }
    return <div className="text-xs">Current: {patient.drg.current}</div>;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-600 bg-red-100';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100';
      case 'LOW': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
      {/* Patient Header */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{patient.name}</h2>
            <div className="text-sm text-gray-600 mt-1 space-y-1">
              <div>DOB: {patient.dob}</div>
              <div>Admit Date: {formatDate(patient.admitDate)}</div>
              {patient.dischargeDate && (
                <div>Discharge Date: {formatDate(patient.dischargeDate)}</div>
              )}
            </div>
          </div>
          <div className="text-right text-sm text-gray-600">
            <div>FIN: <span className="font-mono">{patient.fin}</span></div>
            <div>MRN: <span className="font-mono">{patient.mrn}</span></div>
          </div>
        </div>
      </div>

      {/* Patient Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Hospital className="h-4 w-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-900">Billing Status</span>
          </div>
          <div className="text-lg font-bold text-blue-800">{patient.billingClass}</div>
          <div className="text-xs text-blue-600">LOS: {patient.los} days</div>
        </div>

        <div className={`border rounded-lg p-4 ${
          patient.iqMcgStatus === 'MET' ? 'bg-green-50 border-green-200' :
          patient.iqMcgStatus === 'NOT_MET' ? 'bg-red-50 border-red-200' :
          'bg-yellow-50 border-yellow-200'
        }`}>
          <div className="flex items-center mb-2">
            <Activity className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">IQ/MCG Status</span>
          </div>
          <div className={`text-lg font-bold ${
            patient.iqMcgStatus === 'MET' ? 'text-green-800' :
            patient.iqMcgStatus === 'NOT_MET' ? 'text-red-800' :
            'text-yellow-800'
          }`}>
            {patient.iqMcgStatus}
          </div>
          <div className="text-xs text-gray-600">{patient.iqMcgCriteria}</div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <CreditCard className="h-4 w-4 text-gray-600 mr-2" />
            <span className="text-sm font-medium text-gray-900">Insurance</span>
          </div>
          <div className="text-lg font-bold text-gray-800">{patient.insurance}</div>
          <div className="text-xs text-gray-600">
            {patient.payer.snfEligible && '• SNF eligible'}
          </div>
        </div>
      </div>

      {/* Additional Information Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-gray-900">30d Readmit</div>
          <div className={`text-sm px-2 py-1 rounded-full inline-block ${
            patient.isReadmission30d 
              ? 'bg-red-100 text-red-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            {patient.isReadmission30d ? 'Yes' : 'No'}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium text-gray-900">Admission Type</div>
          <div>{getDRGDisplay()}</div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium text-gray-900">Attending Physician</div>
          <div className="text-sm text-gray-700">{patient.attendingPhysician || 'N/A'}</div>
        </div>
      </div>

      {/* Problem List */}
      {patient.problemList && patient.problemList.length > 0 && (
        <div>
          <div className="text-sm font-medium text-gray-900 mb-2">Problem List</div>
          <div className="flex flex-wrap gap-2">
            {patient.problemList.map((problem, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
              >
                {problem}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* UR Note */}
      {urNote && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <FileText className="h-4 w-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-900">UR Note</span>
          </div>
          <div className="text-sm text-blue-800">{urNote}</div>
        </div>
      )}

      {/* PA Outcome Log */}
      <div>
        <div className="flex items-center mb-4">
          <TrendingUp className="h-4 w-4 text-gray-600 mr-2" />
          <span className="text-lg font-medium text-gray-900">PA Outcome Log</span>
        </div>
        
        {paOutcomeLog.length === 0 ? (
          <div className="text-center py-6 text-gray-500 bg-gray-50 rounded-lg">
            <FileText className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p>No PA outcomes recorded yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {paOutcomeLog
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map((entry, index) => (
                <div
                  key={entry.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(entry.priority)}`}>
                        {entry.type}
                      </span>
                      {entry.priority === 'HIGH' && (
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(entry.date).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-800 mb-2">
                    <span className="font-medium">{entry.summary}</span>
                  </div>
                  
                  {entry.outcome && (
                    <div className="text-xs text-green-700 bg-green-100 rounded px-2 py-1 inline-block mb-2">
                      Outcome: {entry.outcome}
                    </div>
                  )}
                  
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">{entry.physician}</span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Active Task */}
      {activeTask && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Flag className="h-4 w-4 text-orange-600 mr-2" />
            <span className="text-sm font-medium text-orange-900">Active Task</span>
          </div>
          <div className="text-sm text-orange-800">
            <div className="font-medium mb-1">
              {activeTask.taskType.replace(/_/g, ' ')} - {activeTask.status}
            </div>
            <div className="text-xs">
              Created: {new Date(activeTask.createdAt).toLocaleDateString()}
            </div>
            {activeTask.urNotes && (
              <div className="mt-2 text-xs text-orange-700">
                UR Notes: {activeTask.urNotes}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sample Data Notice */}
      <div className="text-xs text-gray-500 italic border-t pt-4">
        * Sample data based on Kent Hospital UR-PA requirements. This component displays comprehensive patient information for PA review and decision-making.
      </div>
    </div>
  );
};

// Example usage component with sample data
const PatientSnapshotExample: React.FC = () => {
  const sampleSnapshot: PatientSnapshot = {
    patient: {
      id: 'pt-001',
      fin: 'FA1232144214',
      mrn: '99122333',
      name: 'Jane Doe',
      dob: '1952-11-22',
      admitDate: '2025-05-03',
      dischargeDate: '2025-05-06',
      billingClass: 'IP',
      currentStatus: 'IP',
      insurance: 'UHC seniors',
      los: 5,
      iqMcgStatus: 'MET',
      iqMcgCriteria: 'Pneumonia',
      room: '201A',
      attendingPhysician: 'Dr. Smith',
      diagnoses: [
        { code: 'J44.1', description: 'Pneumonia', type: 'CURRENT' },
        { code: 'I50.9', description: 'CHF', type: 'PRIOR' }
      ],
      drg: {
        prior: 'DRG 291',
        current: 'DRG 177'
      },
      isReadmission30d: true,
      problemList: ['CHF', 'Pneumonia', 'Diabetes'],
      payer: {
        plan: 'UHC seniors',
        contractFlags: ['SNF eligible'],
        snfEligible: true
      }
    },
    paOutcomeLog: [
      {
        id: 'log-001',
        type: 'Status review',
        priority: 'MEDIUM',
        date: '2025-05-05T08:43:00Z',
        summary: 'Upgrade to IP: continued hospital-level care required (Day 2)',
        physician: 'Manoj Gurung, MD, PA',
        outcome: 'Upgraded to Inpatient'
      },
      {
        id: 'log-002',
        type: 'Denial review',
        priority: 'HIGH',
        date: '2025-05-07T09:01:00Z',
        summary: 'Schedule P2P: discharged after 5 days, strong MD note 5/6',
        physician: 'Ahmad Muammar, MD, PA'
      },
      {
        id: 'log-003',
        type: 'P2P log',
        priority: 'HIGH',
        date: '2025-05-08T12:00:00Z',
        summary: 'Denial upheld (Dr. Akindele – UHC)',
        physician: 'Pooja Verma, MD, PA',
        outcome: 'Denial Upheld'
      },
      {
        id: 'log-004',
        type: 'Appeal',
        priority: 'HIGH',
        date: '2025-05-08T12:15:00Z',
        summary: 'Sent to next level appeal',
        physician: 'Pooja Verma, MD, PA'
      }
    ],
    activeTask: {
      id: 'task-001',
      patient: {} as any, // Circular reference, would be filled in real implementation
      taskType: 'STATUS_DENIAL_RETRO',
      dateOfQuery: '2025-05-08',
      urNotes: 'Next level Appeal in progress – awaiting determination',
      status: 'APPEAL_PENDING',
      createdAt: '2025-05-08T12:15:00Z',
      updatedAt: '2025-05-08T12:15:00Z',
      priority: 'HIGH'
    },
    urNote: 'IQ met on Day 1. SNF planning is needed.'
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Patient Snapshot Example</h1>
      <PatientSnapshotDisplay snapshot={sampleSnapshot} />
    </div>
  );
};

export { PatientSnapshotDisplay, PatientSnapshotExample };
export default PatientSnapshotDisplay;
