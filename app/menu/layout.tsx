import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dijital Menü | NedQr',
  description: 'NedQr ile oluşturulmuş dijital menü. Restoran, kafe ve hizmet listelerini kolayca görüntüleyin.',
  openGraph: {
    title: 'Dijital Menü | NedQr',
    description: 'NedQr ile oluşturulmuş dijital menü. Restoran, kafe ve hizmet listelerini kolayca görüntüleyin.',
    siteName: 'NedQr',
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dijital Menü | NedQr',
    description: 'NedQr ile oluşturulmuş dijital menü. Restoran, kafe ve hizmet listelerini kolayca görüntüleyin.',
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#262626]">{children}</div>;
}
