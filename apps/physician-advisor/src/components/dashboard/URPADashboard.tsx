// Comprehensive UR-PA Dashboard with hospital workflow
// Place in src/components/dashboard/URPADashboard.tsx
import React, { useState } from 'react';
import { ClipboardList, Users, BarChart3, Activity, AlertCircle, CheckCircle } from 'lucide-react';

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'completed';
  count?: number;
}

const URPADashboard: React.FC = () => {
  const [activeWorkflow, setActiveWorkflow] = useState<string>('admission');

  const workflows = {
    continued_stay: [
      { id: 'short-ip-review', title: 'Short IP Stays Review', description: 'Review IP stays <2 days for appropriateness', status: 'active', count: 9 },
      { id: 'continued-stay-review', title: 'Continued Medical Stay Review', description: 'Assess ongoing medical necessity', status: 'active', count: 14 },
      { id: 'physician-intervention', title: 'Attending Physician Consultation', description: 'PA intervention when discharge criteria met', status: 'pending', count: 6 },
      { id: 'discharge-barriers', title: 'Discharge Barrier Assessment', description: 'Identify and resolve discharge obstacles', status: 'active', count: 8 }
    ],
    admission: [
      { id: 'adt-feed', title: 'ADT Feed Review', description: 'Monitor incoming admissions', status: 'active', count: 12 },
      { id: 'level-of-care', title: 'Level of Care Assessment', description: 'IP vs OBS determination', status: 'active', count: 8 },
      { id: 'physician-assignment', title: 'PA Assignment', description: 'Assign cases to Physician Advisors', status: 'pending', count: 5 },
      { id: 'criteria-review', title: 'InterQual/MCG Review', description: 'Clinical criteria assessment', status: 'pending', count: 3 }
    ],
    denial: [
      { id: 'cm-mart-review', title: 'CM Mart Denial Review', description: 'Payer denial assessment', status: 'active', count: 7 },
      { id: 'clinical-validation', title: 'Clinical Validation', description: 'Medical necessity review', status: 'active', count: 4 },
      { id: 'p2p-scheduling', title: 'P2P Scheduling', description: 'Peer-to-peer communication', status: 'pending', count: 2 },
      { id: 'appeal-preparation', title: 'Appeal Preparation', description: 'Documentation and letter generation', status: 'pending', count: 1 }
    ],
    observation: [
      { id: 'obs-monitoring', title: 'Observation Monitoring', description: 'Track OBS patients daily', status: 'active', count: 15 },
      { id: 'conversion-review', title: 'OBS to IP Conversion', description: 'Review upgrade criteria', status: 'active', count: 6 },
      { id: 'discharge-planning', title: 'Discharge Planning', description: 'Coordinate safe discharge', status: 'pending', count: 9 },
      { id: 'length-of-stay', title: 'LOS Management', description: 'Optimize patient flow', status: 'active', count: 11 }
    ]
  };

  const analyticsData = [
    { metric: 'Daily Admissions', value: '24', trend: '+8%', status: 'up' },
    { metric: 'OBS Rate', value: '19.3%', trend: '-2.1%', status: 'down' },
    { metric: 'Average LOS', value: '4.2 days', trend: '-0.3', status: 'down' },
    { metric: 'Denial Rate', value: '12.8%', trend: '+1.2%', status: 'up' },
    { metric: 'P2P Success', value: '76%', trend: '+5%', status: 'up' },
    { metric: 'Appeal Overturn', value: '68%', trend: '+3%', status: 'up' }
  ];

  const observationPatients = [
    { fin: 'KH123456', name: 'Patient A', los: '2 days', diagnosis: 'Chest Pain', pa: 'Dr. Musabek', status: 'Monitor' },
    { fin: 'KH123457', name: 'Patient B', los: '1 day', diagnosis: 'Syncope', pa: 'Dr. Musabek', status: 'Consider IP' },
    { fin: 'KH123458', name: 'Patient C', los: '3 days', diagnosis: 'Heart Failure', pa: 'Dr. Musabek', status: 'Discharge Plan' }
  ];

  const shortStayReviews = [
    { fin: 'KH789012', name: 'Patient D', los: '1 day', diagnosis: 'Pneumonia', attending: 'Dr. Smith', status: 'Needs Review', issue: 'Short stay IP - consider OBS level' },
    { fin: 'KH789013', name: 'Patient E', los: '4 days', diagnosis: 'UTI', attending: 'Dr. Johnson', status: 'PA Intervention', issue: 'Meets discharge criteria - attending disagrees' },
    { fin: 'KH789014', name: 'Patient F', los: '6 days', diagnosis: 'COPD', attending: 'Dr. Brown', status: 'Continued Stay', issue: 'Ongoing medical necessity review' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 space-y-6">
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-slate-900">UR-PA Dashboard</h1>
          <div className="text-lg font-medium text-slate-700">Manoj Gurung, MD & Yayra Musabek, MD | {new Date().toLocaleDateString()}</div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {analyticsData.map((item, idx) => (
          <div key={idx} className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-slate-700 uppercase tracking-wider">{item.metric}</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{item.value}</p>
              </div>
              <div className={`flex items-center text-lg font-bold px-3 py-1 rounded-xl ${
                item.status === 'up' 
                  ? 'text-green-700 bg-green-100' 
                  : 'text-red-700 bg-red-100'
              }`}>
                {item.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Observation Patients Daily Review */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
        <div className="px-6 py-4 border-b border-slate-200/70">
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <Users className="mr-3" size={22} />
            Observation Patients Daily Review
          </h2>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-slate-50/80 border-b-2 border-slate-200">
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">FIN</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Patient</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">LOS</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Diagnosis</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">PA</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {observationPatients.map((patient, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-mono text-sm font-bold text-slate-900">{patient.fin}</td>
                    <td className="py-4 px-4 text-sm font-semibold text-slate-900">{patient.name}</td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700">{patient.los}</td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700">{patient.diagnosis}</td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700">{patient.pa}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full ${
                        patient.status === 'Monitor' ? 'bg-blue-100 text-blue-800' :
                        patient.status === 'Consider IP' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Short IP Stays & Continued Stay Reviews */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
        <div className="px-6 py-4 border-b border-slate-200/70">
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <AlertCircle className="mr-3" size={22} />
            Short IP Stays & Continued Stay Reviews
          </h2>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-slate-50/80 border-b-2 border-slate-200">
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">FIN</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Patient</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">LOS</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Diagnosis</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Attending</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Issue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shortStayReviews.map((patient, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-mono text-sm font-bold text-slate-900">{patient.fin}</td>
                    <td className="py-4 px-4 text-sm font-semibold text-slate-900">{patient.name}</td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700">{patient.los}</td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700">{patient.diagnosis}</td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700">{patient.attending}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full ${
                        patient.status === 'Needs Review' ? 'bg-yellow-100 text-yellow-800' :
                        patient.status === 'PA Intervention' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-slate-700 max-w-xs">
                      <span className="line-clamp-2">{patient.issue}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Workflow Management */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
        <div className="px-6 py-4 border-b border-slate-200/70">
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <Activity className="mr-3" size={22} />
            UR-CM Workflow Management
          </h2>
          <div className="flex space-x-4 mt-4">
            {Object.keys(workflows).map((workflow) => (
              <button
                key={workflow}
                onClick={() => setActiveWorkflow(workflow)}
                className={`px-6 py-2 rounded-xl font-semibold capitalize transition-all duration-200 ${
                  activeWorkflow === workflow 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'bg-slate-100/70 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {workflow} Workflow
              </button>
            ))}
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflows[activeWorkflow as keyof typeof workflows].map((step) => (
              <div key={step.id} className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 transition-all hover:shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-slate-900">{step.title}</h3>
                  {step.status === 'completed' ? (
                    <CheckCircle className="text-green-600" size={18} />
                  ) : step.status === 'active' ? (
                    <Activity className="text-blue-600" size={18} />
                  ) : (
                    <AlertCircle className="text-amber-600" size={18} />
                  )}
                </div>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">{step.description}</p>
                {step.count && (
                  <div className="text-lg font-bold text-blue-700">{step.count}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hospital Throughput Analytics */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
        <div className="px-6 py-4 border-b border-slate-200/70">
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <BarChart3 className="mr-3" size={22} />
            Hospital Throughput Analytics
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-6">
              <div className="text-4xl font-bold text-blue-700">92%</div>
              <div className="text-sm font-semibold text-slate-700 mt-2">Bed Occupancy</div>
            </div>
            <div className="text-center bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl p-6">
              <div className="text-4xl font-bold text-green-700">4.2</div>
              <div className="text-sm font-semibold text-slate-700 mt-2">Avg LOS (days)</div>
            </div>
            <div className="text-center bg-gradient-to-br from-amber-50 to-orange-100/50 rounded-xl p-6">
              <div className="text-4xl font-bold text-orange-700">18</div>
              <div className="text-sm font-semibold text-slate-700 mt-2">ED Boarders</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default URPADashboard;
