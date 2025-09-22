'use client';

import { signOut as signOutAction } from '@/app/auth/logout/actions';

export function LogoutButton() {
  /**
   * LogoutButton component provides a button for users to sign out of their session.
   * When clicked, it triggers the `signOutAction` to terminate the user's authenticated session.
   *
   * Why it's needed:
   * - Offers a clear and accessible way for users to log out, ensuring session security.
   * - Encapsulates the logout functionality, making it reusable and maintaining a single source of truth for sign-out logic.
   * - Integrates with server actions for secure and efficient session termination.
   *
   * Assumptions:
   * - `signOutAction` is correctly defined and handles the server-side logic for logging out.
   * - The button's styling is handled by the provided `className` and inline `style`.
   *
   * Edge cases:
   * - If `signOutAction` fails (e.g., due to network issues or server errors), the user might not be logged out, though the current implementation does not provide direct feedback for this.
   *
   * Connections to other components:
   * - `signOutAction`: The server action responsible for performing the actual logout operation.
   * - `AuthNav`: This component is typically rendered within `AuthNav` to provide logout functionality in the navigation bar.
   */
  const handleSignOut = async () => {
    await signOutAction();
  };

  return (
    <form onSubmit={handleSignOut}>
      <button type="submit" className="py-2 px-4 rounded-md no-underline bg-btn-background hover:bg-btn-background-hover" style={{ fontSize: '1.2em', color: 'white' }}>
        Logout
      </button>
    </form>
  );
}