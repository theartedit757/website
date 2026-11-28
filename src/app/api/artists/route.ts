import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import {
  serverGetArtists,
  serverUpsertArtist,
  serverDeleteArtist,
} from '@/lib/data/server-store';

export async function GET() {
  const { data, source } = await serverGetArtists();
  return NextResponse.json({ artists: data, source });
}

export async function POST(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertArtist(body);
  return NextResponse.json({ artist: saved }, { status: 201 });
}

export async function PUT(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertArtist(body);
  return NextResponse.json({ artist: saved });
}

export async function DELETE(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
  }
  await serverDeleteArtist(id);
  return NextResponse.json({ success: true });
}
