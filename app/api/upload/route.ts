import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';
export const maxDuration = 300; // 300 second timeout for Vercel (5 minutes)

export async function POST(request: Request) {
  try {
    console.log('Upload API called');
    
    // Environment değişkenlerinin doğruluğunu kontrol et
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    const supabase = supabaseUrl && supabaseServiceRoleKey
      ? createClient(supabaseUrl, supabaseServiceRoleKey)
      : null;

    const saveLocal = async (buffer: Buffer, safeFileName: string) => {
      const fs = await import('fs/promises');
      const path = await import('path');
      const dir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, safeFileName), buffer);
      return `/uploads/${safeFileName}`;
    };

    // Vercel'de disk yazılamaz — dosyayı KV'ye base64 olarak kaydet
    const saveKv = async (buffer: Buffer, safeFileName: string, contentType: string) => {
      const { kv } = await import('@vercel/kv');
      await kv.set(`upload:${safeFileName}`, {
        data: buffer.toString('base64'),
        type: contentType || 'application/octet-stream',
      });
      return `/api/uploads/${safeFileName}`;
    };

    const saveFallback = async (buffer: Buffer, safeFileName: string, contentType: string) =>
      process.env.VERCEL ? saveKv(buffer, safeFileName, contentType) : saveLocal(buffer, safeFileName);

    if (!supabase) {
      const formDataEarly = await request.formData();
      const fileEarly = formDataEarly.get('file') as File | null;
      if (!fileEarly) {
        return NextResponse.json({ error: 'Dosya objesi bulunamadı.' }, { status: 400 });
      }
      const buf = Buffer.from(await fileEarly.arrayBuffer());
      const extEarly = (fileEarly.name.split('.').pop() || 'bin').replace(/[^a-zA-Z0-9]/g, '');
      const url = await saveFallback(buf, `${Date.now()}-${crypto.randomUUID()}.${extEarly}`, fileEarly.type);
      return NextResponse.json({ success: true, url, storage: process.env.VERCEL ? 'kv' : 'local' });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    // FormData içeriğini debug için logla
    console.log('FormData Debug:', {
      hasFile: !!file,
      fileKeys: Array.from(formData.keys()),
      fileSize: file?.size,
      fileType: file?.type,
      fileName: file?.name
    });

    if (!file) {
      console.error('Dosya bulunamadı - FormData keys:', Array.from(formData.keys()));
      return NextResponse.json({ 
        error: 'Dosya objesi bulunamadı. FormData\'da "file" key\'i eksik olabilir.',
        debug: { keys: Array.from(formData.keys()) }
      }, { status: 400 });
    }

    // Check file size before processing (Supabase limit is typically 50MB, but we use 100MB for user convenience)
    const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
    if (file.size > MAX_FILE_SIZE) {
      console.error('File size exceeds limit:', file.size, 'Max:', MAX_FILE_SIZE);
      return NextResponse.json({ 
        error: 'Dosya boyutu çok büyük. Maksimum 100MB limiti var.',
        details: `Dosya boyutu: ${(file.size / 1024 / 1024).toFixed(2)}MB, Maksimum: 100MB`,
        code: '413'
      }, { status: 413 });
    }

    // Dosya türü kontrolü
    const ALLOWED_PREFIXES = ['image/', 'video/', 'audio/'];
    const ALLOWED_MIME_TYPES = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain',
      'application/zip',
      'application/x-zip-compressed',
    ];
    const ALLOWED_EXTENSIONS = [
      'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico',
      'mp4', 'mov', 'avi', 'mkv', 'webm',
      'mp3', 'wav', 'ogg', 'm4a', 'flac', 'aac',
      'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'zip'
    ];

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const isAllowed =
      ALLOWED_PREFIXES.some((p) => file.type.startsWith(p)) ||
      ALLOWED_MIME_TYPES.includes(file.type) ||
      ALLOWED_EXTENSIONS.includes(ext);

    if (!isAllowed) {
      console.error('File type not allowed:', { type: file.type, name: file.name, ext });
      return NextResponse.json(
        {
          error: 'Bu dosya türü desteklenmiyor.',
          details: `Yüklenen: ${file.type || ext}`,
          code: 'UNSUPPORTED_FILE_TYPE'
        },
        { status: 415 }
      );
    }

    // Dosyayı buffer'a güvenli çevirme (Sunucu çökmesini engeller)
    console.log('Converting file to buffer...');
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    console.log('Buffer created, size:', buffer.length);

    // Benzersiz dosya adı üretme (crypto.randomUUID kullanarak tam benzersizlik)
    const fileExt = file.name.split('.').pop();
    const uniqueId = crypto.randomUUID();
    const fileName = `${Date.now()}-${uniqueId}.${fileExt}`;
    const safeFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');

    // Supabase Storage'a yükleme
    console.log('Supabase Upload Başlatılıyor:', {
      fileName: safeFileName,
      originalFileName: file.name,
      fileSize: buffer.length,
      contentType: file.type,
      bucket: 'nedqr-files'
    });

    console.log('Starting Supabase upload...');
    let storageError: any = null;
    let data: any = null;
    
    try {
      const result = await supabase.storage
        .from('nedqr-files')
        .upload(safeFileName, buffer, {
          contentType: file.type,
          upsert: true,
          cacheControl: '3600'
        });
      data = result.data;
      storageError = result.error;
      console.log('Supabase upload completed');
    } catch (uploadError) {
      console.error('Supabase upload exception:', uploadError);
      storageError = uploadError;
    }

    if (storageError) {
      console.error('Supabase Detaylı Storage Hatası:', {
        message: storageError.message,
        name: storageError.name,
        statusCode: storageError.statusCode,
        fullError: storageError
      });
      try {
        const url = await saveFallback(buffer, safeFileName, file.type);
        return NextResponse.json({ success: true, url, storage: process.env.VERCEL ? 'kv' : 'local' });
      } catch (localErr) {
        console.error('Fallback upload failed:', localErr);
      }
      return NextResponse.json({ 
        error: storageError.message || 'Dosya yükleme hatası',
        details: storageError.message,
        code: storageError.statusCode || 'UPLOAD_ERROR'
      }, { status: 400 });
    }

    // Public URL alma
    console.log('Public URL Alınıyor:', { fileName: safeFileName });
    const { data: urlData } = supabase.storage
      .from('nedqr-files')
      .getPublicUrl(safeFileName);
    console.log('Public URL obtained:', urlData?.publicUrl);

    if (!urlData || !urlData.publicUrl) {
      console.error('Public URL Alınamadı:', { urlData, fileName: safeFileName });
      return NextResponse.json({ 
        error: 'Public URL alınamadı. Dosya başarıyla yüklendi ancak URL oluşturulamadı.',
        fileName: safeFileName
      }, { status: 500 });
    }

    // QR kod frontend tarafında mı yoksa burada mı üretiliyor kontrol et. 
    // Eğer api içinde qrcode kütüphanesi patlıyorsa sadece linki dönmek en temizidir:
    return NextResponse.json({ success: true, url: urlData.publicUrl });

  } catch (error: any) {
    console.error('Dosya Yükleme Hatası:', error);
    console.error('Hata detayları:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return NextResponse.json({ 
      error: error.message || 'Sunucu içi hata',
      details: error.message,
      name: error.name
    }, { status: 500 });
  }
}
