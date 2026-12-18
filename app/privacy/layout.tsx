import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası | NedQr',
  description: 'NedQr gizlilik politikası. Verilerinizin nasıl toplandığı, saklandığı ve korunduğu hakkında bilgi edinin.',
  keywords: ['nedqr gizlilik politikası', 'gizlilik', 'veri koruma', 'kvkk'],
  openGraph: {
    title: 'Gizlilik Politikası | NedQr',
    description: 'NedQr gizlilik politikası. Verilerinizin nasıl toplandığı, saklandığı ve korunduğu hakkında bilgi edinin.',
    url: 'https://luxqrpro.site/privacy',
    siteName: 'NedQr',
    locale: 'tr_TR',
    type: 'website',
    images: '/favicon.svg',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gizlilik Politikası | NedQr',
    description: 'NedQr gizlilik politikası. Verilerinizin nasıl toplandığı, saklandığı ve korunduğu hakkında bilgi edinin.',
    images: '/favicon.svg',
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
