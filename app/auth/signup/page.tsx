import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import Link from 'next/link';
import styles from './SignupPage.module.css';

export default function Signup({
  searchParams,
}: {
  searchParams: { message: string };
}) {
  /**
   * Signup page component for user registration.
   * This component handles user sign-up functionality, including creating a new user in Supabase
   * and inserting their profile into the 'profiles' table with a default 'User' role.
   *
   * Why it's needed:
   * - Provides an interface for new users to register and create an account.
   * - Integrates with Supabase for secure user creation and initial profile setup.
   * - Guides users through the registration process and provides feedback on its status.
   *
   * Assumptions:
   * - Supabase client is correctly configured for server-side operations.
   * - The 'profiles' table exists in Supabase with 'id' and 'role' columns.
   * - The `/auth/callback` route is set up to handle email redirection for email confirmation.
   * - `SignupPage.module.css` provides the necessary styling for the signup form.
   *
   * Edge cases:
   * - Email already exists: Supabase will return an error, which is displayed to the user.
   * - Invalid email/password format: Supabase will return an relevant error.
   * - Network issues: Errors during Supabase calls will be caught and displayed.
   * - Profile insertion failure: If the user is created but profile insertion fails, an error message is shown.
   *
   * Connections to other components:
   * - `createClient`: Used to interact with Supabase for user authentication and database operations.
   * - `redirect`: From `next/navigation`, used to navigate the user after sign-up attempts.
   * - `headers`: Used to get the `origin` for email redirection during sign-up.
   * - `Link`: From `next/link`, used for navigation to the sign-in page.
   * - `SignupPage.module.css`: Provides the visual styling for the signup form.
   */
  const signUp = async (formData: FormData) => {
    'use server';
    const org = await headers();
    const origin = org.get('origin');
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const supabase = await createClient();

    const { error, data } =  await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
      },
    });

    if (error) {
      return redirect(`/auth/signup?message=${error.message}`);
    }

    // Insert user into profiles table with default role 'User'
    const { error: profileError } = await supabase
      .from('profiles')
      .insert([{ id: data.user?.id, role: 'User' }]);

    if (profileError) {
      return redirect(`/auth/signup?message=${profileError.message}`);
    }

    return redirect('/auth/login?message=Check email to continue sign in process');
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <div className={styles.header}>
          <h1>Create an Account</h1>
          <p>Sign up to start solving puzzles</p>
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
          <button formAction={signUp} className={styles.button}>
            Sign Up
          </button>
          {searchParams?.message && (
            <p className={styles.message}>
              {searchParams.message}
            </p>
          )}
        </form>
        <div className={styles.loginLink}>
          Already have an account? <Link href="/auth/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}