'use client';

import { signOut as signOutAction } from '@/app/auth/logout/actions';

export function LogoutButton() {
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