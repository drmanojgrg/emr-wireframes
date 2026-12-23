'use client';

import { useState } from 'react';
import { Task, ClinicalCriteria } from '@/types';
import { ArrowLeft, Save, Flag, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { PatientSnapshot } from '@/components/patient/PatientSnapshot';
import { PADecisionSnapshot } from '@/components/patient/PADecisionSnapshot';
import { ProviderLiabilityLetter } from '@/components/provider/ProviderLiabilityLetter';
import { PANotesEditor } from '@/components/tasks/PANotesEditor';
import { getRealisticPatient } from '@/utils/clinicalMockData';
import { comprehensiveHospitalData } from '@/utils/comprehensiveHospitalData';

interface TaskDetailViewProps {
  task: Task;
  onBack: () => void;
  onTaskUpdate: (updatedTask: Task) => void;
}

const mockClinicalCriteria: ClinicalCriteria = {
  system: 'INTERQUAL',
  status: 'MET',
  diagnosis: 'Pneumonia',
  lastReviewDate: new Date('2025-05-04'),
  reviewedBy: 'UR Nurse',
  notes: 'IQ met on Day 1. SNF planning is needed.'
};

export function TaskDetailView({ task, onBack, onTaskUpdate }: TaskDetailViewProps) {
  const [currentTask, setCurrentTask] = useState(task);
  const [paNotes, setPaNotes] = useState(task.paNotes || '');
  const [selectedOutcome, setSelectedOutcome] = useState(task.paOutcome || '');
  const [isInternalReview, setIsInternalReview] = useState(task.isInternal);
  const [internalReviewReason, setInternalReviewReason] = useState(
    task.reviewFlags.find(flag => flag.startsWith('INTERNAL_REVIEW:'))?.replace('INTERNAL_REVIEW: ', '') || ''
  );
  const [followUpType, setFollowUpType] = useState<'evening' | 'tomorrow' | 'custom'>('tomorrow');
  const [customFollowUpDate, setCustomFollowUpDate] = useState('');
  const [showProviderLetter, setShowProviderLetter] = useState(false);
  const [p2pMedicalDirector, setP2pMedicalDirector] = useState('');
  const [partialDenialDays, setPartialDenialDays] = useState('');

  // Same patient the work queue shows for this task; the short scenario list is only a fallback.
  const mockPatient =
    comprehensiveHospitalData.patients.find(p => p.fin === currentTask.patientFin) ??
    getRealisticPatient(currentTask.patientFin);
  const primaryDiagnosis =
    mockPatient.diagnoses.find(d => d.isPrimary)?.description ?? mockPatient.diagnoses[0]?.description;
  const clinicalCriteria: ClinicalCriteria = primaryDiagnosis
    ? { ...mockClinicalCriteria, diagnosis: primaryDiagnosis }
    : mockClinicalCriteria;

  const getOutcomeOptions = () => {
    switch (currentTask.taskType) {
      case 'LEVEL_OF_CARE_REVIEW':
        return [
          { value: 'INPATIENT', label: 'Inpatient' },
          { value: 'OBSERVATION', label: 'Observation' },
          { value: 'DOWNGRADE_TO_OBSERVATION_CODE_44', label: 'Downgrade to Observation and Code 44' },
          { value: 'ADMINISTRATIVE_NECESSARY_DAYS', label: 'Administrative Necessary Days' },
          { value: 'UNABLE_TO_DETERMINE_FOLLOW_EVENING', label: 'Unable to determine - follow up evening' },
          { value: 'UNABLE_TO_DETERMINE_FOLLOW_TOMORROW', label: 'Unable to determine - follow up tomorrow' }
        ];
      case 'CONTINUED_STAY_REVIEW':
        return [
          { value: 'CONTINUED_STAY_APPROPRIATE', label: 'Continued stay appropriate' },
          { value: 'CONTINUED_STAY_NOT_APPROPRIATE', label: 'Continued stay not appropriate' },
          { value: 'ADMINISTRATIVE_NECESSARY_DAYS', label: 'Administrative Necessary Days' },
          { value: 'IP_PSYCH_BOARDING', label: 'IP psych-boarding' },
          { value: 'TWENTY_DAY_CERTIFICATION', label: '20-day certification' }
        ];
      case 'PROVIDER_LIABILITY_REVIEW':
        return [
          { value: 'ACCEPT_PROVIDER_LIABILITY', label: 'Accept provider liability' },
          { value: 'NO_PROVIDER_LIABILITY', label: 'No provider liability' },
          { value: 'ADDITIONAL_DATA_REQUESTED', label: 'Additional requested data for provider liability process' }
        ];
      case 'STATUS_DENIAL_REVIEW':
        return [
          { value: 'ACCEPT_DENIAL', label: 'Accept Denial' },
          { value: 'INITIATE_P2P', label: 'Initiate P2P' },
          { value: 'NEXT_LEVEL_APPEAL', label: 'Next-level appeal' }
        ];
      case 'READMISSION_DENIAL_REVIEW':
        return [
          { value: 'ACCEPT_DENIAL', label: 'Accept Denial' },
          { value: 'INITIATE_P2P', label: 'Initiate P2P' },
          { value: 'NEXT_LEVEL_APPEAL', label: 'Next-level appeal' }
        ];
      case 'P2P_QUEUE':
        return [
          { value: 'P2P_DENIAL_OVERTURNED', label: 'P2P completed and denial overturned' },
          { value: 'P2P_PARTIAL_DENIAL_OVERTURNED', label: 'Partial Denial Overturned' },
          { value: 'P2P_DENIAL_UPHELD_RECOMMEND_APPEAL', label: 'Denial Upheld - recommend formal appeal' },
          { value: 'P2P_DENIAL_UPHELD_ACCEPT_OBSERVATION', label: 'Denial upheld - Accept observation' },
          { value: 'P2P_DENIAL_UPHELD_WRITE_OFF', label: 'Denial upheld - Write-off' },
          { value: 'P2P_NOT_COMPLETED_PHYSICIAN_UNAVAILABLE', label: 'P2P not completed - Attending physician unavailable' },
          { value: 'P2P_NOT_COMPLETED_RN_ACCEPTS_ALTERNATE', label: 'P2P not completed - RN accepts alternate level of care/write-off' },
          { value: 'P2P_NOT_COMPLETED_NO_CALLBACK', label: 'P2P not completed - No callback' }
        ];
      default:
        return [];
    }
  };

  const handleSaveAndExit = () => {
    const updatedTask: Task = {
      ...currentTask,
      paNotes,
      paOutcome: selectedOutcome as Task['paOutcome'],
      isInternal: isInternalReview,
      reviewFlags: isInternalReview && internalReviewReason ? 
        [...currentTask.reviewFlags, `INTERNAL_REVIEW: ${internalReviewReason}`] : 
        currentTask.reviewFlags,
      status: 'COMPLETED',
      completedDate: new Date(),
      updatedAt: new Date(),
    };

    // Handle follow-up logic
    if (selectedOutcome === 'UNABLE_TO_DETERMINE_FOLLOW_EVENING' || selectedOutcome === 'UNABLE_TO_DETERMINE_FOLLOW_TOMORROW') {
      if (followUpType === 'evening') {
        updatedTask.followUpDate = new Date();
        updatedTask.followUpDate.setHours(18, 0, 0, 0);
        updatedTask.followUpType = 'EVENING';
      } else if (followUpType === 'tomorrow') {
        updatedTask.followUpDate = new Date();
        updatedTask.followUpDate.setDate(updatedTask.followUpDate.getDate() + 1);
        updatedTask.followUpType = 'TOMORROW';
      } else if (followUpType === 'custom' && customFollowUpDate) {
        updatedTask.followUpDate = new Date(customFollowUpDate);
        updatedTask.followUpType = 'CUSTOM';
      }
    }

    setCurrentTask(updatedTask);
    onTaskUpdate(updatedTask);
    onBack();
  };

  if (showProviderLetter) {
    return (
      <ProviderLiabilityLetter
        patientInfo={{
          name: `${mockPatient.firstName} ${mockPatient.lastName}`,
          fin: mockPatient.fin,
          mrn: mockPatient.mrn,
          admissionDate: format(mockPatient.admissionDate, 'MM/dd/yyyy'),
          dischargeDate: mockPatient.dischargeDate ? format(mockPatient.dischargeDate, 'MM/dd/yyyy') : '',
          attendingPhysician: mockPatient.attendingPhysician
        }}
        onSave={() => {
          setShowProviderLetter(false);
          // Handle provider letter save
        }}
        onSend={() => {
          setShowProviderLetter(false);
          // Handle provider letter send
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Tasks
            </button>
            
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">
                {currentTask.title}
              </h1>
              <div className="flex items-center space-x-2">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  currentTask.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                  currentTask.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {currentTask.status.replace('_', ' ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Task Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Patient Snapshot */}
            <PatientSnapshot patient={mockPatient} clinicalCriteria={clinicalCriteria} />

            {/* PA Decision Snapshot - Only show for relevant task types */}
            {(['STATUS_DENIAL_REVIEW', 'RETROSPECTIVE_DENIAL_REVIEW', 'LEVEL_OF_CARE_REVIEW', 'PROVIDER_LIABILITY_REVIEW'].includes(currentTask.taskType)) && (
              <PADecisionSnapshot 
                patientFin={currentTask.patientFin} 
                taskId={currentTask.id} 
                taskType={currentTask.taskType}
                className="mt-6"
              />
            )}

            {/* PA Outcome Selection */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">PA Outcome</h3>
                <div className="space-y-3">
                  {getOutcomeOptions().map((option) => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type="radio"
                        name="outcome"
                        value={option.value}
                        checked={selectedOutcome === option.value}
                        onChange={(e) => setSelectedOutcome(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>

                {/* Follow-up options for "Unable to determine" */}
                {(selectedOutcome === 'UNABLE_TO_DETERMINE_FOLLOW_EVENING' || selectedOutcome === 'UNABLE_TO_DETERMINE_FOLLOW_TOMORROW') && (
                  <div className="mt-4 p-4 bg-yellow-50 rounded-md">
                    <h4 className="font-medium text-yellow-800 mb-2">Follow-up Required</h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="followup"
                          value="evening"
                          checked={followUpType === 'evening'}
                          onChange={(e) => setFollowUpType(e.target.value as 'evening')}
                          className="mr-2"
                        />
                        <span className="text-sm">Evening rounds (6 PM today)</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="followup"
                          value="tomorrow"
                          checked={followUpType === 'tomorrow'}
                          onChange={(e) => setFollowUpType(e.target.value as 'tomorrow')}
                          className="mr-2"
                        />
                        <span className="text-sm">Tomorrow morning</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="followup"
                          value="custom"
                          checked={followUpType === 'custom'}
                          onChange={(e) => setFollowUpType(e.target.value as 'custom')}
                          className="mr-2"
                        />
                        <span className="text-sm">Custom date:</span>
                        <input
                          type="date"
                          value={customFollowUpDate}
                          onChange={(e) => setCustomFollowUpDate(e.target.value)}
                          className="ml-2 px-2 py-1 border border-gray-300 rounded text-sm"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* P2P Medical Director Selection */}
                {currentTask.taskType === 'P2P_QUEUE' && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      P2P Medical Director
                    </label>
                    <select
                      value={p2pMedicalDirector}
                      onChange={(e) => setP2pMedicalDirector(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Medical Director</option>
                      <option value="dr-smith">Dr. Smith</option>
                      <option value="dr-johnson">Dr. Johnson</option>
                      <option value="dr-brown">Dr. Brown</option>
                    </select>
                  </div>
                )}

                {/* Partial Denial Days */}
                {selectedOutcome === 'P2P_PARTIAL_DENIAL_OVERTURNED' && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Denied Days
                    </label>
                    <input
                      type="number"
                      value={partialDenialDays}
                      onChange={(e) => setPartialDenialDays(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter number of days"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* PA Notes Section */}
            <PANotesEditor
              taskId={currentTask.id}
              patientFin={currentTask.patientFin}
              currentNote={paNotes}
              onSave={(note) => {
                setPaNotes(note);
                const updatedTask = { ...currentTask, paNotes: note };
                setCurrentTask(updatedTask);
                onTaskUpdate(updatedTask);
              }}
              className="mb-6"
            />

            {/* Internal Review Flag */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Flag size={20} className="text-orange-500 mr-2" />
                    <span className="font-medium text-gray-900">Flag for Internal Review</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isInternalReview}
                      onChange={(e) => setIsInternalReview(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Check this box if the case requires internal review or follow-up by the PA team.
                </p>
                
                {/* Internal Review Reason Text Field */}
                {isInternalReview && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reason for Internal Review <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={internalReviewReason}
                      onChange={(e) => setInternalReviewReason(e.target.value)}
                      className="w-full h-24 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter the reason for flagging this case for internal review..."
                      required={isInternalReview}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              {currentTask.taskType === 'PROVIDER_LIABILITY_REVIEW' && (
                <button
                  onClick={() => setShowProviderLetter(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                >
                  Generate Provider Letter
                </button>
              )}
              <button
                onClick={handleSaveAndExit}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedOutcome || (isInternalReview && !internalReviewReason.trim())}
              >
                <Save size={16} className="mr-2" />
                Complete & Save
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Task Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Assigned Date:</span>
                    <span className="text-sm text-gray-900">{format(currentTask.assignedDate, 'MM/dd/yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Assigned By:</span>
                    <span className="text-sm text-gray-900">{currentTask.assignedBy}</span>
                  </div>
                  {currentTask.dueDate && (
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Due Date:</span>
                      <span className="text-sm text-gray-900">{format(currentTask.dueDate, 'MM/dd/yyyy')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* UR Notes */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">UR Notes</h3>
                <div className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">
                  {currentTask.urNotes || 'No UR notes available.'}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                <div className="text-sm text-gray-700">
                  {currentTask.description}
                </div>
              </div>
            </div>

            {/* Review History */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Review History</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Clock size={16} className="text-gray-400 mr-2" />
                    <span className="text-gray-600">
                      Created on {format(currentTask.createdAt, 'MM/dd/yyyy')}
                    </span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock size={16} className="text-gray-400 mr-2" />
                    <span className="text-gray-600">
                      Last updated on {format(currentTask.updatedAt, 'MM/dd/yyyy')}
                    </span>
                  </div>
                  {currentTask.completedDate && (
                    <div className="flex items-center text-sm">
                      <Clock size={16} className="text-gray-400 mr-2" />
                      <span className="text-gray-600">
                        Completed on {format(currentTask.completedDate, 'MM/dd/yyyy')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}