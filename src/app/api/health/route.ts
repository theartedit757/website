import { NextResponse } from 'next/server';
import { dbCheckTablesReady } from '@/lib/data/server-store';

export async function GET() {
  const supabaseConfigured = !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const tablesReady = await dbCheckTablesReady();

  return NextResponse.json({
    status: 'ok',
    service: 'THE ART EDIT',
    supabaseConfigured,
    tablesReady,
    timestamp: new Date().toISOString(),
  });
}
