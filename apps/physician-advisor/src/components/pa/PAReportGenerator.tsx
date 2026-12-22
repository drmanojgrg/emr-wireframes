import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Download, 
  BarChart3, 
  TrendingUp, 
  Clock, 
  FileText,
  Filter,
  User,
  Activity
} from 'lucide-react';
import { PADailyReport, PATask, PAKPIMetrics } from '@/types/pacrm';

interface PAReportGeneratorProps {
  tasks: PATask[];
  physicians: string[];
  currentPhysician: string;
}

const PAReportGenerator: React.FC<PAReportGeneratorProps> = ({ 
  tasks, 
  physicians, 
  currentPhysician 
}) => {
  const [selectedPhysician, setSelectedPhysician] = useState(currentPhysician);
  const [reportPeriod, setReportPeriod] = useState<'24h' | '48h' | '3d' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'>('24h');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  // Calculate report data
  const reportData = useMemo(() => {
    const now = new Date();
    let filterStartDate: Date;

    switch (reportPeriod) {
      case '24h':
        filterStartDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case '48h':
        filterStartDate = new Date(now.getTime() - 48 * 60 * 60 * 1000);
        break;
      case '3d':
        filterStartDate = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
        break;
      case 'weekly':
        filterStartDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'monthly':
        filterStartDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'quarterly':
        filterStartDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case 'yearly':
        filterStartDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        filterStartDate = new Date(startDate);
    }

    const filteredTasks = tasks.filter(task => {
      const taskDate = new Date(task.completedAt || task.updatedAt);
      const physicianMatch = task.completedBy === selectedPhysician;
      const dateMatch = taskDate >= filterStartDate && taskDate <= now;
      const isCompleted = task.status === 'COMPLETED';
      
      return physicianMatch && dateMatch && isCompleted;
    });

    // Calculate status reviews
    const statusReviews = {
      keepObservation: filteredTasks.filter(t => t.outcome === 'DOWNGRADE_TO_OBSERVATION').length,
      upgradedToInpatient: filteredTasks.filter(t => t.outcome === 'KEEP_INPATIENT').length,
      keepInpatient: filteredTasks.filter(t => t.outcome === 'KEEP_INPATIENT').length,
      keepInpatientRapidRecovery: filteredTasks.filter(t => t.outcome === 'KEEP_INPATIENT_RAPID_RECOVERY').length,
      downgradeToObs: filteredTasks.filter(t => t.outcome === 'DOWNGRADE_TO_OBSERVATION').length,
      downgradeToObsCode44: filteredTasks.filter(t => t.outcome === 'DOWNGRADE_TO_OBS_CODE44').length,
      downgradeToObsProviderLiability: filteredTasks.filter(t => t.outcome === 'ACCEPT_PROVIDER_LIABILITY').length,
    };

    // Calculate denials review
    const denialsReview = {
      statusDenials: {
        acceptObservation: filteredTasks.filter(t => t.outcome === 'ACCEPT_DENIAL' && t.taskType.includes('STATUS')).length,
        initiateP2P: filteredTasks.filter(t => t.outcome === 'INITIATE_P2P').length,
        p2pCompletedInpatientApproved: filteredTasks.filter(t => t.p2pInfo?.outcome === 'DENIAL_OVERTURNED').length,
        p2pCompletedAcceptObservation: filteredTasks.filter(t => t.p2pInfo?.outcome === 'DENIAL_UPHELD_ACCEPT_OBSERVATION').length,
        p2pCompletedNextLevelAppeal: filteredTasks.filter(t => t.p2pInfo?.outcome === 'DENIAL_UPHELD_FORMAL_APPEAL').length,
      },
      readmissionDenials: {
        acceptReadmissionDenial: filteredTasks.filter(t => t.outcome === 'ACCEPT_DENIAL' && t.taskType.includes('READMISSION')).length,
        initiateP2P: filteredTasks.filter(t => t.outcome === 'INITIATE_P2P' && t.taskType.includes('READMISSION')).length,
        p2pCompletedOverturned: filteredTasks.filter(t => t.p2pInfo?.outcome === 'DENIAL_OVERTURNED' && t.taskType.includes('READMISSION')).length,
        p2pCompletedUpheldAccept: filteredTasks.filter(t => t.p2pInfo?.outcome === 'DENIAL_UPHELD_ACCEPT_OBSERVATION' && t.taskType.includes('READMISSION')).length,
        p2pCompletedUpheldAppeal: filteredTasks.filter(t => t.p2pInfo?.outcome === 'DENIAL_UPHELD_FORMAL_APPEAL' && t.taskType.includes('READMISSION')).length,
      }
    };

    // Calculate metrics
    const totalTasksCompleted = filteredTasks.length;
    const averageTimePerTask = filteredTasks.reduce((sum, task) => {
      if (task.completedAt && task.createdAt) {
        const timeSpent = new Date(task.completedAt).getTime() - new Date(task.createdAt).getTime();
        return sum + (timeSpent / (1000 * 60)); // Convert to minutes
      }
      return sum;
    }, 0) / totalTasksCompleted || 0;

    return {
      physicianName: selectedPhysician,
      date: reportPeriod === '24h' ? now.toLocaleDateString() : `${filterStartDate.toLocaleDateString()} - ${now.toLocaleDateString()}`,
      statusReviews,
      denialsReview,
      totalTasksCompleted,
      averageTimePerTask: Math.round(averageTimePerTask)
    } as PADailyReport;
  }, [tasks, selectedPhysician, reportPeriod, startDate, endDate]);

  const generatePDF = () => {
    // This would typically integrate with a PDF generation library
    const reportContent = `
PA Daily Report - ${reportData.physicianName}
Date: ${reportData.date}

Status Reviews:
- Keep Observation: ${reportData.statusReviews.keepObservation}
- Upgraded to Inpatient: ${reportData.statusReviews.upgradedToInpatient}
- Keep Inpatient: ${reportData.statusReviews.keepInpatient}
- Keep Inpatient and document rapid recovery: ${reportData.statusReviews.keepInpatientRapidRecovery}
- Downgrade to obs: ${reportData.statusReviews.downgradeToObs}
- Downgrade to obs and Code 44 Conversion: ${reportData.statusReviews.downgradeToObsCode44}
- Downgrade to obs and Provider Liability Letter: ${reportData.statusReviews.downgradeToObsProviderLiability}

Denials Review:
Status Denials:
- Accept observation: ${reportData.denialsReview.statusDenials.acceptObservation}
- Initiate P2P: ${reportData.denialsReview.statusDenials.initiateP2P}
- P2P completed - Inpatient Status Approved: ${reportData.denialsReview.statusDenials.p2pCompletedInpatientApproved}
- P2P completed - Accept observation: ${reportData.denialsReview.statusDenials.p2pCompletedAcceptObservation}
- P2P completed - Proceed to Next level appeal: ${reportData.denialsReview.statusDenials.p2pCompletedNextLevelAppeal}

Readmission Denials:
- Accept readmission denial: ${reportData.denialsReview.readmissionDenials.acceptReadmissionDenial}
- Initiate P2P: ${reportData.denialsReview.readmissionDenials.initiateP2P}
- P2P completed - Readmission Denial overturned: ${reportData.denialsReview.readmissionDenials.p2pCompletedOverturned}
- P2P completed - Readmission Denial upheld, Accept: ${reportData.denialsReview.readmissionDenials.p2pCompletedUpheldAccept}
- P2P completed - Readmission Denial upheld; Proceed to next level appeal: ${reportData.denialsReview.readmissionDenials.p2pCompletedUpheldAppeal}

Total Tasks Completed: ${reportData.totalTasksCompleted}
Average Time per Task: ${reportData.averageTimePerTask} minutes
    `;

    // Create and download the report
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PA_Report_${reportData.physicianName}_${reportData.date.replace(/\//g, '-')}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const renderReportCard = (title: string, value: number, icon: React.ReactNode, color: string) => {
    return (
      <div className={`bg-white rounded-lg border-l-4 ${color} shadow-sm p-4`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
          <div className="text-gray-400">
            {icon}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Report Configuration */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Generate PA Report</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Physician
            </label>
            <select
              value={selectedPhysician}
              onChange={(e) => setSelectedPhysician(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {physicians.map(physician => (
                <option key={physician} value={physician}>{physician}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Period
            </label>
            <select
              value={reportPeriod}
              onChange={(e) => setReportPeriod(e.target.value as any)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="24h">24 Hours</option>
              <option value="48h">48 Hours</option>
              <option value="3d">3 Days</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={generatePDF}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Report Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {renderReportCard(
          'Total Tasks Completed',
          reportData.totalTasksCompleted,
          <Activity className="h-8 w-8" />,
          'border-l-blue-500'
        )}
        {renderReportCard(
          'Avg Time per Task',
          reportData.averageTimePerTask,
          <Clock className="h-8 w-8" />,
          'border-l-green-500'
        )}
        {renderReportCard(
          'Status Reviews',
          Object.values(reportData.statusReviews).reduce((a, b) => a + b, 0),
          <BarChart3 className="h-8 w-8" />,
          'border-l-purple-500'
        )}
        {renderReportCard(
          'Denial Reviews',
          Object.values(reportData.denialsReview.statusDenials).reduce((a, b) => a + b, 0) +
          Object.values(reportData.denialsReview.readmissionDenials).reduce((a, b) => a + b, 0),
          <TrendingUp className="h-8 w-8" />,
          'border-l-orange-500'
        )}
      </div>

      {/* Detailed Report */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            PA Report - {reportData.physicianName}
          </h3>
          <div className="text-sm text-gray-500">
            {reportData.date}
          </div>
        </div>

        <div className="space-y-6">
          {/* Status Reviews */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Status Reviews</h4>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              {Object.entries(reportData.statusReviews).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="font-medium text-gray-900">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Status Denials */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Status Denials Review</h4>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              {Object.entries(reportData.denialsReview.statusDenials).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="font-medium text-gray-900">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Readmission Denials */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Readmission Denials Review</h4>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              {Object.entries(reportData.denialsReview.readmissionDenials).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="font-medium text-gray-900">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PAReportGenerator;
