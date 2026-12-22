'use client';

import { Patient, ClinicalCriteria } from '@/types';
import { format } from 'date-fns';

interface PatientSnapshotProps {
  patient: Patient;
  clinicalCriteria?: ClinicalCriteria;
}

export function PatientSnapshot({ patient, clinicalCriteria }: PatientSnapshotProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Patient Snapshot</h3>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            patient.billingClass === 'IP' ? 'bg-blue-100 text-blue-800' :
            patient.billingClass === 'OBS' ? 'bg-orange-100 text-orange-800' :
            patient.currentStatus === 'DISCHARGED' ? 'bg-gray-100 text-gray-800' :
            'bg-green-100 text-green-800'
          }`}>
            {patient.currentStatus === 'DISCHARGED' ? 'DISCHARGED' : 
             patient.billingClass === 'IP' ? 'INPATIENT' :
             patient.billingClass === 'OBS' ? 'OBSERVATION' :
             patient.currentStatus}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Patient Information */}
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Patient Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium">{patient.firstName} {patient.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">DOB:</span>
                <span>{format(patient.dateOfBirth, 'yyyy-MM-dd')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">FIN:</span>
                <span className="font-mono">{patient.fin}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">MRN:</span>
                <span className="font-mono">{patient.mrn}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">Admission Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Admit Date:</span>
                <span>{format(patient.admissionDate, 'yyyy-MM-dd')}</span>
              </div>
              {patient.dischargeDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Discharge Date:</span>
                  <span>{format(patient.dischargeDate, 'yyyy-MM-dd')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Billing Class:</span>
                <span className={`font-medium px-2 py-1 text-xs rounded ${
                  patient.billingClass === 'IP' ? 'bg-blue-100 text-blue-800' :
                  patient.billingClass === 'OBS' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {patient.billingClass === 'IP' ? 'Inpatient' :
                   patient.billingClass === 'OBS' ? 'Observation' :
                   patient.billingClass}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">LOS:</span>
                <span>{patient.lengthOfStay} days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Information */}
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Clinical Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Insurance:</span>
                <span>{patient.insurance}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Attending:</span>
                <span>{patient.attendingPhysician}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Room:</span>
                <span>{patient.room || 'N/A'}</span>
              </div>
              {patient.isReadmission && (
                <div className="flex justify-between">
                  <span className="text-gray-600">30d Readmit:</span>
                  <span className="text-orange-600 font-medium">Yes</span>
                </div>
              )}
            </div>
          </div>

          {clinicalCriteria && (
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Clinical Criteria</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">{clinicalCriteria.system} Status:</span>
                  <span className={`font-medium ${
                    clinicalCriteria.status === 'MET' ? 'text-green-600' :
                    clinicalCriteria.status === 'NOT_MET' ? 'text-red-600' :
                    'text-yellow-600'
                  }`}>
                    {clinicalCriteria.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Diagnosis:</span>
                  <span>{clinicalCriteria.diagnosis}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Diagnoses */}
      {patient.diagnoses && patient.diagnoses.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-900 mb-3">Diagnoses</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {patient.diagnoses.map((diagnosis, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{diagnosis.type}</span>
                  <span className="text-xs text-gray-500">{diagnosis.drgCode}</span>
                </div>
                <p className="text-sm text-gray-700">{diagnosis.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payer Flags */}
      {patient.payerFlags && patient.payerFlags.length > 0 && (
        <div className="mt-4">
          <h4 className="font-medium text-gray-900 mb-2">Payer Flags</h4>
          <div className="flex flex-wrap gap-2">
            {patient.payerFlags.map((flag, index) => (
              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                {flag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
