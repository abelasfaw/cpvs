'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  /**
   * AuthProvider component that manages and provides authentication state to its children.
   * It initializes the Supabase client and listens for authentication state changes.
   *
   * Why it's needed:
   * - Centralizes authentication logic, making it reusable across the application.
   * - Ensures that all components needing user information have access to the current authentication state.
   * - Handles the initial session loading and real-time updates to the user's authentication status.
   *
   * Assumptions:
   * - Supabase client is correctly configured and accessible via `createClient()`.
   * - `children` are valid React nodes that will consume the authentication context.
   *
   * Edge cases:
   * - Network issues or incorrect Supabase configuration could prevent proper authentication state management.
   * - If `supabase.auth.onAuthStateChange` fails to subscribe, real-time auth updates will not occur.
   *
   * Connections to other components:
   * - `createClient`: Used to initialize the Supabase client for authentication.
   * - `useAuth`: The hook used by child components to access the authentication context provided by this provider.
   * - `AuthContext`: The React context object that holds the user and loading state.
   */
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
      setLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  /**
   * Custom hook `useAuth` to access the authentication context.
   * This hook simplifies consuming the authentication state (user and loading status) from the `AuthContext`.
   *
   * Why it's needed:
   * - Provides a convenient and type-safe way for any child component to access the global authentication state.
   * - Enforces that the hook is used within an `AuthProvider`, preventing common context-related errors.
   *
   * Assumptions:
   * - The component using `useAuth` is a descendant of `AuthProvider` in the React component tree.
   *
   * Edge cases:
   * - Throws an error if used outside of an `AuthProvider`, which helps in debugging and ensures correct component hierarchy.
   *
   * Connections to other components:
   * - `AuthContext`: The context from which the authentication state is consumed.
   * - `AuthProvider`: The component that provides the authentication state to the context.
   */
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}