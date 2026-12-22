'use client';

import React, { useState, useEffect } from 'react';
import { 
  User, 
  AlertTriangle, 
  FileText, 
  Phone,
  Edit,
  Save,
  X,
  Activity,
  TrendingUp,
  Eye,
  Stethoscope,
  CreditCard,
  ClipboardList,
  History
} from 'lucide-react';

interface PatientInfo {
  fin: string;
  mrn: string;
  name: string;
  dateOfBirth: Date;
  billingStatus: 'IP' | 'OBS';
  lengthOfStay: number;
  room: string;
  attendingPhysician: string;
  admissionDate: Date;
  dischargeDate?: Date;
  diagnoses: string[];
  insurance: string;
  readmission30Day: boolean;
  priorDRGs?: string[];
}
import type { Patient } from '@/types/Patient';
// Use Patient from centralized types

interface ClinicalCriteria {
  system: 'INTERQUAL' | 'MCG';
  diagnosis: string;
  status: 'MET' | 'BORDERLINE' | 'NOT_MET';
  lastReview: Date;
  reviewer: string;
  details: string;
}

interface PayerInfo {
  plan: string;
  contractFlags: string[];
  authRequired: boolean;
  copayAmount?: number;
  deductible?: number;
}

interface ProblemListItem {
  condition: string;
  active: boolean;
  onset?: Date;
  severity?: 'mild' | 'moderate' | 'severe';
}

interface SmartAlert {
  type: 'REASSESS' | 'CODE44_SUGGEST' | 'DENIAL_RISK' | 'PROVIDER_LIABILITY';
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  actionRequired: boolean;
  dueDate?: Date;
}

interface ActionButton {
  id: string;
  label: string;
  variant: 'primary' | 'secondary' | 'danger' | 'warning';
  state: 'enabled' | 'disabled' | 'hidden';
  action: string;
  icon?: React.ReactNode;
}

interface TaskNote {
  id: string;
  type: 'UR' | 'PA';
  author: string;
  content: string;
  timestamp: Date;
  editable: boolean;
}

interface P2PLogEntry {
  id: string;
  date: Date;
  outcome: string;
  payer: string;
  notes: string;
  nextSteps: string;
}

