import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Calendar, 
  Clock, 
  User, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  MessageSquare,
  ExternalLink,
  Edit,
  Save,
  X
} from 'lucide-react';
import { PATask, P2PActivity, P2POutcome } from '@/types/pacrm';

interface P2PWorkflowProps {
  p2pTasks: PATask[];
  p2pActivityLog: P2PActivity[];
  onUpdateTask: (taskId: string, updates: Partial<PATask>) => void;
  currentPhysician: string;
}

const P2PWorkflow: React.FC<P2PWorkflowProps> = ({ 
  p2pTasks, 
  p2pActivityLog, 
  onUpdateTask, 
  currentPhysician 
}) => {
  const [selectedTask, setSelectedTask] = useState<PATask | null>(null);
  const [editingP2P, setEditingP2P] = useState(false);
  const [p2pNotes, setP2PNotes] = useState('');
  const [payerRep, setPayerRep] = useState('');
  const [partialDays, setPartialDays] = useState<number | undefined>();

  const handleP2POutcome = (outcome: P2POutcome) => {
    if (!selectedTask) return;

    const updatedTask: PATask = {
      ...selectedTask,
      status: 'COMPLETED',
      p2pInfo: {
        ...selectedTask.p2pInfo,
        scheduled: true,
        outcome,
        payerRep,
        notes: p2pNotes,
        partialDaysOverturned: outcome === 'PARTIAL_DENIAL_OVERTURNED' ? partialDays : undefined
      },
      completedBy: currentPhysician,
      completedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onUpdateTask(selectedTask.id, updatedTask);
    setSelectedTask(null);
    setEditingP2P(false);
  };

  const handleScheduleP2P = (task: PATask) => {
    setSelectedTask(task);
    setP2PNotes(task.p2pInfo?.notes || '');
    setPayerRep(task.p2pInfo?.payerRep || '');
    setEditingP2P(true);
  };

  const renderP2PTaskCard = (task: PATask) => {
    const patient = task.patient;
    const isScheduled = task.p2pInfo?.scheduled;
    
    return (
      <div 
        key={task.id}
        className="bg-white rounded-lg border-l-4 border-l-orange-500 shadow-sm p-4 mb-3"
      >
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-900">{patient.name}</span>
            <span className="text-xs text-gray-500">FIN: {patient.fin}</span>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs ${
            isScheduled ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {isScheduled ? 'P2P Scheduled' : 'P2P Pending'}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600 mb-3">
          <div>
            <span className="font-medium">Denial Type:</span> {task.denialInfo?.denialType}
          </div>
          <div>
            <span className="font-medium">Denial Reason:</span> {task.denialInfo?.denialReason}
          </div>
          <div>
            <span className="font-medium">Insurance:</span> {patient.insurance}
          </div>
          <div>
            <span className="font-medium">Denial Days:</span> {task.denialInfo?.denialDays || 'N/A'}
          </div>
        </div>

        {task.p2pInfo?.payerRep && (
          <div className="text-xs text-gray-600 mb-2">
            <span className="font-medium">Payer Rep:</span> {task.p2pInfo.payerRep}
          </div>
        )}

        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-500">
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </div>
          <div className="space-x-2">
            {!isScheduled ? (
              <button
                onClick={() => handleScheduleP2P(task)}
                className="px-3 py-1 bg-orange-600 text-white text-xs rounded hover:bg-orange-700"
              >
                <Phone className="h-3 w-3 inline mr-1" />
                Schedule P2P
              </button>
            ) : (
              <button
                onClick={() => handleScheduleP2P(task)}
                className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
              >
                <Edit className="h-3 w-3 inline mr-1" />
                Complete P2P
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderP2PModal = () => {
    if (!selectedTask) return null;

    const patient = selectedTask.patient;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  P2P - {patient.name}
                </h2>
                <div className="text-sm text-gray-600 mt-1">
                  FIN: {patient.fin} • {selectedTask.denialInfo?.denialType} Denial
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
            {/* Case Summary */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h3 className="font-medium text-orange-900 mb-2">Case Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Denial Reason:</span> {selectedTask.denialInfo?.denialReason}
                </div>
                <div>
                  <span className="font-medium">Denial Days:</span> {selectedTask.denialInfo?.denialDays}
                </div>
                <div>
                  <span className="font-medium">Insurance:</span> {patient.insurance}
                </div>
                <div>
                  <span className="font-medium">IQ Status:</span> {patient.iqMcgStatus}
                </div>
              </div>
            </div>

            {/* P2P Details */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payer Medical Director
                </label>
                <input
                  type="text"
                  value={payerRep}
                  onChange={(e) => setPayerRep(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter payer medical director name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P2P Notes
                </label>
                <textarea
                  value={p2pNotes}
                  onChange={(e) => setP2PNotes(e.target.value)}
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter P2P discussion notes..."
                />
              </div>
            </div>

            {/* P2P Outcomes */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">P2P Outcome</h3>
              
              {/* Successful Outcomes */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-green-700">P2P Completed Successfully</h4>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={() => handleP2POutcome('DENIAL_OVERTURNED')}
                    className="text-left p-3 border border-green-200 bg-green-50 rounded hover:bg-green-100 transition-colors"
                  >
                    <div className="font-medium text-green-800">Denial Overturned</div>
                    <div className="text-xs text-green-600">Inpatient status approved</div>
                  </button>
                  
                  <div className="border border-green-200 bg-green-50 rounded p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Partial Denial Overturned</span>
                      <input
                        type="number"
                        value={partialDays || ''}
                        onChange={(e) => setPartialDays(e.target.value ? parseInt(e.target.value) : undefined)}
                        className="w-20 px-2 py-1 border border-green-300 rounded text-sm"
                        placeholder="Days"
                      />
                    </div>
                    <button
                      onClick={() => handleP2POutcome('PARTIAL_DENIAL_OVERTURNED')}
                      className="w-full text-left text-xs text-green-600 hover:text-green-800"
                      disabled={!partialDays}
                    >
                      Approve partial days: {partialDays || 0}
                    </button>
                  </div>
                </div>
              </div>

              {/* Denial Upheld Outcomes */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-red-700">P2P Completed - Denial Upheld</h4>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { value: 'DENIAL_UPHELD_FORMAL_APPEAL', label: 'Recommend formal appeal', desc: 'Proceed to next level appeal' },
                    { value: 'DENIAL_UPHELD_ACCEPT_OBSERVATION', label: 'Accept observation', desc: 'Accept downgrade to observation status' },
                    { value: 'DENIAL_UPHELD_WRITE_OFF', label: 'Write-off', desc: 'Accept financial write-off' },
                  ].map(outcome => (
                    <button
                      key={outcome.value}
                      onClick={() => handleP2POutcome(outcome.value as P2POutcome)}
                      className="text-left p-3 border border-red-200 bg-red-50 rounded hover:bg-red-100 transition-colors"
                    >
                      <div className="font-medium text-red-800">{outcome.label}</div>
                      <div className="text-xs text-red-600">{outcome.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* P2P Not Completed */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-700">P2P Not Completed</h4>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { value: 'P2P_NOT_COMPLETED_ATTENDING_NO_SHOW', label: 'Attending physician did not complete the peer-to-peer' },
                    { value: 'P2P_NOT_COMPLETED_RN_ACCEPTS_ALT_LEVEL', label: 'RN accepts the alternate level of care/write-off per standard work' },
                    { value: 'P2P_NOT_COMPLETED_NO_CALLBACK', label: 'No callback from payer' },
                  ].map(outcome => (
                    <button
                      key={outcome.value}
                      onClick={() => handleP2POutcome(outcome.value as P2POutcome)}
                      className="text-left p-3 border border-gray-200 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
                    >
                      <div className="font-medium text-gray-800">{outcome.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <button
                onClick={() => setSelectedTask(null)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderActivityLog = () => {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          P2P Activity Log (Last 48 Hours)
        </h3>
        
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
                  Payer Rep
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Outcome
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Step
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {p2pActivityLog.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {activity.caseId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>{activity.patientName}</div>
                    <div className="text-xs text-gray-500">{activity.fin}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {activity.denialType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {activity.payerRep}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      activity.outcome.includes('OVERTURNED') 
                        ? 'bg-green-100 text-green-800'
                        : activity.outcome.includes('UPHELD')
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {activity.outcome}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {activity.nextStep}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* P2P Tasks */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">P2P Tasks</h2>
          <div className="text-sm text-gray-600">
            {p2pTasks.length} pending P2P tasks
          </div>
        </div>

        <div className="space-y-4">
          {p2pTasks.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Phone className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No P2P tasks in queue.</p>
            </div>
          ) : (
            p2pTasks.map(renderP2PTaskCard)
          )}
        </div>
      </div>

      {/* Activity Log */}
      {renderActivityLog()}

      {/* P2P Modal */}
      {renderP2PModal()}
    </div>
  );
};

export default P2PWorkflow;
