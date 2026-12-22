'use client';

import { useState } from 'react';
import { uploadAllDataToFirebase } from '@/utils/uploadToFirebase';
import { uploadSampleDataToFirebase } from '@/utils/uploadSampleData';
import { uploadHospital2024Data } from '@/utils/uploadHospitalYearData';
// import SurgicalPriorAuthTester from '@/components/surgery/SurgicalPriorAuthTester';

interface UploadResult {
  success: boolean;
  message: string;
  counts?: Record<string, number | undefined>;
  error?: string | unknown;
}

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  // const [activeTab, setActiveTab] = useState<'data' | 'surgical'>('data');

  const handleUploadSampleData = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const uploadResult = await uploadSampleDataToFirebase();
      setResult(uploadResult);
    } catch (error) {
      setResult({ 
        success: false, 
        message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUploadRealLifeCases = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const uploadResult = await uploadAllDataToFirebase();
      setResult(uploadResult);
    } catch (error) {
      setResult({ 
        success: false, 
        message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUploadHospitalYearData = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const uploadResult = await uploadHospital2024Data();
      setResult(uploadResult);
    } catch (error) {
      setResult({ 
        success: false, 
        message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Panel - Firebase Data Upload</h1>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Hospital Sample Data</h2>
            <p className="text-gray-600 mb-6">
              Upload comprehensive sample data for Hospital UR-PA system including:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>4 Sample Patients:</strong> GT, RH, RI, MG with realistic medical data</li>
              <li><strong>4 Sample Tasks:</strong> Status denials, readmission reviews, level of care assessments</li>
              <li><strong>5 P2P Activity Logs:</strong> Last 48 hours of P2P activities with outcomes</li>
              <li><strong>Sample PA Notes:</strong> Physician advisor documentation with templates</li>
              <li><strong>Clinical Criteria:</strong> InterQual assessments and documentation</li>
              <li><strong>Sample Users:</strong> Dr. Manoj Gurung, Dr. Yayra Musabek, UR staff</li>
            </ul>
            
            <button
              onClick={handleUploadSampleData}
              disabled={loading}
              className={`px-6 py-3 rounded-lg font-medium transition-all mr-4 ${
                loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {loading ? 'Uploading...' : 'Upload Sample Data to Firebase'}
            </button>
          </div>

          <div className="mb-8 pt-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Real-Life PA Cases</h2>
            <p className="text-gray-600 mb-6">
              Upload realistic PA advisor cases to Firebase including:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Case 1:</strong> Level of Care Review - 83-year-old with pneumonia, COPD, and CHF</li>
              <li><strong>Case 2:</strong> Continued Stay Review - Post-op cholecystectomy with ileus</li>
              <li><strong>Case 3:</strong> Appeals & Denial Review - CHF readmission denied by UHC</li>
              <li><strong>Case 4:</strong> Provider Liability Review - Delayed discharge post-appendectomy</li>
              <li><strong>Case 5:</strong> P2P Review - AKI with sepsis, complex case with nephrology</li>
            </ul>
          </div>

          <div className="mb-8">
            <button
              onClick={handleUploadRealLifeCases}
              disabled={loading}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {loading ? 'Uploading...' : 'Upload Real-Life Cases to Firebase'}
            </button>
          </div>

          <div className="mb-8 pt-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Hospital Year Data - 2024</h2>
            <p className="text-gray-600 mb-6">
              Upload comprehensive 1-year hospital data for a 250-bed facility including:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>~18,750 Patients:</strong> Full year of admissions with realistic seasonal variations</li>
              <li><strong>~2,250 Tasks:</strong> Denial reviews, level of care assessments, P2P requests</li>
              <li><strong>~1,000 P2P Logs:</strong> Peer-to-peer activity logs with outcomes</li>
              <li><strong>~1,900 PA Notes:</strong> Physician advisor documentation</li>
              <li><strong>~2,250 Clinical Criteria:</strong> InterQual/MCG assessments</li>
              <li><strong>Key Metrics:</strong> Observation Rate ≤18%, Denial Rate ~12%, P2P Success ~42%</li>
            </ul>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <h3 className="font-medium text-blue-900 mb-2">Target Metrics for 2024:</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div>
                  <div className="font-medium text-blue-800">Observation Rate</div>
                  <div className="text-blue-600">≤18%</div>
                </div>
                <div>
                  <div className="font-medium text-blue-800">Denial Rate</div>
                  <div className="text-blue-600">~12%</div>
                </div>
                <div>
                  <div className="font-medium text-blue-800">P2P Success</div>
                  <div className="text-blue-600">≥42%</div>
                </div>
                <div>
                  <div className="font-medium text-blue-800">LOS/GmLOS</div>
                  <div className="text-blue-600">≤1.05</div>
                </div>
                <div>
                  <div className="font-medium text-blue-800">Case Mix Index</div>
                  <div className="text-blue-600">~1.32</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleUploadHospitalYearData}
              disabled={loading}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {loading ? 'Uploading...' : 'Upload 2024 Hospital Year Data'}
            </button>
          </div>

          {result && (
            <div className={`p-4 rounded-lg ${
              result.success 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <div className={`font-medium ${
                result.success ? 'text-green-800' : 'text-red-800'
              }`}>
                {result.success ? '✅ Success!' : '❌ Error'}
              </div>
              <div className={`text-sm ${
                result.success ? 'text-green-600' : 'text-red-600'
              }`}>
                {result.message}
              </div>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Case Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Level of Care Review</h4>
                <p className="text-sm text-blue-700">Eleanor Rodriguez, 83F - Pneumonia with COPD/CHF comorbidities</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-medium text-orange-900 mb-2">Continued Stay Review</h4>
                <p className="text-sm text-orange-700">Robert Chen, 66M - Post-op cholecystectomy with ileus</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-medium text-red-900 mb-2">Appeals & Denial</h4>
                <p className="text-sm text-red-700">Maria Santos, 59F - CHF readmission denied by UHC</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-900 mb-2">Provider Liability</h4>
                <p className="text-sm text-yellow-700">James Wilson, 52M - Delayed discharge post-appendectomy</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-medium text-purple-900 mb-2">P2P Review</h4>
                <p className="text-sm text-purple-700">Dorothy Johnson, 86F - AKI with sepsis, complex case</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
