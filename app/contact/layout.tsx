import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'İletişim | NedQr',
  description: 'NedQr ekibiyle iletişime geçin. QR kod oluşturma, iş birliği ve teknik destek için bize ulaşın.',
  keywords: ['nedqr iletişim', 'destek', 'qr kod destek', 'iş birliği', 'iletişim'],
  openGraph: {
    title: 'İletişim | NedQr',
    description: 'NedQr ekibiyle iletişime geçin. QR kod oluşturma, iş birliği ve teknik destek için bize ulaşın.',
    url: 'https://luxqrpro.site/contact',
    siteName: 'NedQr',
    locale: 'tr_TR',
    type: 'website',
    images: '/favicon.svg',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'İletişim | NedQr',
    description: 'NedQr ekibiyle iletişime geçin. QR kod oluşturma, iş birliği ve teknik destek için bize ulaşın.',
    images: '/favicon.svg',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
