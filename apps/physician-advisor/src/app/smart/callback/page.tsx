'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSMART } from '@/contexts/SMARTContext';

export default function SmartCallbackPage() {
  const { authorize } = useSMART();
  const router = useRouter();

  useEffect(() => {
    // Handle OAuth callback
    authorize();

    // Redirect to main app after authorization
    setTimeout(() => {
      router.push('/');
    }, 2000);
  }, [authorize, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-400 mx-auto mb-8"></div>
        <h1 className="text-2xl font-bold text-white mb-4">Authorizing SMART App</h1>
        <p className="text-gray-300">Please wait while we complete the authentication...</p>
      </div>
    </div>
  );
}
