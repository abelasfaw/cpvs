import { createClient } from '@/utils/supabase/server';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { supabase, response } = createClient();

  const { data } = await supabase.auth.getSession();

  if (!data.session && request.nextUrl.pathname.startsWith('/puzzles')) {
    // Redirect unauthenticated users trying to access protected routes
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/auth/login';
    redirectUrl.searchParams.set('message', 'You must be logged in to view this page.');
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - /auth (authentication routes)
     */
    '/((?!_next/static|_next/image|favicon.ico|auth).*) ',
  ],
};