'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/app/context/AuthContext';

/**
 * CreatePuzzlePage component allows authenticated administrators to create new puzzles.
 * It checks for user authentication and admin role before rendering the puzzle creation form.
 *
 * Why it's needed:
 * - Provides a dedicated interface for administrators to add new content to the platform.
 * - Ensures that only authorized users can create puzzles, maintaining content quality and control.
 *
 * Assumptions:
 * - The `AuthContext` provides `user` and `loading` states.
 * - User metadata includes a `role` field to identify administrators.
 * - `next/navigation` is used for client-side routing.
 *
 * Edge cases:
 * - User is not logged in: Redirects to the home page.
 * - User is logged in but not an admin: Redirects to the home page.
 * - Loading state: Displays a loading message until authentication status is determined.
 *
 * Connections to other components:
 * - `useRouter`: From `next/navigation`, used for programmatic navigation.
 * - `useAuth`: Custom hook from `@/app/context/AuthContext` to access user authentication status.
 */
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