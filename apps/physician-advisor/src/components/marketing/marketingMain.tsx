'use client';

import React from 'react';
import { EpicCanvaGraphics } from './EpicCanvaGraphics';
import { useSMART } from '@/contexts/SMARTContext';
import { Shield, Activity, Users, BarChart3 } from 'lucide-react';

function HospitalClinicalMetrics() {
  const { practitioner, patient, isEpicEnvironment } = useSMART();

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* SMART on FHIR Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-blue-400" />
            <div>
              <h1 className="text-2xl font-bold text-white">UR-PA SMART on FHIR Dashboard</h1>
              <p className="text-blue-200">Integrated with Epic EMR</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${isEpicEnvironment ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
              }`}>
              <div className={`w-2 h-2 rounded-full ${isEpicEnvironment ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
              <span>{isEpicEnvironment ? 'Epic Connected' : 'Demo Mode'}</span>
            </div>
          </div>
        </div>

        {practitioner && (
          <div className="bg-white/10 rounded-lg p-4 mb-4">
            <p className="text-white">
              <strong>Provider:</strong> {practitioner.name[0]?.prefix?.[0]} {practitioner.name[0]?.given[0]} {practitioner.name[0]?.family}
            </p>
            {patient && (
              <p className="text-blue-200">
                <strong>Patient Context:</strong> {patient.name[0]?.given.join(' ')} {patient.name[0]?.family}
              </p>
            )}
          </div>
        )}
      </div>

      <h1 className="text-3xl font-bold text-center text-gray-900">📊 Hospital Clinical Metrics</h1>

      {/* Clinical Quality */}
      <section>
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-800">🏥 Clinical Quality</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Sepsis Mortality ↓ – Focus of QI teams</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">30-day Readmissions ↓ – BCBS overturns: 53%</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">HACs / PSI-90 ↓ – Falls, pressure ulcers</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Mortality Index (O/E) ~1.0 – Risk-adjusted</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">CDI-Driven CMI Uplift +2–4% – Steady baseline 1.43</li>
        </ul>
      </section>

      {/* Utilization Efficiency */}
      <section>
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-800">💊 Utilization Efficiency</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Observation Rate 20–24.3% – Target &lt;23%</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Medicare 1-Day Stays ~30/month – Code 44 ↑</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">GmLOS Index ↑1.8% – ALOS flat → win</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Avoidable Delay Days ↓14.6% – UHC, psych beds</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">ED to IP Conversion Time – Throughput opportunity</li>
        </ul>
      </section>

      {/* Financial Performance */}
      <section>
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-800">💵 Financial Performance</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Patient Class Savings $3.6M YTD – Target $2.1M</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Denials (UHC) = 45% – 31 overturned, 98 pending</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">P2P Overturn Rate ↑ to 44% – from 27%</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">CMI Stability ~1.43 – Despite rising GmLOS</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">CDI Revenue Impact $1.75M YTD – Over target</li>
        </ul>
      </section>

      {/* Physician Metrics */}
      <section>
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-800">👩‍⚕️ Physician Metrics</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">CDI Query Response &gt;95% – Compliance benchmark</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Admission IP vs OBS – Epic SmartPhrase build</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Discharge Readiness – Blitz RED/YELLOW/GREEN</li>
        </ul>
      </section>

      {/* Patient Experience */}
      <section>
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-800">❤️ Patient Experience</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">HCAHPS (MD Comm) ↑ – System-wide priority</li>
          <li className="border p-4 rounded-2xl shadow bg-white text-gray-700">Discharge Planning Satisfaction ↑ – CM/UR impact</li>
        </ul>
      </section>

      {/* Epic Canva Graphics Studio */}
      <section className="mt-12">
        <EpicCanvaGraphics />
      </section>
    </div>
  );
}

export { HospitalClinicalMetrics };
export default HospitalClinicalMetrics;