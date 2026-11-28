import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { serverAddSubscriber, serverGetSubscribers } from '@/lib/data/server-store';

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const subscribers = await serverGetSubscribers();
  return NextResponse.json({ subscribers });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.email || !body.email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }
    await serverAddSubscriber(body.email);
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 400 });
  }
}
