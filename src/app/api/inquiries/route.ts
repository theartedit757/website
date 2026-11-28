import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import {
  serverCreateInquiry,
  serverGetInquiries,
  serverUpdateInquiryStatus,
} from '@/lib/data/server-store';

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const inquiries = await serverGetInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.full_name || !body.email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }
    const created = await serverCreateInquiry({
      full_name: body.full_name,
      email: body.email,
      subject: body.subject || 'General Inquiry',
      message: body.message || '',
      artwork_id: body.artwork_id,
    });
    return NextResponse.json({ inquiry: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  if (!body.id || !body.status) {
    return NextResponse.json({ error: 'id and status required' }, { status: 400 });
  }
  await serverUpdateInquiryStatus(body.id, body.status);
  return NextResponse.json({ success: true });
}
