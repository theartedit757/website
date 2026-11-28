import { createClient } from '@supabase/supabase-js';

/**
 * Elevated Server-Only Supabase Client using Service Role Key.
 * ONLY use inside verified /api/... admin route handlers.
 * NEVER import this in any client component.
 */
export function getAdminSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
