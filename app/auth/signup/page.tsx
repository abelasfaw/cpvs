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
  const signUp = async (formData: FormData) => {
    'use server';

    const origin = headers().get('origin');
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const supabase = createClient();

    const { error, data } = await supabase.auth.signUp({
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