import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

/**
 * Server-only Supabase client using the Anon Key.
 * Respects all Row Level Security (RLS) policies.
 * Never exposes keys to the browser.
 */
export async function getServerSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  const cookieStore = await cookies();
  const accessToken = cookieStore.get('tae_access_token')?.value;

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: accessToken
      ? {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      : undefined,
  });
}

/**
 * Verifies whether the current request has a valid authenticated Supabase session
 * or an active local admin session cookie.
 */
export async function getAuthenticatedAdmin() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('tae_access_token')?.value;
  const demoSession = cookieStore.get('tae_admin_session')?.value;

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (accessToken && url && anonKey) {
    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false },
    });
    const { data, error } = await supabase.auth.getUser(accessToken);
    if (!error && data?.user) {
      return { authenticated: true, user: data.user, mode: 'supabase' as const };
    }
  }

  if (demoSession === 'authenticated') {
    return {
      authenticated: true,
      user: { email: 'curator@theartedit.com', id: 'local-admin' },
      mode: 'session' as const,
    };
  }

  return { authenticated: false, user: null, mode: null };
}
