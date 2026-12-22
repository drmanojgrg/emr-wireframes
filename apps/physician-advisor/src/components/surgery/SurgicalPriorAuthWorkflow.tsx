'use client';

import React, { useState, useEffect } from 'react';
import EstimatedLOSCalculator from '../tools/EstimatedLOSCalculator';
import {
  Clock,
  User,
  FileText,
  CheckCircle,
  AlertTriangle,
  Download,
  Upload,
  Stethoscope,
  Shield,
  Eye,
  History,
  MessageSquare,
  Activity,
  ChevronDown,
  ChevronUp,
  Plus,
  MoreHorizontal
} from 'lucide-react';
import MedicareIPOChecker from '@/components/medicare/MedicareIPOChecker';
import { IPOCheckResult, checkMedicareInpatientOnly } from '@/utils/medicareInpatientOnlyList';
import ComprehensiveSurgicalPriorAuth from '@/components/surgery/ComprehensiveSurgicalPriorAuth';

interface SurgicalPriorAuth {
  id: string;
  patientInfo: {
    name: string;
    mrn: string;
    dob: string;
    phone: string;
    address: string;
  };
  payerInfo: {
    insurance: string;
    policyNumber: string;
    groupNumber: string;
    subscriberName: string;
    relationship: string;
    effectiveDate: string;
  };
  procedureInfo: {
    cptCode: string;
    description: string;
    icd10Code: string;
    diagnosis: string;
    urgency: 'elective' | 'urgent' | 'emergent';
    requestedDate: string;
    estimatedLOS: number;
    facility: string;
    department: string;
  };
  providerInfo: {
    surgeonName: string;
    surgeonNPI: string;
    specialty: string;
    requestingPhysician: string;
    requestingNPI: string;
  };
  clinicalInfo: {
    medicalHistory: string[];
    currentMedications: string[];
    allergies: string[];
    labResults: string[];
    imagingResults: string[];
    priorTreatments: string[];
    clinicalNotes: string;
  };
  authorization: {
    status: 'pending' | 'approved' | 'denied' | 'modified' | 'expired';
    authNumber: string;
    approvedDate?: string;
    expirationDate?: string;
    authorizedUnits: number;
    denialReason?: string;
    modificationNotes?: string;
  };
  workflow: {
    currentStep: number;
    steps: WorkflowStep[];
    assignedTo: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    submittedDate: string;
    lastUpdated: string;
  };
  communications: CommunicationLog[];
  attachments: Attachment[];
  notes: Note[];
}

interface WorkflowStep {
  id: number;
  name: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled';
  assignedTo?: string;
  completedDate?: string;
  completedBy?: string;
  notes?: string;
  duration?: number;
}

interface CommunicationLog {
  id: string;
  type: 'phone' | 'email' | 'fax' | 'portal' | 'internal';
  direction: 'inbound' | 'outbound';
  timestamp: string;
  from: string;
  to: string;
  subject: string;
  content: string;
  attachments?: string[];
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedDate: string;
  uploadedBy: string;
  category: 'clinical' | 'insurance' | 'administrative' | 'imaging';
}

interface Note {
  id: string;
  type: 'clinical' | 'administrative' | 'follow_up' | 'denial' | 'approval';
  content: string;
  author: string;
  timestamp: string;
  isPrivate: boolean;
}

