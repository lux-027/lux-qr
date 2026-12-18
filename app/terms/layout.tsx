import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kullanım Koşulları | NedQr',
  description: 'NedQr kullanım koşulları ve hizmet şartları. Platformu güvenli ve yasal çerçevede kullanmak için gerekli bilgiler.',
  keywords: ['nedqr kullanım koşulları', 'hizmet şartları', 'koşullar', 'kullanım'],
  openGraph: {
    title: 'Kullanım Koşulları | NedQr',
    description: 'NedQr kullanım koşulları ve hizmet şartları.',
    url: 'https://luxqrpro.site/terms',
    siteName: 'NedQr',
    locale: 'tr_TR',
    type: 'website',
    images: '/favicon.svg',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kullanım Koşulları | NedQr',
    description: 'NedQr kullanım koşulları ve hizmet şartları.',
    images: '/favicon.svg',
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
