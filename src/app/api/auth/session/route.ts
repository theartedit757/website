import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { dbCheckTablesReady } from '@/lib/data/server-store';

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  const supabaseConfigured = !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const tablesReady = await dbCheckTablesReady();

  return NextResponse.json({
    authenticated: auth.authenticated,
    user: auth.user ? { email: auth.user.email } : null,
    mode: auth.mode,
    supabaseConfigured,
    tablesReady,
  });
}
