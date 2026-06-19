'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function signInAction(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required' };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  if (email === 'everaftermumbai@gmail.com') {
    redirect('/dashboard');
  }

  redirect('/');
}

export async function signUpAction(prevState: any, formData: FormData): Promise<{ error?: string; success?: boolean; message?: string } | undefined> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const confirmPassword = formData.get('confirmPassword') as string;
  const fullName = formData.get('fullName') as string;
  const phone = formData.get('phone') as string;
  const company = formData.get('company') as string;

  if (!email || !password || !fullName || !phone) {
    return { error: 'Please fill in all required fields' };
  }

  if (password !== confirmPassword) {
    return { error: 'Passwords do not match' };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002'}/auth/callback`,
      data: {
        full_name: fullName,
        phone,
        company,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // Attempt direct login after account creation
  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    return { error: `Account created successfully, but auto-login failed: ${signInError.message}` };
  }

  redirect('/');
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}
