import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { serverGetBlogs, serverUpsertBlog } from '@/lib/data/server-store';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get('all') === 'true';

  if (all) {
    const auth = await getAuthenticatedAdmin();
    const { data, source } = await serverGetBlogs(auth.authenticated);
    return NextResponse.json({ blogs: data, source });
  }

  const { data, source } = await serverGetBlogs(false);
  return NextResponse.json({ blogs: data, source });
}

export async function POST(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertBlog(body);
  return NextResponse.json({ blog: saved }, { status: 201 });
}

export async function PUT(req: Request) {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const saved = await serverUpsertBlog(body);
  return NextResponse.json({ blog: saved });
}
