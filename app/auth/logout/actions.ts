'use server';

import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export async function signOut() {
  /**
   * Server action to sign out the currently authenticated user.
   * This function invalidates the user's session with Supabase and redirects them to the login page.
   *
   * Why it's needed:
   * - Provides a secure server-side mechanism for users to terminate their sessions.
   * - Ensures that session invalidation is handled correctly by Supabase.
   * - Redirects the user to a safe, unauthenticated page after logging out.
   *
   * Assumptions:
   * - `createClient` correctly initializes a Supabase client for server-side operations.
   * - The `/auth/login` route exists and is accessible for redirection.
   *
   * Edge cases:
   * - Supabase `signOut` operation might fail due to network issues or backend problems, though the current implementation does not explicitly handle these errors.
   * - If the redirect fails, the user might remain on the current page, but their session would still be terminated.
   *
   * Connections to other components:
   * - `createClient`: Used to obtain a Supabase client instance.
   * - `redirect`: From `next/navigation`, used to navigate the user to the login page.
   * - `LogoutButton`: This action is typically invoked by the `LogoutButton` component on the client side.
   */
  const supabase = createClient();
  await supabase.auth.signOut();
  return redirect('/auth/login');
}