export const PatientWorkspace: React.FC<{ 
  patientFin: string; 
  onClose: () => void;
}> = ({ patientFin, onClose }) => {
  const [patient, setPatient] = useState<PatientInfo | null>(null);
  const [clinicalCriteria, setClinicalCriteria] = useState<ClinicalCriteria | null>(null);
  const [payerInfo, setPayerInfo] = useState<PayerInfo | null>(null);
  const [problemList, setProblemList] = useState<ProblemListItem[]>([]);
  const [smartAlerts, setSmartAlerts] = useState<SmartAlert[]>([]);
  const [actionButtons, setActionButtons] = useState<ActionButton[]>([]);
  const [taskNotes, setTaskNotes] = useState<TaskNote[]>([]);
  const [p2pLogs, setP2pLogs] = useState<P2PLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'p2p' | 'history'>('overview');
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [newNoteContent, setNewNoteContent] = useState('');

  // Mock data loading
  useEffect(() => {
    const loadPatientData = async () => {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setPatient({
        fin: 'KH123456',
        mrn: '99123456',
        name: 'Rodriguez, Eleanor',
        dateOfBirth: new Date('1940-03-15'),
        billingStatus: 'OBS',
        lengthOfStay: 2.5,
        room: '2A15',
        attendingPhysician: 'Dr. Johnson',
        admissionDate: new Date('2025-07-09'),
        diagnoses: ['Pneumonia', 'COPD exacerbation', 'CHF'],
        insurance: 'Medicare',
        readmission30Day: false
      });

      setClinicalCriteria({
        system: 'INTERQUAL',
        diagnosis: 'Pneumonia with COPD comorbidity',
        status: 'BORDERLINE',
        lastReview: new Date('2025-07-10'),
        reviewer: 'UR Nurse Johnson',
        details: 'Patient meets some criteria for IP level of care but documentation incomplete for severity markers'
      });

      setPayerInfo({
        plan: 'Medicare Traditional',
        contractFlags: ['SNF_ELIGIBLE', 'PART_B_ONLY'],
        authRequired: false,
        deductible: 1484
      });

      setProblemList([
        { condition: 'CHF', active: true, onset: new Date('2020-01-01'), severity: 'moderate' },
        { condition: 'COPD', active: true, onset: new Date('2018-06-01'), severity: 'severe' },
        { condition: 'Pneumonia', active: true, onset: new Date('2025-07-09'), severity: 'moderate' },
        { condition: 'Hypertension', active: true, severity: 'mild' }
      ]);

      setSmartAlerts([
        {
          type: 'REASSESS',
          message: 'OBS status >48h - Consider reassessment for IP criteria',
          priority: 'high',
          actionRequired: true,
          dueDate: new Date('2025-07-11')
        },
        {
          type: 'CODE44_SUGGEST',
          message: 'Patient may benefit from Code 44 conversion if discharged',
          priority: 'medium',
          actionRequired: false
        }
      ]);

      setActionButtons([
        { id: 'keep_obs', label: 'Keep OBS', variant: 'secondary', state: 'enabled', action: 'KEEP_OBS', icon: <Eye className="w-4 h-4" /> },
        { id: 'upgrade_ip', label: 'Upgrade to IP', variant: 'primary', state: 'enabled', action: 'UPGRADE_IP', icon: <TrendingUp className="w-4 h-4" /> },
        { id: 'rapid_recovery', label: 'Rapid Recovery', variant: 'warning', state: 'enabled', action: 'RAPID_RECOVERY', icon: <Activity className="w-4 h-4" /> },
        { id: 'code44', label: 'Code 44 Form', variant: 'secondary', state: 'enabled', action: 'CODE44', icon: <FileText className="w-4 h-4" /> },
        { id: 'provider_liability', label: 'Provider Liability', variant: 'danger', state: 'enabled', action: 'PROVIDER_LIABILITY', icon: <AlertTriangle className="w-4 h-4" /> }
      ]);

      setTaskNotes([
        {
          id: 'ur-1',
          type: 'UR',
          author: 'UR Nurse Johnson',
          content: 'Patient admitted with pneumonia and COPD exacerbation. Currently stable on room air. Consider discharge planning.',
          timestamp: new Date('2025-07-10 08:30'),
          editable: false
        },
        {
          id: 'pa-1',
          type: 'PA',
          author: 'Dr. Manoj Gurung',
          content: 'Reviewed case. Patient meets borderline criteria for IP. Recommend continued OBS with reassessment in 24h.',
          timestamp: new Date('2025-07-10 14:15'),
          editable: true
        }
      ]);

      setP2pLogs([
        {
          id: 'p2p-1',
          date: new Date('2025-07-08'),
          outcome: 'IP_APPROVED',
          payer: 'Medicare',
          notes: 'Discussed case with Dr. Smith - Medicare medical director. Approved IP status.',
          nextSteps: 'Continue current treatment plan'
        }
      ]);

      setLoading(false);
    };

    loadPatientData();
  }, [patientFin]);

  const handleActionClick = (action: string) => {
    console.log('Action clicked:', action);
    // Implement FSM transition logic here
  };

  const handleSaveNote = (noteId: string) => {
    setTaskNotes(notes => 
      notes.map(note => 
        note.id === noteId 
          ? { ...note, content: newNoteContent, timestamp: new Date() }
          : note
      )
    );
    setEditingNote(null);
    setNewNoteContent('');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1;
    }
    return age;
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading patient workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl h-5/6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{patient?.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>FIN: {patient?.fin}</span>
                <span>•</span>
                <span>MRN: {patient?.mrn}</span>
                <span>•</span>
                <span>Age: {patient && calculateAge(patient.dateOfBirth)}</span>
                <span>•</span>
                <span>Room: {patient?.room}</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Patient Summary Bar */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
            <div>
              <div className="text-gray-500">Billing Status</div>
              <div className={`font-semibold ${
                patient?.billingStatus === 'IP' ? 'text-blue-600' : 'text-yellow-600'
              }`}>
                {patient?.billingStatus}
              </div>
            </div>
            <div>
              <div className="text-gray-500">Length of Stay</div>
              <div className="font-semibold">{patient?.lengthOfStay} days</div>
            </div>
            <div>
              <div className="text-gray-500">IQ/MCG Status</div>
              <div className={`font-semibold ${
                clinicalCriteria?.status === 'MET' ? 'text-green-600' : 
                clinicalCriteria?.status === 'BORDERLINE' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {clinicalCriteria?.status}
              </div>
            </div>
            <div>
              <div className="text-gray-500">Insurance</div>
              <div className="font-semibold">{patient?.insurance}</div>
            </div>
            <div>
              <div className="text-gray-500">30-Day Readmit</div>
              <div className={`font-semibold ${patient?.readmission30Day ? 'text-red-600' : 'text-green-600'}`}>
                {patient?.readmission30Day ? 'Yes' : 'No'}
              </div>
            </div>
            <div>
              <div className="text-gray-500">Attending</div>
              <div className="font-semibold">{patient?.attendingPhysician}</div>
            </div>
          </div>
        </div>

        {/* Smart Alerts */}
        {smartAlerts.length > 0 && (
          <div className="px-6 py-3 bg-yellow-50 border-b border-yellow-200">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">Smart Alerts:</span>
              <div className="flex flex-wrap gap-2">
                {smartAlerts.map((alert, index) => (
                  <span 
                    key={index}
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      alert.priority === 'critical' ? 'bg-red-100 text-red-800' :
                      alert.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {alert.message}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar - Patient Details */}
          <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Clinical Criteria */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                  <Stethoscope className="w-5 h-5 mr-2 text-blue-600" />
                  Clinical Criteria
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{clinicalCriteria?.system}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      clinicalCriteria?.status === 'MET' ? 'bg-green-100 text-green-800' :
                      clinicalCriteria?.status === 'BORDERLINE' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {clinicalCriteria?.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{clinicalCriteria?.diagnosis}</p>
                  <p className="text-xs text-gray-500">{clinicalCriteria?.details}</p>
                  <div className="mt-2 text-xs text-gray-400">
                    Last review: {clinicalCriteria && formatDate(clinicalCriteria.lastReview)} by {clinicalCriteria?.reviewer}
                  </div>
                </div>
              </div>

              {/* Payer Information */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2 text-green-600" />
                  Payer Information
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Plan:</span>
                      <span className="text-sm font-medium">{payerInfo?.plan}</span>
                    </div>
                    {payerInfo?.deductible && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Deductible:</span>
                        <span className="text-sm font-medium">${payerInfo.deductible}</span>
                      </div>
                    )}
                    <div className="mt-3">
                      <span className="text-sm text-gray-600">Contract Flags:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {payerInfo?.contractFlags.map((flag, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            {flag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Problem List */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                  <ClipboardList className="w-5 h-5 mr-2 text-red-600" />
                  Active Problem List
                </h3>
                <div className="space-y-2">
                  {problemList.filter(p => p.active).map((problem, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <span className="text-sm font-medium text-gray-900">{problem.condition}</span>
                        {problem.onset && (
                          <span className="text-xs text-gray-500 ml-2">
                            Since {problem.onset.getFullYear()}
                          </span>
                        )}
                      </div>
                      {problem.severity && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          problem.severity === 'severe' ? 'bg-red-100 text-red-800' :
                          problem.severity === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {problem.severity}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col">
            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: 'overview', label: 'Overview', icon: <Activity className="w-4 h-4" /> },
                  { id: 'notes', label: 'Notes', icon: <FileText className="w-4 h-4" /> },
                  { id: 'p2p', label: 'P2P Log', icon: <Phone className="w-4 h-4" /> },
                  { id: 'history', label: 'History', icon: <History className="w-4 h-4" /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'overview' | 'notes' | 'p2p' | 'history')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Action Rail */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Available Actions</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {actionButtons.map(button => (
                        <button
                          key={button.id}
                          onClick={() => handleActionClick(button.action)}
                          disabled={button.state === 'disabled'}
                          className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border font-medium text-sm transition-colors ${
                            button.variant === 'primary' ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' :
                            button.variant === 'secondary' ? 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200' :
                            button.variant === 'danger' ? 'bg-red-600 text-white border-red-600 hover:bg-red-700' :
                            button.variant === 'warning' ? 'bg-yellow-600 text-white border-yellow-600 hover:bg-yellow-700' :
                            'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          } ${button.state === 'disabled' ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          {button.icon}
                          <span>{button.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline Summary */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Care Timeline</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Admitted to Observation</p>
                          <p className="text-xs text-gray-600">{patient && formatDate(patient.admissionDate)}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 p-3 bg-yellow-50 rounded-lg">
                        <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Clinical Criteria Review</p>
                          <p className="text-xs text-gray-600">{clinicalCriteria && formatDate(clinicalCriteria.lastReview)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-4">
                  {taskNotes.map(note => (
                    <div key={note.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            note.type === 'UR' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {note.type}
                          </span>
                          <span className="text-sm font-medium text-gray-900">{note.author}</span>
                          <span className="text-xs text-gray-500">{formatDate(note.timestamp)}</span>
                        </div>
                        {note.editable && (
                          <button
                            onClick={() => {
                              setEditingNote(note.id);
                              setNewNoteContent(note.content);
                            }}
                            className="text-sm text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      {editingNote === note.id ? (
                        <div className="space-y-3">
                          <textarea
                            value={newNoteContent}
                            onChange={(e) => setNewNoteContent(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows={4}
                          />
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleSaveNote(note.id)}
                              className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                            >
                              <Save className="w-3 h-3" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => {
                                setEditingNote(null);
                                setNewNoteContent('');
                              }}
                              className="flex items-center space-x-1 px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                            >
                              <X className="w-3 h-3" />
                              <span>Cancel</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">{note.content}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'p2p' && (
                <div className="space-y-4">
                  {p2pLogs.length > 0 ? (
                    p2pLogs.map(log => (
                      <div key={log.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Phone className="w-5 h-5 text-blue-600" />
                            <span className="font-medium text-gray-900">P2P with {log.payer}</span>
                            <span className="text-sm text-gray-500">{formatDate(log.date)}</span>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            {log.outcome}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div>
                            <span className="text-sm font-medium text-gray-600">Notes:</span>
                            <p className="text-sm text-gray-800">{log.notes}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-600">Next Steps:</span>
                            <p className="text-sm text-gray-800">{log.nextSteps}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Phone className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No P2P logs available</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'history' && (
                <div className="space-y-4">
                  <div className="text-center py-8">
                    <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Patient history coming soon...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
