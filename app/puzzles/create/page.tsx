'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/app/context/AuthContext';

export default function CreatePuzzlePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.user_metadata.role !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading || !user || user.user_metadata.role !== 'admin') {
    return <div>Loading or Unauthorized...</div>;
  }

  return (
    <div>
      <h1>Create New Puzzle</h1>
    </div>
  );
}