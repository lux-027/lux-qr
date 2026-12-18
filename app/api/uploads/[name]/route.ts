import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export const runtime = 'nodejs';

// Serves files stored in KV by the upload fallback (/api/uploads/<name>)
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    if (!/^[\w.-]+$/.test(name)) {
      return NextResponse.json({ error: 'Geçersiz dosya adı.' }, { status: 400 });
    }
    const record = await kv.get<{ data: string; type: string }>(`upload:${name}`);
    if (!record?.data) {
      return NextResponse.json({ error: 'Dosya bulunamadı.' }, { status: 404 });
    }
    return new NextResponse(Buffer.from(record.data, 'base64'), {
      headers: {
        'Content-Type': record.type || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error: any) {
    console.error('KV file serve error:', error);
    return NextResponse.json({ error: 'Dosya okunamadı.' }, { status: 500 });
  }
}
