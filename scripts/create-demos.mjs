// Creates demo QR records (all types) in the shared Upstash KV + uploads demo files to KV.
// Usage: node scripts/create-demos.mjs
import { readFileSync } from 'node:fs';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url)) + '/..';

// --- load .env.local ---
const env = readFileSync(path.join(root, '.env.local'), 'utf8');
for (const line of env.split('\n')) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].trim();
}

const { kv } = await import('@vercel/kv');

// ---------- tiny PNG encoder (no deps) ----------
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const t = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
};
const makePng = (w, h, px) => {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0;
    for (let x = 0; x < w; x++) {
      const [r, g, b] = px(x, y);
      const i = y * (w * 3 + 1) + 1 + x * 3;
      raw[i] = r; raw[i + 1] = g; raw[i + 2] = b;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
};
const grad = (c1, c2) => (x, y) => {
  const t = (x + y) / 2 / 360; // w=480 h=240
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * t),
    Math.round(c1[1] + (c2[1] - c1[1]) * t),
    Math.round(c1[2] + (c2[2] - c1[2]) * t),
  ];
};

// ---------- minimal valid PDF ----------
function makePdf(text) {
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${text.length + 40} >>\nstream\nBT /F1 20 Tf 72 770 Td (${text}) Tj ET\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objs.forEach((o, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((o) => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, 'latin1');
}

// ---------- upload a buffer to KV (served at /api/uploads/<name>) ----------
const uploadToKv = async (name, buf, type) => {
  await kv.set(`upload:${name}`, { data: buf.toString('base64'), type });
  return `/api/uploads/${name}`;
};

// ---------- QR record ----------
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://luxqrpro.site';
const ttl = 365 * 24 * 60 * 60; // 12 months
const expiresAt = new Date(Date.now() + ttl * 1000).toISOString();

const addQr = async ({ id, content, contentType, fileName = null, filePath = null, note = null }) => {
  const rec = {
    id, content, contentType, fileName, filePath, note,
    expiresAt, createdAt: new Date().toISOString(),
    viewUrl: `${baseUrl}/view/${id}`,
  };
  await kv.set(`qr:${id}`, rec, { ex: ttl });
  await kv.sadd('qr:all', id);
  await kv.incr('global:counter');
  return rec;
};

// ---------- demo files ----------
const avatarPng = makePng(128, 128, grad([76, 194, 255], [168, 85, 247]));
const avatarDataUri = `data:image/png;base64,${avatarPng.toString('base64')}`;
const img1 = await uploadToKv('demo-resim-1.png', makePng(480, 240, grad([99, 102, 241], [168, 85, 247])), 'image/png');
const img2 = await uploadToKv('demo-resim-2.png', makePng(480, 240, grad([16, 185, 129], [6, 182, 212])), 'image/png');
const img3 = await uploadToKv('demo-resim-3.png', makePng(480, 240, grad([245, 158, 11], [239, 68, 68])), 'image/png');
const pdfUrl = await uploadToKv('demo-belge.pdf', makePdf('NedQr Demo Belge'), 'application/pdf');
console.log('files:', img1, img2, img3, pdfUrl);

const videoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const audioUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

const u = () => crypto.randomUUID();
const demos = [
  { key: 'metin', title: 'Metin', id: u(), contentType: 'text',
    content: 'Bu bir NedQr demo metin QR kodudur.\nIkinci satir: tarama sonrasi gorunen metin icerigi boyle gorunur.',
    note: 'Demo metin QR' },
  { key: 'resim-tekli', title: 'Tekli Resim', id: u(), contentType: 'image',
    content: img1, fileName: 'demo-resim-1.png', filePath: img1, note: 'Demo tekli resim' },
  { key: 'resim-coklu', title: 'Çoklu Resim (3)', id: u(), contentType: 'image',
    content: img1, fileName: 'demo-resim-1.png',
    filePath: JSON.stringify([
      { name: 'demo-resim-1.png', url: img1 },
      { name: 'demo-resim-2.png', url: img2 },
      { name: 'demo-resim-3.png', url: img3 },
    ]), note: 'Demo çoklu resim (3 görsel)' },
  { key: 'video', title: 'Video', id: u(), contentType: 'video',
    content: videoUrl, fileName: 'demo-video.mp4', filePath: videoUrl, note: 'Demo video' },
  { key: 'belge', title: 'Belge (PDF)', id: u(), contentType: 'file',
    content: 'demo-belge.pdf', fileName: 'demo-belge.pdf', filePath: pdfUrl, note: 'Demo belge' },
  { key: 'ses', title: 'Ses Dosyası', id: u(), contentType: 'file',
    content: 'demo-ses.mp3', fileName: 'demo-ses.mp3', filePath: audioUrl, note: 'Demo ses dosyası' },
  { key: 'wifi', title: 'WiFi', id: u(), contentType: 'text',
    content: 'WIFI:S:NedQr-Cafe;T:WPA;P:demo12345;H:false;;', note: 'Demo WiFi ağı' },
  { key: 'iban', title: 'IBAN', id: u(), contentType: 'iban',
    content: ['SCT', '<BENM>+Demo Hesap', '<ADDD>+', '<IBAN>+TR330006100519786457841326',
      '<BIC>+', '<CCY>+', '<PURP>+', '<REMI>+IBAN Transferi'].join('\n'),
    note: 'IBAN:TR330006100519786457841326|BANKA:Demo Bankası|HESAP:Demo Hesap|||Demo IBAN QR' },
  { key: 'kartvizit', title: 'Kartvizit', id: u(), contentType: 'text',
    content: ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Demo Kullanıcı', 'N:Kullanıcı;Demo;;;',
      'TEL:+905551112233', 'EMAIL:demo@nedqr.site', 'ORG:NedQr Demo', 'TITLE:Demo Ünvan',
      'URL:https://luxqrpro.site', 'ADR:;;Demo Adres;;;;',
      `PHOTO;VALUE=URI:${avatarDataUri}`, 'END:VCARD'].join('\n'),
    note: 'Demo kartvizit' },
  { key: 'sosyal', title: 'Sosyal Medya', id: u(), contentType: 'text',
    content: 'https://www.instagram.com/nedqr', note: 'Demo sosyal medya' },
  { key: 'fiyat', title: 'Fiyat Listesi', id: u(), contentType: 'price-list',
    content: JSON.stringify({
      brandName: 'Cafe Demo', brandDescription: 'Demo kafe fiyat listesi', currency: 'TL',
      logoUrl: '', address: 'Demo Mah. Demo Cad. No:1', city: 'İstanbul',
      mapsUrl: 'https://maps.google.com', phone: '+905551112233',
      instagram: 'https://www.instagram.com/nedqr', website: 'https://luxqrpro.site',
      categories: [
        { id: 'c1', name: 'Sıcak İçecekler', items: [
          { id: 'i1', name: 'Türk Kahvesi', price: '60', discount: '', description: 'Geleneksel', imageUrl: '' },
          { id: 'i2', name: 'Latte', price: '90', discount: '75', description: 'Sütlü espresso', imageUrl: '' },
          { id: 'i3', name: 'Çay', price: '30', discount: '', description: '', imageUrl: '' },
        ]},
        { id: 'c2', name: 'Tatlılar', items: [
          { id: 'i4', name: 'Cheesecake', price: '120', discount: '', description: 'Limonlu', imageUrl: '' },
          { id: 'i5', name: 'Tiramisu', price: '130', discount: '110', description: '', imageUrl: '' },
        ]},
      ],
    }), note: 'Demo fiyat listesi' },
  { key: 'biolink', title: 'Bio Link', id: `nedqrdemo-${Math.random().toString(36).substring(2, 6)}`,
    contentType: 'bio-link',
    content: JSON.stringify({
      title: 'NedQr Demo', username: 'nedqrdemo', logoUrl: `${baseUrl}/nedqr-logo.svg`,
      background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
      links: [
        { id: 'l1', title: 'Web Sitemiz', url: 'https://luxqrpro.site' },
        { id: 'l2', title: 'Instagram', url: 'https://www.instagram.com/nedqr' },
        { id: 'l3', title: 'YouTube', url: 'https://www.youtube.com/@nedqr' },
      ],
    }), note: 'Demo bio link' },
];

const results = [];
for (const d of demos) {
  await addQr(d);
  results.push(d);
  console.log(`OK ${d.key}: /view/${d.id}  (/qr/${d.id})`);
}

// ---------- write demo page data ----------
const list = results.map((d) => `  { key: '${d.key}', title: '${d.title.replace(/'/g, "\\'")}', id: '${d.id}' },`).join('\n');
const pageTs = `// AUTO-GENERATED by scripts/create-demos.mjs — ${new Date().toISOString()}
export const DEMO_QRS = [
${list}
];
`;
const { writeFileSync, mkdirSync } = await import('node:fs');
mkdirSync(path.join(root, 'app/demo'), { recursive: true });
writeFileSync(path.join(root, 'app/demo/demos.ts'), pageTs);
console.log('wrote app/demo/demos.ts');
