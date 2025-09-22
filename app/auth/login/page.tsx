import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import styles from './LoginPage.module.css';

export default async function Login({
  searchParams,
}: {
  searchParams: { message: string } | undefined;
}) {
  /**
   * Login page component for user authentication.
   * This component handles user sign-in functionality, displays messages, and redirects upon successful authentication.
   *
   * Why it's needed:
   * - Provides a dedicated interface for users to log into their accounts.
   * - Integrates with Supabase for secure authentication, managing user sessions.
   * - Ensures a smooth user experience by handling sign-in attempts and displaying relevant feedback.
   *
   * Assumptions:
   * - Supabase client is correctly configured for server-side operations.
   * - The `/puzzles` route exists for redirection after successful login.
   * - `LoginPage.module.css` provides the necessary styling for the login form.
   *
   * Edge cases:
   * - Invalid credentials will result in an error message displayed to the user.
   * - Network issues during sign-in will also be reflected as an error message.
   * - If the user is already authenticated, they might be redirected directly to `/puzzles` (though not explicitly handled here, it's a common pattern).
   *
   * Connections to other components:
   * - `createClient`: Used to interact with Supabase for authentication.
   * - `redirect`: From `next/navigation`, used to navigate the user after sign-in attempts.
   * - `Link`: From `next/link`, used for navigation to the sign-up page.
   * - `LoginPage.module.css`: Provides the visual styling for the login form.
   */
  const message = searchParams?.message;

  const signIn = async (formData: FormData) => {
    'use server';

    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return redirect(`/auth/login?message=${error.message}`);
    }

    return redirect('/puzzles');
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <div className={styles.header}>
          <h1>Welcome Back!</h1>
          <p>Sign in to continue to your account</p>
        </div>
        <form className={styles.form}>
          <label className={styles.label} htmlFor="email">
            Email
          </label>
          <input
            className={styles.input}
            name="email"
            placeholder="you@example.com"
            required
          />
          <label className={styles.label} htmlFor="password">
            Password
          </label>
          <input
            className={styles.input}
            type="password"
            name="password"
            placeholder="••••••••"
            required
          />
          <button formAction={signIn} className={styles.button}>
            Sign In
          </button>
          {searchParams?.message && (
            <p className={styles.message}>
              {searchParams.message}
            </p>
          )}
        </form>
        <div className={styles.signupLink}>
          Don't have an account? <Link href="/auth/signup">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}