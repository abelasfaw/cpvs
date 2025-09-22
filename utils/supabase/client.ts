import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  /**
   * Creates and returns a Supabase client configured for client-side (browser) operations.
   * This client is used in browser environments to interact with the Supabase backend,
   * primarily for authentication and data fetching from the client.
   *
   * Why it's needed:
   * - Provides a dedicated client for browser-side interactions with Supabase, distinct from server-side operations.
   * - Enables client-side authentication flows and real-time data subscriptions.
   * - Centralizes Supabase client creation for consistent configuration across the client-side codebase.
   *
   * Assumptions:
   * - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` environment variables are correctly set and accessible in the browser.
   *
   * Edge cases:
   * - Missing environment variables will cause runtime errors during client initialization.
   * - Network issues can prevent successful communication with the Supabase backend.
   *
   * Connections to other components:
   * - `createBrowserClient`: The core Supabase function used to create the browser-side client.
   * - Any client-side component or utility that needs to interact with Supabase (e.g., `AuthContext` for user session management).
   */
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}