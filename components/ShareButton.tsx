'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Copy, Check, Link2 } from 'lucide-react';
import { showNotification } from '@/components/Notification';

const SITE_URL = 'https://luxqrpro.site';
const SITE_TITLE = 'NedQr - Modern QR Kod Platformu';
const SITE_DESC = 'Dijital içeriklerinizi saniyeler içinde yüksek kaliteli QR kodlara dönüştürün!';

interface ShareButtonProps {
  variant?: 'outline' | 'solid';
  className?: string;
}

// Branded share card (canvas) — dark minimal card: logo + NEDQR,
// tagline, QR-pixel motif and the site URL at the bottom.
async function createSiteShareImage(): Promise<Blob> {
  const W = 1080, H = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const loadImage = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

  const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  ctx.fillStyle = '#141414';
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 120, 60, W / 2, 120, 700);
  glow.addColorStop(0, 'rgba(139,92,246,0.5)');
  glow.addColorStop(1, 'rgba(139,92,246,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  try { await document.fonts.load('800 96px Orbitron'); } catch {}

  // Logo tile
  try {
    const logo = await loadImage('/favicon.svg');
    ctx.drawImage(logo, (W - 150) / 2, 210, 150, 150);
  } catch { /* ignore */ }

  // Wordmark
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 92px Orbitron, "Arial Black", sans-serif';
  ctx.fillText('NEDQR', W / 2, 440);

  // Tagline
  ctx.fillStyle = '#9ca3af';
  ctx.font = '400 36px "Segoe UI", sans-serif';
  ctx.fillText('Dijital içeriklerinizi saniyeler içinde', W / 2, 540);
  ctx.fillText('QR kodlara dönüştürün — ücretsiz', W / 2, 595);

  // QR-pixel motif (decorative scan-frame)
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  const fx = W / 2 - 140, fy = 680, fs = 280;
  ctx.beginPath();
  ctx.moveTo(fx, fy + 52); ctx.lineTo(fx, fy + 20); ctx.quadraticCurveTo(fx, fy, fx + 20, fy); ctx.lineTo(fx + 52, fy);
  ctx.moveTo(fx + fs - 52, fy + fs); ctx.lineTo(fx + fs - 20, fy + fs); ctx.quadraticCurveTo(fx + fs, fy + fs, fx + fs, fy + fs - 20); ctx.lineTo(fx + fs, fy + fs - 52);
  ctx.stroke();
  ctx.fillStyle = '#c084fc';
  const px = 34, gap = 14;
  [[0, 0], [1, 0], [0, 1], [2, 0]].forEach(([cx, cy]) => {
    roundRect(fx + 60 + cx * (px + gap), fy + fs - 70 - cy * (px + gap), px, px, 8);
    ctx.fill();
  });
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(fx + 175, fy + 175); ctx.lineTo(fx + 235, fy + 115);
  ctx.moveTo(fx + 205, fy + 105); ctx.lineTo(fx + 245, fy + 105); ctx.lineTo(fx + 245, fy + 145);
  ctx.stroke();

  // URL bar
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  roundRect(W / 2 - 280, H - 160, 560, 72, 36);
  ctx.fill();
  ctx.fillStyle = '#e5e7eb';
  ctx.font = '600 36px "Segoe UI", sans-serif';
  ctx.fillText(SITE_URL.replace(/^https?:\/\//, ''), W / 2, H - 122);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b!), 'image/png'));
}

export default function ShareButton({ variant = 'outline', className = '' }: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      showNotification('Link panoya kopyalandı!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const shareOptions = [
    {
      label: 'WhatsApp',
      bg: '#25d366',
      href: `https://wa.me/?text=${encodeURIComponent(SITE_DESC + ' ' + SITE_URL)}`,
      logo: (
        <svg viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8" fill="white">
          <path d="M16 2.9A13.1 13.1 0 0 0 4.1 20.1L2 30l10.2-2.1A13.1 13.1 0 1 0 16 2.9zm0 23.9a10.8 10.8 0 0 1-5.5-1.5l-.4-.2-6 1.6 1.6-5.8-.3-.4A10.8 10.8 0 1 1 16 26.8zm5.9-8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.5 8.5 0 0 1-4.3-3.7c-.3-.5.3-.5.9-1.6a.6.6 0 0 0 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4c.2.2 2.4 3.7 5.9 5.2a6.7 6.7 0 0 0 3.9.7 3.4 3.4 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c-.2-.2-.4-.3-.7-.4z"/>
        </svg>
      ),
    },
    {
      label: 'Telegram',
      bg: '#2aabee',
      href: `https://t.me/share/url?url=${encodeURIComponent(SITE_URL)}&text=${encodeURIComponent(SITE_DESC)}`,
      logo: (
        <svg viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8" fill="white">
          <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm6.9 9.5-2.3 10.8c-.2.8-.7 1-1.3.6l-3.5-2.6-1.7 1.6a.9.9 0 0 1-.7.4l.2-3.6 5.8-5.2c.3-.2 0-.4-.3-.2L10.5 18.5 7 17.4c-.8-.2-.8-.8.2-1.2l13.6-5.2c.6-.3 1.3.1 1.1 1.5z"/>
        </svg>
      ),
    },
    {
      label: 'X',
      bg: '#000000',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(SITE_DESC)}&url=${encodeURIComponent(SITE_URL)}`,
      logo: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7" fill="white">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      label: 'Diğer',
      bg: '#4b5563',
      href: null as string | null,
      logo: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(true)}
        className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 flex-shrink-0 ${
          variant === 'solid'
            ? 'text-[#c084fc] hover:text-[#d8b4fe]'
            : 'bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10'
        } ${className}`}
        title="Siteyi Paylaş"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" strokeLinecap="round" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" strokeLinecap="round" />
        </svg>
      </button>

      {/* Modal backdrop — rendered in body via portal */}
      {mounted && open && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.40)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          {/* Modal card */}
          <div className="relative w-[92%] max-w-[320px] md:max-w-[420px] rounded-3xl overflow-hidden"
            style={{
              background: '#2b2b2b',
              boxShadow: '0 -8px 40px rgba(0,0,0,0.18), 0 24px 64px rgba(0,0,0,0.12)',
            }}>

            {/* ── App header ── */}
            <div className="flex items-center gap-3 px-4 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4 md:px-6 md:pt-6 md:pb-5"
              style={{ background: 'linear-gradient(135deg,#4f46e5 0%,#7c3aed 60%,#0891b2 100%)' }}>
              {/* close X */}
              <button onClick={() => setOpen(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-5 md:right-5 w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.20)' }}>
                <X className="w-3.5 h-3.5 text-white" />
              </button>
              {/* logo */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                style={{ background: 'rgba(255,255,255,0.18)', border: '1.5px solid rgba(255,255,255,0.30)' }}>
                <img src="/favicon.svg" alt="NedQr" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 drop-shadow" />
              </div>
              <div className="min-w-0">
                <p className="text-white font-black text-sm sm:text-base md:text-lg leading-tight">NedQr</p>
                <p className="text-white/70 text-[11px] sm:text-xs md:text-sm font-medium leading-tight">Ücretsiz QR Kod Platformu</p>
                <p className="text-white/50 text-[10px] font-mono mt-0.5 truncate">{SITE_URL}</p>
              </div>
            </div>

            {/* ── PAYLAŞ label ── */}
            <div className="pt-4 pb-2 px-4 sm:pt-5 sm:pb-3 sm:px-5 md:pt-6 md:pb-4 md:px-6">
              <p className="text-[10px] sm:text-[11px] md:text-xs font-black uppercase tracking-[0.16em] text-gray-400 text-center">Paylaş</p>
            </div>

            {/* ── Share icon grid ── */}
            <div className="grid grid-cols-4 gap-2 md:gap-3 px-4 pb-4 sm:px-5 sm:pb-5 md:px-6 md:pb-6">
              {shareOptions.map(({ label, bg, logo, href }) => (
                href ? (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 group">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center shadow-md transition-transform duration-150 group-hover:scale-105"
                      style={{ background: bg }}>
                      {logo}
                    </div>
                    <span className="text-[10px] sm:text-[11px] md:text-xs text-gray-400 font-medium">{label}</span>
                  </a>
                ) : (
                  <button key={label}
                    onClick={async () => {
                      if (!navigator.share) return;
                      try {
                        const blob = await createSiteShareImage();
                        // @ts-ignore - File constructor type issue
                        const file = new File([blob], 'nedqr.png', { type: 'image/png' });
                        const data = { title: 'NedQr', text: SITE_DESC, url: SITE_URL, files: [file] };
                        if (navigator.canShare && navigator.canShare(data)) {
                          await navigator.share(data);
                          return;
                        }
                        if (navigator.canShare && navigator.canShare({ files: [file] })) {
                          await navigator.share({ title: 'NedQr', files: [file] });
                          return;
                        }
                      } catch { /* fall through to url-only share */ }
                      try { await navigator.share({ title: 'NedQr', text: SITE_DESC, url: SITE_URL }); } catch {}
                    }}
                    className="flex flex-col items-center gap-2 group">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center shadow-md transition-transform duration-150 group-hover:scale-105"
                      style={{ background: bg }}>
                      {logo}
                    </div>
                    <span className="text-[10px] sm:text-[11px] md:text-xs text-gray-400 font-medium">{label}</span>
                  </button>
                )
              ))}
            </div>

            {/* ── URL copy row ── */}
            <div className="mx-4 mb-3 sm:mx-5 sm:mb-4 md:mx-6 md:mb-5 flex items-center gap-2 px-3 py-2.5 md:px-4 md:py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid #e5e7eb' }}>
              <Link2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400 flex-shrink-0" />
              <span className="text-xs md:text-sm text-gray-400 font-mono flex-1 truncate">{SITE_URL}</span>
              <button onClick={copyLink}
                className="flex-shrink-0 p-1 rounded-lg transition-colors hover:bg-white/15">
                {copied
                  ? <Check className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" />
                  : <Copy className="w-4 h-4 md:w-5 md:h-5 text-indigo-400" />}
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}
    </>
  );
}