export const SurgicalPriorAuthWorkflow: React.FC = () => {
  const [selectedAuth, setSelectedAuth] = useState<SurgicalPriorAuth | null>(null);
  const [priorAuths, setPriorAuths] = useState<SurgicalPriorAuth[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'clinical' | 'comprehensive' | 'communications' | 'workflow' | 'history'>('overview');
  const [expandedSteps, setExpandedSteps] = useState<number[]>([]);
  const [ipoAlert, setIPOAlert] = useState<IPOCheckResult | null>(null);
  const [showACSModal, setShowACSModal] = useState(false);
  const [clinicalText, setClinicalText] = useState('');
  
  // Helper to format patient info for LOS calculator
  const getLOSCalculatorPatient = () => {
    if (!selectedAuth) return null;
    return {
      name: selectedAuth.patientInfo.name,
      dob: selectedAuth.patientInfo.dob,
      diagnosis: selectedAuth.procedureInfo.diagnosis,
      procedure: selectedAuth.procedureInfo.description,
      payer: selectedAuth.payerInfo.insurance || 'N/A',
      age: new Date().getFullYear() - new Date(selectedAuth.patientInfo.dob).getFullYear(),
      comorbidities: selectedAuth.clinicalInfo.medicalHistory.join(', '),
      clinicalNotes: clinicalText // Add clinical text from textarea
    };
  };

  // Mock data for demonstration
  useEffect(() => {
    const loadMockData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockPriorAuths: SurgicalPriorAuth[] = [
        {
          id: 'PA-2024-001',
          patientInfo: {
            name: 'Sarah Johnson',
            mrn: 'MR789456',
            dob: '1975-03-15',
            phone: '(555) 123-4567',
            address: '123 Main St, Kent, WA 98032'
          },
          payerInfo: {
            insurance: 'Aetna Better Health',
            policyNumber: 'AET123456789',
            groupNumber: 'GRP001',
            subscriberName: 'Sarah Johnson',
            relationship: 'Self',
            effectiveDate: '2024-01-01'
          },
          procedureInfo: {
            cptCode: '27447',
            description: 'Total Knee Arthroplasty',
            icd10Code: 'M17.11',
            diagnosis: 'Unilateral primary osteoarthritis, right knee',
            urgency: 'elective',
            requestedDate: '2024-08-15',
            estimatedLOS: 3,
            facility: 'Manoj Gurung, MD & Yayra Musabek, MD',
            department: 'Orthopedic Surgery'
          },
          providerInfo: {
            surgeonName: 'Dr. Michael Chen',
            surgeonNPI: '1234567890',
            specialty: 'Orthopedic Surgery',
            requestingPhysician: 'Dr. Jennifer Smith',
            requestingNPI: '0987654321'
          },
          clinicalInfo: {
            medicalHistory: ['Hypertension', 'Diabetes Type 2', 'Hyperlipidemia'],
            currentMedications: ['Lisinopril 10mg', 'Metformin 500mg', 'Atorvastatin 20mg'],
            allergies: ['Penicillin', 'Shellfish'],
            labResults: ['CBC: WNL', 'BMP: Glucose 125', 'Lipid Panel: WNL'],
            imagingResults: ['CT Abdomen: Multiple gallstones, no acute inflammation'],
            priorTreatments: ['Conservative management with diet modification'],
            clinicalNotes: 'Patient presents with severe osteoarthritis of the right knee with significant functional impairment. Conservative management including NSAIDs, physical therapy, and intra-articular injections has failed to provide adequate relief. Patient is an appropriate candidate for total knee replacement.'
          },
          authorization: {
            status: 'approved',
            authNumber: 'AUTH2024001',
            approvedDate: '2024-07-20',
            expirationDate: '2024-10-20',
            authorizedUnits: 1,
          },
          workflow: {
            currentStep: 8,
            steps: [
              {
                id: 1,
                name: 'Initial Request',
                description: 'Prior authorization request submitted',
                status: 'completed',
                completedDate: '2024-07-15',
                completedBy: 'Dr. Jennifer Smith',
                duration: 30
              },
              {
                id: 2,
                name: 'Insurance Verification',
                description: 'Verify patient insurance coverage and benefits',
                status: 'completed',
                completedDate: '2024-07-15',
                completedBy: 'Sarah Wilson, Auth Specialist',
                duration: 15
              },
              {
                id: 3,
                name: 'Clinical Review',
                description: 'Review clinical documentation and medical necessity',
                status: 'completed',
                completedDate: '2024-07-16',
                completedBy: 'Dr. Patricia Adams, PA',
                duration: 45,
                notes: 'Clinical documentation supports medical necessity. Patient meets criteria for surgical intervention.'
              },
              {
                id: 4,
                name: 'Payer Submission',
                description: 'Submit authorization request to insurance payer',
                status: 'completed',
                completedDate: '2024-07-17',
                completedBy: 'System Auto-Submit',
                duration: 5
              },
              {
                id: 5,
                name: 'Payer Review',
                description: 'Insurance payer reviews request',
                status: 'completed',
                completedDate: '2024-07-19',
                completedBy: 'Aetna Medical Director',
                duration: 2880,
                notes: 'Approved based on clinical criteria and medical necessity'
              },
              {
                id: 6,
                name: 'Authorization Issued',
                description: 'Authorization number generated and communicated',
                status: 'completed',
                completedDate: '2024-07-20',
                completedBy: 'System Auto-Generate',
                duration: 10
              },
              {
                id: 7,
                name: 'Provider Notification',
                description: 'Notify surgeon and scheduling team',
                status: 'completed',
                completedDate: '2024-07-20',
                completedBy: 'Sarah Wilson, Auth Specialist',
                duration: 15
              },
              {
                id: 8,
                name: 'Surgery Scheduled',
                description: 'Procedure scheduled with authorization',
                status: 'completed',
                completedDate: '2024-07-21',
                completedBy: 'Maria Garcia, Scheduler',
                duration: 30
              }
            ],
            assignedTo: 'Dr. Patricia Adams',
            priority: 'medium',
            submittedDate: '2024-07-15',
            lastUpdated: '2024-07-21'
          },
          communications: [
            {
              id: 'comm-001',
              type: 'portal',
              direction: 'outbound',
              timestamp: '2024-07-17T10:30:00Z',
              from: 'Manoj Gurung, MD & Yayra Musabek, MD Auth Team',
              to: 'Aetna Prior Auth Department',
              subject: 'Prior Authorization Request - Laparoscopic Cholecystectomy',
              content: 'Submitting prior authorization request for elective laparoscopic cholecystectomy...'
            },
            {
              id: 'comm-002',
              type: 'phone',
              direction: 'inbound',
              timestamp: '2024-07-19T14:15:00Z',
              from: 'Aetna Medical Director',
              to: 'Dr. Patricia Adams',
              subject: 'Authorization Approval Notification',
              content: 'Verbal approval provided for AUTH2024001. Written confirmation to follow.'
            }
          ],
          attachments: [
            {
              id: 'att-001',
              name: 'CT_Abdomen_20240710.pdf',
              type: 'application/pdf',
              size: 2048576,
              uploadedDate: '2024-07-15',
              uploadedBy: 'Dr. Jennifer Smith',
              category: 'imaging'
            },
            {
              id: 'att-002',
              name: 'Lab_Results_20240714.pdf',
              type: 'application/pdf',
              size: 512000,
              uploadedDate: '2024-07-15',
              uploadedBy: 'Lab Tech',
              category: 'clinical'
            }
          ],
          notes: [
            {
              id: 'note-001',
              type: 'clinical',
              content: 'Patient meets all clinical criteria for laparoscopic cholecystectomy. Recurrent biliary colic with failed conservative management.',
              author: 'Dr. Patricia Adams',
              timestamp: '2024-07-16T09:30:00Z',
              isPrivate: false
            },
            {
              id: 'note-002',
              type: 'administrative',
              content: 'Authorization approved. Valid through 10/20/2024. Remind patient to confirm surgery date.',
              author: 'Sarah Wilson',
              timestamp: '2024-07-20T16:45:00Z',
              isPrivate: false
            }
          ]
        },
        {
          id: 'PA-2024-002',
          patientInfo: {
            name: 'Robert Martinez',
            mrn: 'MR456789',
            dob: '1968-11-22',
            phone: '(555) 987-6543',
            address: '456 Oak Ave, Kent, WA 98031'
          },
          payerInfo: {
            insurance: 'Medicare',
            policyNumber: 'MEDICARE123456',
            groupNumber: 'N/A',
            subscriberName: 'Robert Martinez',
            relationship: 'Self',
            effectiveDate: '2023-11-01'
          },
          procedureInfo: {
            cptCode: '29881',
            description: 'Arthroscopy, knee, surgical; with meniscectomy',
            icd10Code: 'M23.201',
            diagnosis: 'Derangement of medial meniscus, right knee',
            urgency: 'elective',
            requestedDate: '2024-09-10',
            estimatedLOS: 1,
            facility: 'Manoj Gurung, MD & Yayra Musabek, MD',
            department: 'Orthopedic Surgery'
          },
          providerInfo: {
            surgeonName: 'Dr. Lisa Thompson',
            surgeonNPI: '2345678901',
            specialty: 'Orthopedic Surgery',
            requestingPhysician: 'Dr. Mark Davis',
            requestingNPI: '3456789012'
          },
          clinicalInfo: {
            medicalHistory: ['Osteoarthritis', 'Hypertension', 'COPD'],
            currentMedications: ['Lisinopril 5mg', 'Albuterol inhaler', 'Ibuprofen 600mg'],
            allergies: ['Codeine'],
            labResults: ['CBC: WNL', 'PT/INR: 1.1', 'Urinalysis: WNL'],
            imagingResults: ['X-ray Right Knee: Severe joint space narrowing, osteophytes'],
            priorTreatments: ['Physical therapy', 'Steroid injections', 'NSAIDs'],
            clinicalNotes: 'Patient has severe osteoarthritis with failed conservative treatment. Significant functional impairment and pain affecting daily activities.'
          },
          authorization: {
            status: 'pending',
            authNumber: '',
            authorizedUnits: 0,
          },
          workflow: {
            currentStep: 4,
            steps: [
              {
                id: 1,
                name: 'Initial Request',
                description: 'Prior authorization request submitted',
                status: 'completed',
                completedDate: '2024-07-22',
                completedBy: 'Dr. Mark Davis',
                duration: 25
              },
              {
                id: 2,
                name: 'Insurance Verification',
                description: 'Verify patient insurance coverage and benefits',
                status: 'completed',
                completedDate: '2024-07-22',
                completedBy: 'Tom Johnson, Auth Specialist',
                duration: 20
              },
              {
                id: 3,
                name: 'Clinical Review',
                description: 'Review clinical documentation and medical necessity',
                status: 'completed',
                completedDate: '2024-07-23',
                completedBy: 'Dr. Patricia Adams, PA',
                duration: 60,
                notes: 'Additional documentation requested from surgeon regarding conservative treatment attempts.'
              },
              {
                id: 4,
                name: 'Additional Documentation',
                description: 'Gather additional clinical documentation',
                status: 'in_progress',
                assignedTo: 'Dr. Lisa Thompson',
                notes: 'Need documentation of 6 months conservative treatment including PT notes and injection records'
              },
              {
                id: 5,
                name: 'Payer Submission',
                description: 'Submit authorization request to insurance payer',
                status: 'pending'
              },
              {
                id: 6,
                name: 'Payer Review',
                description: 'Insurance payer reviews request',
                status: 'pending'
              },
              {
                id: 7,
                name: 'Authorization Decision',
                description: 'Final authorization decision',
                status: 'pending'
              },
              {
                id: 8,
                name: 'Provider Notification',
                description: 'Notify surgeon and scheduling team',
                status: 'pending'
              }
            ],
            assignedTo: 'Dr. Lisa Thompson',
            priority: 'medium',
            submittedDate: '2024-07-22',
            lastUpdated: '2024-07-23'
          },
          communications: [
            {
              id: 'comm-003',
              type: 'email',
              direction: 'outbound',
              timestamp: '2024-07-23T11:00:00Z',
              from: 'Dr. Patricia Adams',
              to: 'Dr. Lisa Thompson',
              subject: 'Additional Documentation Required - PA-2024-002',
              content: 'Please provide documentation of conservative treatment attempts including PT notes and injection records...'
            }
          ],
          attachments: [
            {
              id: 'att-003',
              name: 'Xray_Right_Knee_20240720.pdf',
              type: 'application/pdf',
              size: 1536000,
              uploadedDate: '2024-07-22',
              uploadedBy: 'Dr. Mark Davis',
              category: 'imaging'
            }
          ],
          notes: [
            {
              id: 'note-003',
              type: 'clinical',
              content: 'Patient meets clinical criteria for total knee replacement. However, need better documentation of conservative treatment duration.',
              author: 'Dr. Patricia Adams',
              timestamp: '2024-07-23T10:15:00Z',
              isPrivate: false
            }
          ]
        }
      ];
      
      setPriorAuths(mockPriorAuths);
      setSelectedAuth(mockPriorAuths[0]);
      setLoading(false);
    };

    loadMockData();
  }, []);

  const toggleStepExpansion = (stepId: number) => {
    setExpandedSteps(prev => 
      prev.includes(stepId) 
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  const checkAuthForIPO = (auth: SurgicalPriorAuth) => {
    if (!auth.procedureInfo.cptCode) return false;
    const result = checkMedicareInpatientOnly([auth.procedureInfo.cptCode]);
    return result.isInpatientOnly;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'modified': return 'bg-blue-100 text-blue-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStepStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'on_hold': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Patient Information */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <User className="w-5 h-5 mr-2 text-blue-600" />
          Patient Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.patientInfo.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">MRN</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.patientInfo.mrn}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.patientInfo.dob}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.patientInfo.phone}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.patientInfo.address}</p>
          </div>
        </div>
      </div>

      {/* Procedure Information */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <Stethoscope className="w-5 h-5 mr-2 text-blue-600" />
          Procedure Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">CPT Code</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.procedureInfo.cptCode}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.procedureInfo.description}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">ICD-10 Code</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.procedureInfo.icd10Code}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Diagnosis</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.procedureInfo.diagnosis}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Requested Date</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.procedureInfo.requestedDate}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Estimated LOS</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.procedureInfo.estimatedLOS} days</p>
          </div>
        </div>
      </div>

      {/* Medicare IPO Alert */}
      {ipoAlert && ipoAlert.isInpatientOnly && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3 flex-1">
              <h3 className="text-sm font-medium text-red-800">
                Medicare Inpatient Only List Alert
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>
                  This procedure is on the Medicare Inpatient Only List. Patient must be admitted as 
                  <strong> INPATIENT</strong> - observation status is not permitted.
                </p>
                <div className="mt-2">
                  <p className="font-medium">Matched Procedures:</p>
                  <ul className="mt-1 list-disc list-inside">
                    {ipoAlert.matchedProcedures.map((proc, index) => (
                      <li key={index}>
                        {proc.code}: {proc.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-3">
                <button
                  onClick={() => setActiveTab('clinical')}
                  className="text-sm text-red-600 hover:text-red-500 font-medium"
                >
                  View detailed IPO information in Clinical tab →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Authorization Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-blue-600" />
          Authorization Status
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <span className={`mt-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedAuth?.authorization.status || '')}`}>
              {selectedAuth?.authorization.status?.toUpperCase()}
            </span>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Authorization Number</label>
            <p className="mt-1 text-sm text-gray-900">{selectedAuth?.authorization.authNumber || 'Pending'}</p>
          </div>
          {selectedAuth?.authorization.approvedDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Approved Date</label>
              <p className="mt-1 text-sm text-gray-900">{selectedAuth.authorization.approvedDate}</p>
            </div>
          )}
          {selectedAuth?.authorization.expirationDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Expiration Date</label>
              <p className="mt-1 text-sm text-gray-900">{selectedAuth.authorization.expirationDate}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderClinicalTab = () => (
    <div className="space-y-6">
      {/* Clinical Information */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-blue-600" />
          Clinical Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Medical History</label>
            <ul className="text-sm text-gray-900 space-y-1">
              {selectedAuth?.clinicalInfo.medicalHistory.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Medications</label>
            <ul className="text-sm text-gray-900 space-y-1">
              {selectedAuth?.clinicalInfo.currentMedications.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
            <ul className="text-sm text-gray-900 space-y-1">
              {selectedAuth?.clinicalInfo.allergies.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Lab Results</label>
            <ul className="text-sm text-gray-900 space-y-1">
              {selectedAuth?.clinicalInfo.labResults.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Clinical Notes</label>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-900">{selectedAuth?.clinicalInfo.clinicalNotes}</p>
          </div>
        </div>
      </div>

      {/* Medicare Inpatient Only List Checker */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <MedicareIPOChecker 
          procedureCodes={selectedAuth?.procedureInfo.cptCode ? [selectedAuth.procedureInfo.cptCode] : []}
          onIPOAlert={(result: IPOCheckResult) => {
            // Handle IPO alert - could trigger workflow notifications
            setIPOAlert(result);
            if (result.isInpatientOnly) {
              console.log('Medicare IPO Alert:', result);
              // Could add notification or workflow step here
            }
          }}
          showSearch={false}
          className="w-full"
        />
      </div>

      {/* Attachments */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <Upload className="w-5 h-5 mr-2 text-blue-600" />
          Clinical Attachments
        </h3>
        <div className="space-y-3">
          {selectedAuth?.attachments.map((attachment) => (
            <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                  <p className="text-xs text-gray-500">
                    {attachment.category} • {(attachment.size / 1024).toFixed(1)} KB • {attachment.uploadedDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="text-blue-600 hover:text-blue-800">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="text-green-600 hover:text-green-800">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderWorkflowTab = () => (
    <div className="space-y-6">
      {/* Workflow Progress */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-blue-600" />
          Workflow Progress
        </h3>
        
        <div className="space-y-4">
          {selectedAuth?.workflow.steps.map((step, index) => (
            <div key={step.id} className="relative">
              {index < selectedAuth.workflow.steps.length - 1 && (
                <div className="absolute left-5 top-10 w-0.5 h-12 bg-gray-200"></div>
              )}
              
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  step.status === 'completed' ? 'bg-green-100 text-green-600' :
                  step.status === 'in_progress' ? 'bg-blue-100 text-blue-600' :
                  step.status === 'on_hold' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {step.status === 'completed' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : step.status === 'in_progress' ? (
                    <Clock className="w-5 h-5" />
                  ) : step.status === 'on_hold' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{step.name}</h4>
                      <p className="text-sm text-gray-500">{step.description}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStepStatusColor(step.status)}`}>
                        {step.status.replace('_', ' ').toUpperCase()}
                      </span>
                      <button 
                        onClick={() => toggleStepExpansion(step.id)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        {expandedSteps.includes(step.id) ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  {expandedSteps.includes(step.id) && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        {step.completedDate && (
                          <div>
                            <span className="font-medium text-gray-700">Completed:</span>
                            <span className="ml-2 text-gray-600">{step.completedDate}</span>
                          </div>
                        )}
                        {step.completedBy && (
                          <div>
                            <span className="font-medium text-gray-700">Completed By:</span>
                            <span className="ml-2 text-gray-600">{step.completedBy}</span>
                          </div>
                        )}
                        {step.assignedTo && (
                          <div>
                            <span className="font-medium text-gray-700">Assigned To:</span>
                            <span className="ml-2 text-gray-600">{step.assignedTo}</span>
                          </div>
                        )}
                        {step.duration && (
                          <div>
                            <span className="font-medium text-gray-700">Duration:</span>
                            <span className="ml-2 text-gray-600">{step.duration} minutes</span>
                          </div>
                        )}
                      </div>
                      {step.notes && (
                        <div className="mt-2">
                          <span className="font-medium text-gray-700">Notes:</span>
                          <p className="mt-1 text-gray-600">{step.notes}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCommunicationsTab = () => (
    <div className="space-y-6">
      {/* Communications Log */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
          Communications Log
        </h3>
        
        <div className="space-y-4">
          {selectedAuth?.communications.map((comm) => (
            <div key={comm.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    comm.type === 'phone' ? 'bg-blue-100 text-blue-800' :
                    comm.type === 'email' ? 'bg-green-100 text-green-800' :
                    comm.type === 'fax' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {comm.type.toUpperCase()}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    comm.direction === 'inbound' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {comm.direction.toUpperCase()}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{new Date(comm.timestamp).toLocaleString()}</span>
              </div>
              
              <div className="mb-2">
                <p className="text-sm"><strong>From:</strong> {comm.from}</p>
                <p className="text-sm"><strong>To:</strong> {comm.to}</p>
                <p className="text-sm"><strong>Subject:</strong> {comm.subject}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm text-gray-700">{comm.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderComprehensiveTab = () => (
    <div className="space-y-6">
      <ComprehensiveSurgicalPriorAuth
        patientData={{
          age: new Date().getFullYear() - new Date(selectedAuth?.patientInfo.dob || '1960-01-01').getFullYear(),
          sex: 'female',
          emergencyCase: selectedAuth?.procedureInfo.urgency === 'emergent',
          asa: 2,
          chf: selectedAuth?.clinicalInfo.medicalHistory.some(h => h.toLowerCase().includes('chf')) || false,
          copd: selectedAuth?.clinicalInfo.medicalHistory.some(h => h.toLowerCase().includes('copd')) || false,
          diabetes: selectedAuth?.clinicalInfo.medicalHistory.some(h => h.toLowerCase().includes('diabetes')) ? 'oral' : 'none',
          smoking: selectedAuth?.clinicalInfo.medicalHistory.some(h => h.toLowerCase().includes('smoking')) || false,
          hypertension: selectedAuth?.clinicalInfo.medicalHistory.some(h => h.toLowerCase().includes('hypertension')) || false,
          renalFailure: selectedAuth?.clinicalInfo.medicalHistory.some(h => h.toLowerCase().includes('renal')) || false
        }}
        procedureData={{
          cptCode: selectedAuth?.procedureInfo.cptCode || '',
          description: selectedAuth?.procedureInfo.description || '',
          woundClass: 'clean',
          approach: 'laparoscopic',
          anesthesia: 'general'
        }}
        onDecisionComplete={(decision) => {
          console.log('Prior auth decision:', decision);
        }}
        className="w-full"
      />
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Surgical Prior Authorization Workflow</h1>
        <p className="mt-2 text-gray-600">
          Comprehensive lifecycle management for inpatient surgical prior authorizations
        </p>
        
      {/* Workflow Steps */}
      <div className="mt-4 flex items-center space-x-8 text-sm">
        <div className="flex items-center space-x-2 relative group">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-medium">1</span>
          </div>
          <span className="text-gray-700">IPO Check</span>
          
          {/* Hover Tooltip */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg">
            <div className="font-semibold text-blue-300 mb-1">Goal:</div>
            <div className="mb-2">Verify Medicare Inpatient-Only compliance</div>
            <div className="font-semibold text-green-300 mb-1">Critical Task:</div>
            <div className="text-gray-300">Check if procedure requires inpatient status per CMS guidelines. Prevent observation status violations.</div>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
          </div>
        </div>
        <div className="flex items-center space-x-2 relative group">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-medium">2</span>
          </div>
          <button
            className="text-gray-700 underline hover:text-blue-600"
            onClick={() => setShowACSModal(true)}
            title="ACS Risk Assessment & LOS Estimate"
          >
            ACS Risk Assessment
          </button>
          
          {/* Hover Tooltip */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg">
            <div className="font-semibold text-blue-300 mb-1">Goal:</div>
            <div className="mb-2">Calculate surgical risk and estimate LOS</div>
            <div className="font-semibold text-green-300 mb-1">Critical Task:</div>
            <div className="text-gray-300">Use ACS risk calculator and AI-powered LOS estimation. Determine appropriate level of care.</div>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
          </div>
        </div>
        <div className="flex items-center space-x-2 relative group">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-medium">3</span>
          </div>
          <span className="text-gray-700">Rules Analysis</span>
          
          {/* Hover Tooltip */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg">
            <div className="font-semibold text-blue-300 mb-1">Goal:</div>
            <div className="mb-2">Apply payer-specific authorization rules</div>
            <div className="font-semibold text-green-300 mb-1">Critical Task:</div>
            <div className="text-gray-300">Review insurance guidelines, medical necessity criteria, and prior auth requirements.</div>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
          </div>
        </div>
        <div className="flex items-center space-x-2 relative group">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-medium">4</span>
          </div>
          <span className="text-gray-700">Final Decision</span>
          
          {/* Hover Tooltip */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg">
            <div className="font-semibold text-blue-300 mb-1">Goal:</div>
            <div className="mb-2">Make final authorization determination</div>
            <div className="font-semibold text-green-300 mb-1">Critical Task:</div>
            <div className="text-gray-300">Approve, deny, or modify authorization. Document medical necessity rationale and next steps.</div>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
          </div>
        </div>
      </div>
      {/* ACS Risk Assessment Modal/Panel */}
      {showACSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowACSModal(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-2">ACS Risk Assessment & LOS Estimate</h2>
            <div className="mb-4">
              <h3 className="text-md font-semibold mb-1">ACS Risk Assessment &amp; LOS Estimate (HIPAA Compliant)</h3>
              <div className="text-sm text-gray-700 bg-gray-50 rounded p-2">
                <div><strong>Name:</strong> [REDACTED]</div>
                <div><strong>DOB:</strong> [REDACTED]</div>
                <div><strong>Diagnosis:</strong> {selectedAuth?.procedureInfo.diagnosis}</div>
                <div><strong>Procedure:</strong> {selectedAuth?.procedureInfo.description}</div>
                <div><strong>Payer:</strong> {selectedAuth?.payerInfo.insurance || 'N/A'}</div>
                <div><strong>Comorbidities:</strong> {selectedAuth?.clinicalInfo.medicalHistory.join(', ')}</div>
              </div>
            </div>
            {/* Textarea for clinical info paste */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Paste Clinical Info (PHI will be removed automatically)</label>
              <textarea
                className="w-full min-h-[80px] max-h-[300px] resize-y border rounded p-2 mb-2"
                placeholder="Paste labs, notes, or clinical summary here"
                value={clinicalText}
                onChange={(e) => setClinicalText(e.target.value)}
              />
            </div>
            {/* LOS Calculator Integration */}
            {getLOSCalculatorPatient() && (
              <EstimatedLOSCalculator patient={getLOSCalculatorPatient()} />
            )}
          </div>
        </div>
      )}
      </div>

      {/* Prior Auth List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel - Prior Auth List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-900">Prior Authorizations</h2>
              <button 
                onClick={() => console.log('New auth form coming soon')}
                className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New
              </button>
            </div>
            
            <div className="space-y-3">
              {priorAuths.map((auth) => (
                <div
                  key={auth.id}
                  onClick={() => setSelectedAuth(auth)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedAuth?.id === auth.id ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{auth.id}</span>
                    <div className="flex items-center space-x-2">
                      {checkAuthForIPO(auth) && (
                        <div className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold" title="Medicare Inpatient Only List">
                          IPO
                        </div>
                      )}
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(auth.workflow.priority)}`}>
                        {auth.workflow.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{auth.patientInfo.name}</p>
                  <p className="text-xs text-gray-500">{auth.procedureInfo.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(auth.authorization.status)}`}>
                      {auth.authorization.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">
                      Step {auth.workflow.currentStep}/{auth.workflow.steps.length}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Selected Prior Auth Details */}
        <div className="lg:col-span-2">
          {selectedAuth && (
            <div className="bg-white rounded-lg border border-gray-200">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{selectedAuth.id}</h2>
                    <p className="text-sm text-gray-600">{selectedAuth.patientInfo.name} - {selectedAuth.procedureInfo.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(selectedAuth.authorization.status)}`}>
                      {selectedAuth.authorization.status.toUpperCase()}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {[
                    { 
                      id: 'overview', 
                      label: 'Overview', 
                      icon: <Eye className="w-4 h-4" />,
                      goal: 'Quick patient and procedure summary',
                      description: 'Review patient demographics, procedure details, authorization status, and Medicare IPO alerts'
                    },
                    { 
                      id: 'clinical', 
                      label: 'Clinical', 
                      icon: <FileText className="w-4 h-4" />,
                      goal: 'Comprehensive clinical documentation review',
                      description: 'Access medical history, medications, allergies, lab results, clinical notes, and supporting documentation'
                    },
                    { 
                      id: 'comprehensive', 
                      label: 'Prior Auth Workflow', 
                      icon: <Activity className="w-4 h-4" />,
                      goal: 'Complete comprehensive surgical prior authorization',
                      description: 'ACS risk calculator, medical necessity determination, financial impact analysis, and final authorization decision'
                    },
                    { 
                      id: 'workflow', 
                      label: 'Workflow', 
                      icon: <Activity className="w-4 h-4" />,
                      goal: 'Track authorization progress and next steps',
                      description: 'Monitor workflow steps, assignments, completion status, and review processing timeline'
                    },
                    { 
                      id: 'communications', 
                      label: 'Communications', 
                      icon: <MessageSquare className="w-4 h-4" />,
                      goal: 'Manage all authorization-related communications',
                      description: 'View phone calls, emails, faxes with providers, patients, and insurance. Document P2P outcomes'
                    },
                    { 
                      id: 'history', 
                      label: 'History', 
                      icon: <History className="w-4 h-4" />,
                      goal: 'Review complete authorization audit trail',
                      description: 'Access previous authorizations, appeal history, and related case documentation for trending'
                    }
                  ].map(tab => (
                    <div key={tab.id} className="relative group">
                      <button
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                          activeTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                        title={tab.goal}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                      
                      {/* Hover Tooltip */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-72 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg">
                        <div className="font-semibold text-blue-300 mb-1">Goal:</div>
                        <div className="mb-2">{tab.goal}</div>
                        <div className="font-semibold text-green-300 mb-1">Key Functions:</div>
                        <div className="text-gray-300">{tab.description}</div>
                        
                        {/* Arrow pointing up */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                      </div>
                    </div>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'overview' && renderOverviewTab()}
                {activeTab === 'clinical' && renderClinicalTab()}
                {activeTab === 'comprehensive' && renderComprehensiveTab()}
                {activeTab === 'workflow' && renderWorkflowTab()}
                {activeTab === 'communications' && renderCommunicationsTab()}
                {activeTab === 'history' && (
                  <div className="text-center py-8">
                    <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">History view coming soon...</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SurgicalPriorAuthWorkflow;
