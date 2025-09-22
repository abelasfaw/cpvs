'use client';

import { useAuth } from '@/app/context/AuthContext';
import { LogoutButton } from '@/components/LogoutButton';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function AuthNav() {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/auth');
  const { user } = useAuth();

  if (!isAuthPage && user) {
    return (
      <div className="flex gap-4 items-center justify-end">
        <Link href="/puzzles" className="hover:text-gray-300" style={{ fontSize: '1.2em', color: 'white' }}>Puzzles</Link>
        <LogoutButton style={{ fontSize: '1.2em', color: 'white' }} />
      </div>
    );
  }
  return null;
}