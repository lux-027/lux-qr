import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
        }}
      >
        <svg
          width="180"
          height="180"
          viewBox="0 0 48 48"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g11b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#5b21b6" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="12" fill="url(#g11b)" />
          <path d="M11 19 v-5 a3 3 0 0 1 3-3 h5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M37 29 v5 a3 3 0 0 1-3 3 h-5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity="0.7" />
          <rect x="11" y="25" width="6" height="6" rx="1.5" fill="#fff" />
          <rect x="11" y="33" width="6" height="6" rx="1.5" fill="#fff" opacity="0.65" />
          <rect x="19" y="33" width="6" height="6" rx="1.5" fill="#fff" opacity="0.85" />
          <path d="M27 27 L38 16" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 15 h9 v9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
