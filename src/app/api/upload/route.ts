import { NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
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

    if (!['gallery-media', 'gallery-docs'].includes(bucket)) {
      return NextResponse.json({ error: 'Invalid storage bucket' }, { status: 400 });
    }

    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
    const storagePath = `${entityType}-${Date.now()}-${cleanName}`;
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const admin = getAdminSupabase();
    if (admin) {
      const { error: uploadErr } = await admin.storage.from(bucket).upload(storagePath, buffer, {
        contentType: file.type || 'application/octet-stream',
        upsert: true,
      });

      if (!uploadErr) {
        const { data: urlData } = admin.storage.from(bucket).getPublicUrl(storagePath);
        const publicUrl = urlData.publicUrl;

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
      }
    }

    // Local fallback when Supabase Storage buckets are not yet provisioned
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, storagePath), buffer);

    return NextResponse.json({
      url: `/uploads/${storagePath}`,
      path: storagePath,
      fileName: file.name,
    });
  } catch {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
