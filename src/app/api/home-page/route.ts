import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { serverGetHomePageConfig, serverUpdateHomePageConfig } from '@/lib/data/server-store';

export async function GET() {
  const config = await serverGetHomePageConfig();
  return NextResponse.json({ config });
}

export async function PUT(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const updated = await serverUpdateHomePageConfig(body);
  return NextResponse.json({ config: updated });
}
