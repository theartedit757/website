import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import {
  serverGetExhibitions,
  serverUpsertExhibition,
  serverDeleteExhibition,
} from '@/lib/data/server-store';

export async function GET() {
  const { data, source } = await serverGetExhibitions();
  return NextResponse.json({ exhibitions: data, source });
}

export async function POST(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertExhibition(body);
  return NextResponse.json({ exhibition: saved }, { status: 201 });
}

export async function PUT(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertExhibition(body);
  return NextResponse.json({ exhibition: saved });
}

export async function DELETE(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  await serverDeleteExhibition(id);
  return NextResponse.json({ success: true });
}
