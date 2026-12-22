// UR Task Generation Workflow System
// Place in src/components/tasks/URTaskGenerationWorkflow.tsx
import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  FileText, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  Calendar,
  Users,
  Stethoscope,
  Building2,
  Target,
  TrendingUp
} from 'lucide-react';

interface Task {
  id: string;
  type: 'ed_entry' | 'continued_stay' | 'denials' | 'surgery';
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'active' | 'completed' | 'overdue';
  patient: {
    fin: string;
    name: string;
    mrn: string;
    room?: string;
  };
  details: {
    admissionDate: string;
    los: string;
    diagnosis: string;
    attending: string;
    payer: string;
  };
  workflow: {
    step: string;
    deadline?: string;
    assignedTo?: string;
    notes?: string;
  };
  metrics?: {
    screeningResult?: string;
    criteria?: string;
    outcome?: string;
  };
}

const URTaskGenerationWorkflow: React.FC = () => {
  const [activeWorkflow, setActiveWorkflow] = useState<string>('ed_entry');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [metrics, setMetrics] = useState({
    dailyReviews: 0,
    denialOverturn: 68,
    appealSubmission: 85,
    completionRate: 92
  });

  // Mock task data based on workflow specifications
  const workflowTasks = {
    ed_entry: [
      {
        id: 'ed001',
        type: 'ed_entry' as const,
        priority: 'high' as const,
        status: 'pending' as const,
        patient: { fin: 'KH890123', name: 'Sarah Johnson', mrn: 'MR445566', room: 'ED-12' },
        details: {
          admissionDate: '2025-08-15 08:30',
          los: '0 days',
          diagnosis: 'Chest Pain - Rule out MI',
          attending: 'Dr. Martinez',
          payer: 'Medicare'
        },
        workflow: {
          step: 'OBS Order - MCG Screening Required',
          deadline: '2025-08-15 12:00',
          assignedTo: 'UR Team',
          notes: 'Auto-run IQ/MCG screen for new OBS order'
        },
        metrics: {
          screeningResult: 'Pending',
          criteria: 'Borderline Case'
        }
      },
      {
        id: 'ed002',
        type: 'ed_entry' as const,
        priority: 'medium' as const,
        status: 'active' as const,
        patient: { fin: 'KH890124', name: 'Michael Chen', mrn: 'MR445567', room: 'ED-8' },
        details: {
          admissionDate: '2025-08-15 09:15',
          los: '0 days',
          diagnosis: 'Syncope',
          attending: 'Dr. Williams',
          payer: 'Commercial'
        },
        workflow: {
          step: 'IP Classification Review',
          deadline: '2025-08-15 13:00',
          assignedTo: 'UR Nurse',
          notes: 'Clinical borderline case - prioritize for review'
        },
        metrics: {
          screeningResult: 'In Progress',
          criteria: 'IP vs OBS Determination'
        }
      }
    ],
    continued_stay: [
      {
        id: 'cs001',
        type: 'continued_stay' as const,
        priority: 'high' as const,
        status: 'overdue' as const,
        patient: { fin: 'KH567890', name: 'Eleanor Davis', mrn: 'MR778899', room: '3C-15' },
        details: {
          admissionDate: '2025-08-13 14:20',
          los: '2 days',
          diagnosis: 'Pneumonia',
          attending: 'Dr. Thompson',
          payer: 'Medicare'
        },
        workflow: {
          step: 'OBS Red - Conversion Review',
          deadline: '2025-08-15 10:00',
          assignedTo: 'PA Team',
          notes: 'Goal: Convert to IP if criteria met - OVERDUE'
        },
        metrics: {
          screeningResult: 'Red Flag',
          criteria: 'OBS > 48hrs'
        }
      },
      {
        id: 'cs002',
        type: 'continued_stay' as const,
        priority: 'medium' as const,
        status: 'pending' as const,
        patient: { fin: 'KH567891', name: 'Robert Wilson', mrn: 'MR778900', room: '4A-22' },
        details: {
          admissionDate: '2025-08-14 16:45',
          los: '1 day',
          diagnosis: 'COPD Exacerbation',
          attending: 'Dr. Garcia',
          payer: 'Medicare'
        },
        workflow: {
          step: 'IP Day 1 Yellow Review',
          deadline: '2025-08-15 16:00',
          assignedTo: 'UR Team',
          notes: 'Monitor for continued medical necessity'
        },
        metrics: {
          screeningResult: 'Yellow Alert',
          criteria: 'Day 1 IP Review'
        }
      },
      {
        id: 'cs003',
        type: 'continued_stay' as const,
        priority: 'high' as const,
        status: 'active' as const,
        patient: { fin: 'KH567892', name: 'Janet Miller', mrn: 'MR778901', room: '2B-08' },
        details: {
          admissionDate: '2025-08-12 11:30',
          los: '3 days',
          diagnosis: 'Heart Failure',
          attending: 'Dr. Rodriguez',
          payer: 'Medicare'
        },
        workflow: {
          step: 'Imminent Discharge - 2MN Check',
          deadline: '2025-08-15 14:00',
          assignedTo: 'UR Nurse',
          notes: 'Ensure 2-midnight rule compliance or Code 44 application'
        },
        metrics: {
          screeningResult: 'Discharge Planning',
          criteria: '2-Midnight Rule'
        }
      }
    ],
    denials: [
      {
        id: 'den001',
        type: 'denials' as const,
        priority: 'high' as const,
        status: 'pending' as const,
        patient: { fin: 'KH334455', name: 'Patricia Brown', mrn: 'MR112233', room: 'Discharged' },
        details: {
          admissionDate: '2025-08-10 09:00',
          los: '4 days',
          diagnosis: 'Sepsis',
          attending: 'Dr. Anderson',
          payer: 'Aetna'
        },
        workflow: {
          step: 'Initial Denial Review',
          deadline: '2025-08-20 17:00',
          assignedTo: 'Appeals Team',
          notes: 'LOC Denial - EDI received, create denial record'
        },
        metrics: {
          screeningResult: 'Denial Received',
          criteria: 'Level of Care'
        }
      },
      {
        id: 'den002',
        type: 'denials' as const,
        priority: 'medium' as const,
        status: 'active' as const,
        patient: { fin: 'KH334456', name: 'David Lee', mrn: 'MR112234', room: 'Discharged' },
        details: {
          admissionDate: '2025-08-08 15:30',
          los: '3 days',
          diagnosis: 'Chest Pain',
          attending: 'Dr. Kim',
          payer: 'UHC'
        },
        workflow: {
          step: 'P2P Scheduled',
          deadline: '2025-08-18 16:00',
          assignedTo: 'Dr. Musabek',
          notes: 'Route to PA - P2P with medical director scheduled'
        },
        metrics: {
          screeningResult: 'P2P Required',
          criteria: 'Medical Necessity'
        }
      }
    ],
    surgery: [
      {
        id: 'sur001',
        type: 'surgery' as const,
        priority: 'high' as const,
        status: 'pending' as const,
        patient: { fin: 'KH998877', name: 'Linda Taylor', mrn: 'MR556677', room: 'Pre-Op' },
        details: {
          admissionDate: '2025-08-15 06:00',
          los: '0 days',
          diagnosis: 'Gallbladder - Laparoscopic Cholecystectomy',
          attending: 'Dr. Patel',
          payer: 'Medicare'
        },
        workflow: {
          step: 'Pre-Op Authorization Verification',
          deadline: '2025-08-15 11:00',
          assignedTo: 'UR Team',
          notes: 'Verify auth present, status matches (IP vs OBS)'
        },
        metrics: {
          screeningResult: 'Auth Verification',
          criteria: 'Medicare IP List'
        }
      },
      {
        id: 'sur002',
        type: 'surgery' as const,
        priority: 'medium' as const,
        status: 'active' as const,
        patient: { fin: 'KH998878', name: 'James White', mrn: 'MR556678', room: 'OR-3' },
        details: {
          admissionDate: '2025-08-15 07:30',
          los: '0 days',
          diagnosis: 'Hernia Repair',
          attending: 'Dr. Johnson',
          payer: 'Commercial'
        },
        workflow: {
          step: 'OBS Expected LOS > 2MN Risk',
          deadline: '2025-08-15 15:00',
          assignedTo: 'PA Team',
          notes: 'OBS surgical case - assess for status upgrade consideration'
        },
        metrics: {
          screeningResult: 'Risk Assessment',
          criteria: 'Expected LOS > 2MN'
        }
      }
    ]
  };

  const workflowConfig = {
    ed_entry: {
      title: 'ED Point of Entry Review',
      description: 'New admissions screening and classification',
      color: 'blue',
      icon: Building2,
      goals: ['Correct status assignment (OBS vs IP)', 'Auto-run IQ/MCG screening', 'Prioritize borderline cases']
    },
    continued_stay: {
      title: 'Continued Stay Reviews',
      description: 'Daily blitz review and ongoing assessments',
      color: 'orange',
      icon: Clock,
      goals: ['OBS Red conversion', 'IP Day 1 monitoring', '2-midnight rule compliance']
    },
    denials: {
      title: 'Denials Workflow',
      description: 'Appeals and denial management',
      color: 'red',
      icon: XCircle,
      goals: ['Track denial overturns', 'P2P coordination', 'Appeal submissions']
    },
    surgery: {
      title: 'Surgery Point of Entry',
      description: 'Pre/post-op authorization and review',
      color: 'purple',
      icon: Stethoscope,
      goals: ['Authorization verification', 'Status matching', 'CPT post-op review']
    }
  };

  useEffect(() => {
    setTasks(workflowTasks[activeWorkflow as keyof typeof workflowTasks] || []);
  }, [activeWorkflow]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'bg-red-500 text-white';
      case 'active': return 'bg-blue-500 text-white';
      case 'completed': return 'bg-green-500 text-white';
      case 'pending': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'overdue': return <XCircle size={16} />;
      case 'active': return <Activity size={16} />;
      case 'completed': return <CheckCircle2 size={16} />;
      case 'pending': return <Clock size={16} />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 space-y-6">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">UR Task Generation Workflow</h1>
            <p className="text-slate-600 mt-2">Automated task assignment and workflow management system</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-medium text-slate-700">Manoj Gurung, MD & Yayra Musabek, MD</div>
            <div className="text-sm text-slate-500">{new Date().toLocaleDateString()}</div>
          </div>
        </div>
      </div>

      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-700 uppercase tracking-wider">Daily Reviews</p>
              <p className="text-3xl font-bold text-blue-700 mt-2">{metrics.dailyReviews}</p>
            </div>
            <Target className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-700 uppercase tracking-wider">Denial Overturn</p>
              <p className="text-3xl font-bold text-green-700 mt-2">{metrics.denialOverturn}%</p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </div>
        </div>
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-700 uppercase tracking-wider">Appeal Submission</p>
              <p className="text-3xl font-bold text-orange-700 mt-2">{metrics.appealSubmission}%</p>
            </div>
            <FileText className="text-orange-600" size={24} />
          </div>
        </div>
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-700 uppercase tracking-wider">Completion Rate</p>
              <p className="text-3xl font-bold text-purple-700 mt-2">{metrics.completionRate}%</p>
            </div>
            <CheckCircle2 className="text-purple-600" size={24} />
          </div>
        </div>
      </div>

      {/* Workflow Selector */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Workflow Selection</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(workflowConfig).map(([key, config]) => {
            const IconComponent = config.icon;
            const isActive = activeWorkflow === key;
            return (
              <button
                key={key}
                onClick={() => setActiveWorkflow(key)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  isActive 
                    ? 'border-blue-500 bg-blue-50 shadow-lg' 
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center mb-2">
                  <IconComponent 
                    size={20} 
                    className={isActive ? 'text-blue-600' : 'text-gray-600'} 
                  />
                  <span className={`ml-2 font-bold ${
                    isActive ? 'text-blue-900' : 'text-slate-700'
                  }`}>
                    {config.title}
                  </span>
                </div>
                <p className={`text-sm ${
                  isActive ? 'text-blue-700' : 'text-slate-600'
                }`}>
                  {config.description}
                </p>
                <div className="mt-3">
                  {config.goals.map((goal, idx) => (
                    <div key={idx} className={`text-xs ${
                      isActive ? 'text-blue-600' : 'text-slate-500'
                    } mb-1`}>
                      • {goal}
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Task List */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
        <div className="px-6 py-4 border-b border-slate-200/70">
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <FileText className="mr-3" size={22} />
            {workflowConfig[activeWorkflow as keyof typeof workflowConfig]?.title} - Active Tasks
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="bg-slate-50/70 rounded-xl p-6 border border-slate-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(task.status)}`}>
                      {getStatusIcon(task.status)}
                      <span className="ml-1">{task.status.toUpperCase()}</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-900">{task.patient.fin}</div>
                    <div className="text-xs text-slate-600">{task.patient.room}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Patient Info */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Patient Information</h4>
                    <div className="space-y-1 text-sm">
                      <div><span className="font-medium">Name:</span> {task.patient.name}</div>
                      <div><span className="font-medium">MRN:</span> {task.patient.mrn}</div>
                      <div><span className="font-medium">LOS:</span> {task.details.los}</div>
                      <div><span className="font-medium">Diagnosis:</span> {task.details.diagnosis}</div>
                      <div><span className="font-medium">Attending:</span> {task.details.attending}</div>
                      <div><span className="font-medium">Payer:</span> {task.details.payer}</div>
                    </div>
                  </div>

                  {/* Workflow Details */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Workflow Status</h4>
                    <div className="space-y-1 text-sm">
                      <div><span className="font-medium">Step:</span> {task.workflow.step}</div>
                      <div><span className="font-medium">Deadline:</span> {task.workflow.deadline}</div>
                      <div><span className="font-medium">Assigned:</span> {task.workflow.assignedTo}</div>
                      {task.metrics && (
                        <>
                          <div><span className="font-medium">Screen Result:</span> {task.metrics.screeningResult}</div>
                          <div><span className="font-medium">Criteria:</span> {task.metrics.criteria}</div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Notes & Actions */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Notes & Actions</h4>
                    <div className="text-sm text-slate-700 mb-3">{task.workflow.notes}</div>
                    <div className="space-y-2">
                      <button className="w-full bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Review Case
                      </button>
                      <button className="w-full bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg hover:bg-slate-300 transition-colors">
                        Update Status
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default URTaskGenerationWorkflow;
