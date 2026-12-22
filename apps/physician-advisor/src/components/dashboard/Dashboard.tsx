'use client';

import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';

import { TaskDetailView } from '@/components/tasks/TaskDetailView';
import { UnifiedTaskView } from '@/components/tasks/UnifiedTaskView';
import { ReportsView } from '@/components/reports/ReportsView';
import { ComprehensiveKPIGuide } from '@/components/reports/ComprehensiveKPIGuide';
import { PartnershipShowcase } from '@/components/portfolio/PartnershipShowcase';
import { EpicCanvaGraphics } from '@/components/marketing/EpicCanvaGraphics';
import { PhysicianAdvisorLanding } from '@/components/landingPageComps/PhysicianAdvisorLanding';
import { WelcomeGuide } from '@/components/welcome/WelcomeGuide';
import { InpatientObservationGuide } from '@/components/guide/InpatientObservationGuide';
import { EnhancedDashboard } from '@/components/dashboard/EnhancedDashboard';
import { PatientWorkspace } from '@/components/patient/PatientWorkspace';
import { SurgicalPriorAuthWorkflow } from '@/components/surgery/SurgicalPriorAuthWorkflow';
import DailySurgicalMismatchDashboard from '@/components/surgery/DailySurgicalMismatchDashboard';
import PlacementIssuesDashboard from '@/components/surgery/PlacementIssuesDashboard';
import { OverviewRCMDashboard } from '@/components/overview/OverviewRCMDashboard';
import AppealsCRM from '@/components/appeals/AppealsCRM';
import URPADashboard from '@/components/dashboard/URPADashboard';
import URDashboard from '@/components/dashboard/URDashboard';
import MemoryDashboard from '@/components/memory/MemoryDashboard';
import { URDailyWorkflow } from '@/components/ur/URDailyWorkflow';
import { PADailyWorkflow } from '@/components/pa/PADailyWorkflow';
import { MissionVisionValues } from '@/components/shared/MissionVisionValues';
import { HospitalClinicalMetrics } from '@/components/marketing/marketingMain';
import { DashboardView } from '@/types/dashboard';
import { Task } from '@/types';
import { KENT_PHYSICIANS } from '@/components/auth/PhysicianLogin';
import { useState } from 'react';

interface DashboardProps {
  physicianId: string;
}

export function Dashboard({ physicianId }: DashboardProps) {
  const [currentView, setCurrentView] = useState<DashboardView>('cmo-dashboard');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedPatientFin, setSelectedPatientFin] = useState<string | null>(null);

  const currentPhysician = KENT_PHYSICIANS.find(p => p.id === physicianId);

  const handleTaskUpdate = (updatedTask: Task) => {
    // In a real app, this would update the task in the database
    console.log('Task updated:', updatedTask);
  };

  const handleBackToTasks = () => {
    setSelectedTask(null);
  };

  const handleViewChange = (view: DashboardView) => {
    // Clear selected task when changing views
    setSelectedTask(null);
    setCurrentView(view);
  };

  const handlePatientSelect = (patientFin: string) => {
    setSelectedPatientFin(patientFin);
    setCurrentView('patient-workspace');
  };

  const handlePatientWorkspaceClose = () => {
    setSelectedPatientFin(null);
    setCurrentView('unified-tasks');
  };

  const renderMainContent = () => {
    // If a task is selected, show task detail view
    if (selectedTask) {
      return (
        <TaskDetailView
          task={selectedTask}
          onBack={handleBackToTasks}
          onTaskUpdate={handleTaskUpdate}
        />
      );
    }

    switch (currentView) {
      // Hospital Management Views
      case 'cmo-dashboard':
        return <HospitalClinicalMetrics />;

      // UR (Utilization Review) Views
      case 'ur-daily-workflow':
        return <URDailyWorkflow />;
      case 'ur-work-queue':
        return <UnifiedTaskView onTaskClick={setSelectedTask} />;
      case 'ur-dashboard':
        return <URDashboard />;
      case 'ur-mission-vision':
        return <MissionVisionValues />;

      // PA (Physician Advisor) Views
      case 'pa-daily-workflow':
        return <PADailyWorkflow />;
      case 'pa-work-queue':
        return <UnifiedTaskView onTaskClick={setSelectedTask} />;
      case 'pa-dashboard':
        return <URPADashboard />;
      case 'pa-mission-vision':
        return <MissionVisionValues />;

      // Legacy Views (kept for compatibility)
      case 'urpa-dashboard':
        return <URPADashboard />;
      case 'unified-tasks':
        return <UnifiedTaskView onTaskClick={setSelectedTask} />;
      case 'overview-rcm-dashboard':
        return <OverviewRCMDashboard />;
      case 'patient-workspace':
        return selectedPatientFin ? (
          <PatientWorkspace patientFin={selectedPatientFin} onClose={handlePatientWorkspaceClose} />
        ) : (
          <UnifiedTaskView onTaskClick={setSelectedTask} />
        );
      case 'surgical-prior-auth':
        return <SurgicalPriorAuthWorkflow />;
      case 'daily-surgical-mismatch':
        return <DailySurgicalMismatchDashboard />;
      case 'placement-issues':
        return <PlacementIssuesDashboard />;
      case 'appeals-crm':
        return <AppealsCRM />;
      case 'reports':
        return <ReportsView physicianId={physicianId} />;
      case 'kpi-guide':
        return <ComprehensiveKPIGuide />;
      case 'cohesive-kpi-dashboard':
        return <ComprehensiveKPIGuide />;
      case 'guide':
        return <InpatientObservationGuide />;
      case 'partnership-showcase':
        return <PartnershipShowcase />;
      case 'epic-integration':
        return <URDashboard />;
      case 'physician-advisor-landing':
        return <PhysicianAdvisorLanding />;
      case 'epic-graphics':
        return <EpicCanvaGraphics />;
      case 'memory':
        return <MemoryDashboard />;
      case 'welcome':
        return <WelcomeGuide />;
      default:
        return <URDashboard />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--epic-bg-secondary)' }}>
      <Header physician={currentPhysician} onViewChange={handleViewChange} />
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={handleViewChange} physician={currentPhysician} />
        <main className="flex-1 ml-64 pt-20 px-6">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
}
