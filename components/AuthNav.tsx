'use client';

import { useAuth } from '@/app/context/AuthContext';
import { LogoutButton } from '@/components/LogoutButton';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function AuthNav() {
  /**
   * AuthNav component displays navigation links based on user authentication status and current page.
   * It shows 'Puzzles' and 'Logout' links if the user is logged in and not on an authentication page.
   *
   * Why it's needed:
   * - Provides dynamic navigation tailored to the user's authentication state, enhancing UX.
   * - Centralizes the logic for displaying authenticated navigation, ensuring consistency across the app.
   * - Prevents authenticated navigation from appearing on login/signup pages, which would be redundant.
   *
   * Assumptions:
   * - `useAuth` hook correctly provides user authentication status.
   * - `usePathname` hook correctly provides the current URL path.
   * - `/puzzles` is a valid route for authenticated users.
   *
   * Edge cases:
   * - If `useAuth` does not return a user object (e.g., user is not logged in), the navigation links will not be displayed.
   * - If the current path starts with `/auth`, the navigation links will also not be displayed, regardless of login status.
   *
   * Connections to other components:
   * - `useAuth`: Consumes the authentication context to determine if a user is logged in.
   * - `LogoutButton`: Renders the button for logging out, which is part of the authenticated navigation.
   * - `Link`: From `next/link`, used for client-side navigation to the Puzzles page.
   * - `usePathname`: From `next/navigation`, used to determine the current route and hide navigation on auth pages.
   */
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/auth');
  const { user } = useAuth();

  if (!isAuthPage && user) {
    return (
      <div className="flex gap-4 items-center justify-end">
        <Link href="/puzzles" className="hover:text-gray-300" style={{ fontSize: '1.2em', color: 'white' }}>Puzzles</Link>
        <LogoutButton />
      </div>
    );
  }
  return null;
}