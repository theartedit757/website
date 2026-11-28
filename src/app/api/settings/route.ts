import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { serverGetSiteSettings, serverUpdateSiteSettings } from '@/lib/data/server-store';

export async function GET() {
  const settings = await serverGetSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const updated = await serverUpdateSiteSettings(body);
  return NextResponse.json({ settings: updated });
}
