import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import {
  serverGetCatalogues,
  serverUpsertCatalogue,
  serverDeleteCatalogue,
} from '@/lib/data/server-store';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const includeAll = searchParams.get('all') === 'true';

  if (includeAll) {
    const auth = await getAuthenticatedAdmin();
    const { data, source } = await serverGetCatalogues(auth.authenticated);
    return NextResponse.json({ catalogues: data, source });
  }

  const { data, source } = await serverGetCatalogues(false);
  return NextResponse.json({ catalogues: data, source });
}

export async function POST(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertCatalogue(body);
  return NextResponse.json({ catalogue: saved }, { status: 201 });
}

export async function PUT(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertCatalogue(body);
  return NextResponse.json({ catalogue: saved });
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
  await serverDeleteCatalogue(id);
  return NextResponse.json({ success: true });
}
