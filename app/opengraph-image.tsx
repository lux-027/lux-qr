import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'NedQr — Ücretsiz QR Kod Oluşturucu';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#141414',
          position: 'relative',
        }}
      >
        {/* soft purple glow */}
        <div
          style={{
            position: 'absolute',
            top: -260,
            left: '50%',
            width: 900,
            height: 700,
            marginLeft: -450,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0) 70%)',
            display: 'flex',
          }}
        />
        {/* logo */}
        <svg width="150" height="150" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#5b21b6" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="12" fill="url(#g)" />
          <path d="M11 19 v-5 a3 3 0 0 1 3-3 h5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M37 29 v5 a3 3 0 0 1-3 3 h-5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity="0.7" />
          <rect x="11" y="25" width="6" height="6" rx="1.5" fill="#fff" />
          <rect x="11" y="33" width="6" height="6" rx="1.5" fill="#fff" opacity="0.65" />
          <rect x="19" y="33" width="6" height="6" rx="1.5" fill="#fff" opacity="0.85" />
          <path d="M27 27 L38 16" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 15 h9 v9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div
          style={{
            marginTop: 34,
            fontSize: 82,
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: 4,
            display: 'flex',
          }}
        >
          NEDQR
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 30,
            color: '#9ca3af',
            display: 'flex',
          }}
        >
          Ücretsiz QR Kod Oluşturucu — WiFi, Kartvizit, Sosyal Medya
        </div>
        <div
          style={{
            marginTop: 44,
            fontSize: 26,
            color: '#c084fc',
            display: 'flex',
            padding: '12px 34px',
            borderRadius: 40,
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          luxqrpro.site
        </div>
      </div>
    ),
    { ...size }
  );
}
