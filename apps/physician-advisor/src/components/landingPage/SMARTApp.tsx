
'use client';

import React, { useEffect, useState } from 'react';
import { useSMART } from '@/contexts/SMARTContext';
import { SMARTLandingPage } from '@/components/landingPage/SMARTLandingPage';
import { Dashboard } from '@/components/dashboard/Dashboard';

export function SMARTApp() {
  const { isReady, isEpicEnvironment } = useSMART();
  const [showLanding, setShowLanding] = useState(true);

  useEffect(() => {
    // Check URL parameters to determine if we should show the app or landing
    const urlParams = new URLSearchParams(window.location.search);
    const hasLaunchParams = urlParams.has('iss') || urlParams.has('launch');
    const isAppRoute = window.location.pathname.includes('/app');

    // If we have SMART launch parameters or we're on the app route, show the app
    if (hasLaunchParams || isAppRoute || (isReady && isEpicEnvironment)) {
      setShowLanding(false);
    }
  }, [isReady, isEpicEnvironment]);

  const handleLaunchApp = () => {
    setShowLanding(false);
  };

  // Show landing page by default, or if explicitly requested
  if (showLanding) {
    return <SMARTLandingPage onLaunchApp={handleLaunchApp} />;
  }

  // Show the main application if ready
  if (isReady) {
    return <Dashboard physicianId="manoj-gurung" />;
  }

  // Loading state
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-400 mx-auto mb-8"></div>
        <h1 className="text-2xl font-bold text-white mb-4">Loading SMART App</h1>
        <p className="text-gray-300">Initializing Epic integration...</p>
      </div>
    </div>
  );
}

export default SMARTApp;
