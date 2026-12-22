'use client';

import { useState } from 'react';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { PhysicianLogin } from '@/components/auth/PhysicianLogin';

export default function AppPage() {
  const [selectedPhysician, setSelectedPhysician] = useState<string | null>('manoj-gurung');
  const [showLogin, setShowLogin] = useState(false);

  if (showLogin && !selectedPhysician) {
    return <PhysicianLogin onSelectPhysician={setSelectedPhysician} />;
  }

  return (
    <div>
      <Dashboard physicianId={selectedPhysician || 'manoj-gurung'} />
      {/* Optional: Add a button to switch physicians */}
      <button
        onClick={() => setShowLogin(!showLogin)}
        className="fixed top-4 right-4 epic-button-primary z-50"
      >
        {showLogin ? 'Hide Login' : 'Switch Physician'}
      </button>
    </div>
  );
}
