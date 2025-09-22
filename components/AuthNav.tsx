'use client';

import { useAuth } from '@/app/context/AuthContext';
import { LogoutButton } from '@/components/LogoutButton';
import { usePathname } from 'next/navigation';

export default function AuthNav() {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/auth');
  const { user } = useAuth();

  if (!isAuthPage && user) {
    return <LogoutButton />;
  }
  return null;
}