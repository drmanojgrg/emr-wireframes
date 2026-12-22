'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminBlogPage() {
  const router = useRouter();
  
  useEffect(() => {
    // Redirect to new blog location
    router.push('/blog');
  }, [router]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-gray-900">Redirecting to blog...</div>
    </div>
  );
}
