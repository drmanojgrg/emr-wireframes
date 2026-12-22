import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  FileText, 
  MessageSquare,
  Flag,
  Filter,
  Eye,
  Edit,
  Save,
  X,
  Phone,
  Send,
  ExternalLink
} from 'lucide-react';
import { PATask, Patient, TaskType, PAOutcome, TaskFilter, SecondaryReviewTaskType, AppealsTaskType } from '@/types/pacrm';

interface PACRMProps {
  initialTasks?: PATask[];
  currentPhysician: string;
}

const PACRM: React.FC<PACRMProps> = ({ initialTasks = [], currentPhysician }) => {
  const [tasks, setTasks] = useState<PATask[]>(initialTasks);
  const [selectedTask, setSelectedTask] = useState<PATask | null>(null);
  const [activeTab, setActiveTab] = useState<'secondary-review' | 'appeals-denials' | 'p2p-queue'>('secondary-review');
  const [filter, setFilter] = useState<TaskFilter>({});
  const [showCompleted, setShowCompleted] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [paNotes, setPANotes] = useState('');

  // Filter tasks based on current tab and filters
  const filteredTasks = tasks.filter(task => {
    // Tab filtering
    const isSecondaryReview = ['LEVEL_OF_CARE_REVIEW', 'CONTINUED_STAY_REVIEW', 'PROVIDER_LIABILITY_REVIEW'].includes(task.taskType);
    const isAppealsAndDenials = ['STATUS_DENIAL_CONCURRENT', 'STATUS_DENIAL_RETRO', 'READMISSION_DENIAL'].includes(task.taskType);
    const isP2PQueue = task.taskType === 'P2P_IN_QUEUE' || task.status === 'P2P_PENDING';

    let tabMatch = false;
    if (activeTab === 'secondary-review' && isSecondaryReview) tabMatch = true;
    if (activeTab === 'appeals-denials' && isAppealsAndDenials) tabMatch = true;
    if (activeTab === 'p2p-queue' && isP2PQueue) tabMatch = true;

    // Status filtering
    const statusMatch = !filter.status || filter.status.some(status => status === task.status);
    
    // Completed task filtering
    const completedMatch = showCompleted ? true : task.status !== 'COMPLETED';

    return tabMatch && statusMatch && completedMatch;
  });

  const handleTaskClick = (task: PATask) => {
    setSelectedTask(task);
    setPANotes(task.paNotes || '');
    setEditingNotes(false);
  };

  const handleSaveAndExit = async (outcome?: PAOutcome) => {
    if (!selectedTask) return;

    const updatedTask: PATask = {
      ...selectedTask,
      paNotes,
      outcome,
      status: outcome ? 'COMPLETED' : selectedTask.status,
      completedBy: outcome ? currentPhysician : selectedTask.completedBy,
      completedAt: outcome ? new Date().toISOString() : selectedTask.completedAt,
      updatedAt: new Date().toISOString()
    };

    // Handle special cases
    if (outcome === 'INITIATE_P2P') {
      updatedTask.status = 'P2P_PENDING';
      updatedTask.p2pInfo = {
        scheduled: false,
        ...updatedTask.p2pInfo
      };
    }

    if (outcome === 'ACCEPT_PROVIDER_LIABILITY') {
      updatedTask.providerLiabilityLetter = {
        required: true,
        generated: false,
        ...updatedTask.providerLiabilityLetter
      };
    }

    setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
    setSelectedTask(null);
    setEditingNotes(false);
  };

  const renderTaskCard = (task: PATask) => {
    const patient = task.patient;
    const isUrgent = task.priority === 'HIGH' || task.dueDate;
    
    return (
      <div 
        key={task.id}
        className={`bg-white rounded-lg border-l-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer p-4 mb-3 ${
          isUrgent ? 'border-l-red-500' : 'border-l-blue-500'
        } ${task.status === 'COMPLETED' ? 'opacity-75' : ''}`}
        onClick={() => handleTaskClick(task)}
      >
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-900">{patient.name}</span>
            <span className="text-xs text-gray-500">FIN: {patient.fin}</span>
            {task.internalReviewFlag?.flagged && (
              <Flag className="h-4 w-4 text-yellow-500" />
            )}
          </div>
          <div className={`px-2 py-1 rounded-full text-xs ${
            task.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
            task.status === 'COMPLETED' ? 'bg-gray-100 text-gray-800' :
            task.status === 'P2P_PENDING' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {task.status.replace('_', ' ')}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600 mb-2">
          <div>
            <span className="font-medium">Admit:</span> {new Date(patient.admitDate).toLocaleDateString()}
          </div>
          <div>
            <span className="font-medium">LOS:</span> {patient.los} days
          </div>
          <div>
            <span className="font-medium">Status:</span> {patient.currentStatus}
          </div>
          <div>
            <span className="font-medium">Insurance:</span> {patient.insurance}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs">
            <span className={`px-2 py-1 rounded ${
              patient.iqMcgStatus === 'MET' ? 'bg-green-100 text-green-700' :
              patient.iqMcgStatus === 'NOT_MET' ? 'bg-red-100 text-red-700' :
              'bg-yellow-100 text-yellow-700'
            }`}>
              IQ: {patient.iqMcgStatus}
            </span>
            <span className="text-gray-500">{task.taskType.replace('_', ' ')}</span>
          </div>
          <div className="text-xs text-gray-500">
            {new Date(task.createdAt).toLocaleDateString()}
          </div>
        </div>

        {task.urNotes && (
          <div className="mt-2 text-xs text-gray-600 bg-gray-50 rounded p-2">
            <span className="font-medium">UR Notes:</span> {task.urNotes.substring(0, 100)}...
          </div>
        )}
      </div>
    );
  };

  const renderSecondaryReviewOutcomes = (task: PATask) => {
    if (task.taskType === 'LEVEL_OF_CARE_REVIEW') {
      return (
        <div className="space-y-2">
          <h3 className="font-medium text-gray-900">PA Outcome - Level of Care Review</h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { value: 'KEEP_INPATIENT', label: 'Keep Inpatient' },
              { value: 'KEEP_INPATIENT_RAPID_RECOVERY', label: 'Keep Inpatient - Rapid Recovery' },
              { value: 'DOWNGRADE_TO_OBSERVATION', label: 'Downgrade to Observation' },
              { value: 'DOWNGRADE_TO_OBS_CODE44', label: 'Downgrade to Obs & Code 44' },
              { value: 'ADMINISTRATIVE_NECESSARY_DAYS', label: 'Administrative Necessary Days' },
              { value: 'UNABLE_TO_DETERMINE_EVENING', label: 'Unable to determine - follow up evening' },
              { value: 'UNABLE_TO_DETERMINE_TOMORROW', label: 'Unable to determine - follow up tomorrow' },
            ].map(outcome => (
              <button
                key={outcome.value}
                className="text-left p-3 border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                onClick={() => handleSaveAndExit(outcome.value as PAOutcome)}
              >
                {outcome.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (task.taskType === 'CONTINUED_STAY_REVIEW') {
      return (
        <div className="space-y-2">
          <h3 className="font-medium text-gray-900">PA Outcome - Continued Stay Review</h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { value: 'CONTINUED_STAY_APPROPRIATE', label: 'Continued stay appropriate' },
              { value: 'CONTINUED_STAY_NOT_APPROPRIATE', label: 'Continued stay not appropriate' },
              { value: 'ADMINISTRATIVE_NECESSARY_DAYS', label: 'Administrative Necessary Days' },
              { value: 'IP_PSYCH_BOARDING', label: 'IP psych-boarding' },
              { value: 'TWENTY_DAY_CERTIFICATION', label: '20-day certification' },
            ].map(outcome => (
              <button
                key={outcome.value}
                className="text-left p-3 border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                onClick={() => handleSaveAndExit(outcome.value as PAOutcome)}
              >
                {outcome.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (task.taskType === 'PROVIDER_LIABILITY_REVIEW') {
      return (
        <div className="space-y-2">
          <h3 className="font-medium text-gray-900">PA Outcome - Provider Liability Review</h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { value: 'NO_PROVIDER_LIABILITY', label: 'No provider liability' },
              { value: 'ACCEPT_PROVIDER_LIABILITY', label: 'Accept provider liability', requiresLetter: true },
              { value: 'ADDITIONAL_DATA_REQUESTED', label: 'Additional requested data for provider liability process' },
            ].map(outcome => (
              <button
                key={outcome.value}
                className="text-left p-3 border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                onClick={() => handleSaveAndExit(outcome.value as PAOutcome)}
              >
                {outcome.label}
                {outcome.requiresLetter && (
                  <span className="block text-xs text-blue-600 mt-1">
                    ⚠️ Will generate Provider Liability Letter
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const renderAppealsAndDenialsOutcomes = (task: PATask) => {
    return (
      <div className="space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Denial Information</h3>
          {task.denialInfo && (
            <div className="text-sm text-gray-700 space-y-1">
              <div><span className="font-medium">Type:</span> {task.denialInfo.denialType}</div>
              <div><span className="font-medium">Reason:</span> {task.denialInfo.denialReason}</div>
              {task.denialInfo.denialDays && (
                <div><span className="font-medium">Denial Days:</span> {task.denialInfo.denialDays}</div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="font-medium text-gray-900">PA Outcome</h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { value: 'ACCEPT_DENIAL', label: 'Accept Denial' },
              { value: 'INITIATE_P2P', label: 'Initiate P2P', special: true },
              { value: 'NEXT_LEVEL_APPEAL', label: 'Next-level appeal' },
            ].map(outcome => (
              <button
                key={outcome.value}
                className={`text-left p-3 border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors ${
                  outcome.special ? 'border-orange-300 bg-orange-50' : ''
                }`}
                onClick={() => handleSaveAndExit(outcome.value as PAOutcome)}
              >
                {outcome.label}
                {outcome.special && (
                  <span className="block text-xs text-orange-600 mt-1">
                    📞 Task will remain active for P2P completion
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderTaskDetail = () => {
    if (!selectedTask) return null;

    const patient = selectedTask.patient;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{patient.name}</h2>
                <div className="text-sm text-gray-600 mt-1">
                  FIN: {patient.fin} • MRN: {patient.mrn} • DOB: {patient.dob}
                </div>
                <div className="text-sm text-gray-600">
                  Billing Status: {patient.billingClass} • LOS: {patient.los} days
                </div>
              </div>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Patient Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50 rounded-lg p-4">
              <div>
                <span className="text-xs font-medium text-gray-500">ADMIT DATE</span>
                <div className="text-sm font-medium">{new Date(patient.admitDate).toLocaleDateString()}</div>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500">CURRENT STATUS</span>
                <div className="text-sm font-medium">{patient.currentStatus}</div>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500">INSURANCE</span>
                <div className="text-sm font-medium">{patient.insurance}</div>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500">IQ/MCG STATUS</span>
                <div className={`text-sm font-medium ${
                  patient.iqMcgStatus === 'MET' ? 'text-green-600' :
                  patient.iqMcgStatus === 'NOT_MET' ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  {patient.iqMcgStatus} - {patient.iqMcgCriteria}
                </div>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500">30D READMIT</span>
                <div className="text-sm font-medium">{patient.isReadmission30d ? 'Yes' : 'No'}</div>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500">ATTENDING</span>
                <div className="text-sm font-medium">{patient.attendingPhysician || 'N/A'}</div>
              </div>
            </div>

            {/* UR Notes */}
            <div className="space-y-2">
              <h3 className="font-medium text-gray-900 flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                UR Notes (View Only)
              </h3>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
                {selectedTask.urNotes}
              </div>
            </div>

            {/* PA Notes */}
            <div className="space-y-2">
              <h3 className="font-medium text-gray-900 flex items-center">
                <MessageSquare className="h-4 w-4 mr-2" />
                PA Notes
                <button
                  onClick={() => setEditingNotes(!editingNotes)}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  {editingNotes ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                </button>
              </h3>
              {editingNotes ? (
                <textarea
                  value={paNotes}
                  onChange={(e) => setPANotes(e.target.value)}
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter PA notes..."
                />
              ) : (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-gray-700 min-h-[100px]">
                  {paNotes || 'No PA notes yet. Click edit to add notes.'}
                </div>
              )}
            </div>

            {/* Internal Review Flag */}
            {selectedTask.internalReviewFlag?.flagged && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center text-yellow-800">
                  <Flag className="h-4 w-4 mr-2" />
                  <span className="font-medium">Flagged for Internal Review</span>
                </div>
                <div className="text-sm text-yellow-700 mt-1">
                  Reason: {selectedTask.internalReviewFlag.reviewReason}
                </div>
              </div>
            )}

            {/* Task Outcomes */}
            {selectedTask.taskType.includes('LEVEL_OF_CARE') || 
             selectedTask.taskType.includes('CONTINUED_STAY') || 
             selectedTask.taskType.includes('PROVIDER_LIABILITY') ? 
              renderSecondaryReviewOutcomes(selectedTask) : 
              renderAppealsAndDenialsOutcomes(selectedTask)
            }

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <button
                onClick={() => setSelectedTask(null)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSaveAndExit()}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">PA CRM - Secondary Review System</h1>
              <p className="text-gray-600 mt-1">Physician Advisor: {currentPhysician}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowCompleted(!showCompleted)}
                className={`px-4 py-2 rounded-md text-sm ${
                  showCompleted 
                    ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                    : 'bg-gray-100 text-gray-700 border border-gray-300'
                }`}
              >
                {showCompleted ? 'Hide' : 'Show'} Completed Tasks
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              { id: 'secondary-review', name: 'Secondary Review', count: filteredTasks.length },
              { id: 'appeals-denials', name: 'Appeals & Denials', count: 0 },
              { id: 'p2p-queue', name: 'P2P in Queue', count: 0 }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
                <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2.5 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Task List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No tasks found for the current filter.</p>
              </div>
            ) : (
              filteredTasks.map(renderTaskCard)
            )}
          </div>
        </div>

        {/* Task Detail Modal */}
        {renderTaskDetail()}
      </div>
    </div>
  );
};

export default PACRM;
