import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { getAdminSupabase } from '@/lib/supabase/admin';

export async function POST(req: Request) {
  try {
    const auth = await getAuthenticatedAdmin();
    if (!auth.authenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const bucket = (formData.get('bucket') as string) || 'gallery-media';
    const entityType = (formData.get('entityType') as string) || 'artwork';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate allowed bucket
    if (!['gallery-media', 'gallery-docs'].includes(bucket)) {
      return NextResponse.json({ error: 'Invalid storage bucket' }, { status: 400 });
    }

    const admin = getAdminSupabase();
    if (!admin) {
      return NextResponse.json({ error: 'Storage client not configured' }, { status: 500 });
    }

    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
    const storagePath = `${entityType}-${Date.now()}-${cleanName}`;
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadErr } = await admin.storage.from(bucket).upload(storagePath, buffer, {
      contentType: file.type || 'application/octet-stream',
      upsert: true,
    });

    if (uploadErr) {
      return NextResponse.json({ error: uploadErr.message }, { status: 500 });
    }

    const { data: urlData } = admin.storage.from(bucket).getPublicUrl(storagePath);
    const publicUrl = urlData.publicUrl;

    // Best-effort record into media_assets registry table
    await admin.from('media_assets').insert({
      file_name: file.name,
      bucket,
      storage_path: storagePath,
      public_url: publicUrl,
      mime_type: file.type,
      size_bytes: file.size,
      entity_type: entityType,
    });

    return NextResponse.json({
      url: publicUrl,
      path: storagePath,
      fileName: file.name,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
