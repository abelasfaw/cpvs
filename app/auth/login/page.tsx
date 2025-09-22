import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import styles from './LoginPage.module.css';

export default async function Login({
  searchParams,
}: {
  searchParams: { message: string } | undefined;
}) {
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