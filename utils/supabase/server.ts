import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  /**
   * Creates and returns a Supabase client configured for server-side operations in a Next.js environment.
   * This client is essential for interacting with the Supabase backend from server components or API routes,
   * ensuring secure and authenticated data access.
   *
   * Why it's needed:
   * - Provides a secure way to access Supabase from the server, preventing exposure of sensitive keys to the client.
   * - Manages authentication tokens via Next.js cookies, maintaining user sessions across server-side requests.
   * - Centralizes Supabase client creation, ensuring consistent configuration throughout the server-side codebase.
   *
   * Assumptions:
   * - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` environment variables are correctly set.
   * - The application is running within a Next.js environment where `cookies()` can be accessed.
   *
   * Edge cases:
   * - Missing environment variables will cause runtime errors during client initialization.
   * - Incorrect cookie handling could lead to authentication issues or broken sessions.
   *
   * Connections to other components:
   * - `createServerClient`: The core Supabase function used to create the server-side client.
   * - `cookies`: Next.js utility for accessing and managing HTTP cookies, crucial for session management.
   * - Any server component or API route that needs to interact with Supabase (e.g., for data fetching, authentication).
   */
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          cookieStore.set({ name, value: '', ...options });
        },
      },
    }
  );
}