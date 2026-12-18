'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  HelpCircle, Info, FileText, ChevronRight,
  Type, Image as ImageIcon, CreditCard, Wifi, Share2, Mic, Landmark, ShoppingBag,
  Shield, Scale, Mail, BookOpen, Zap, Users, ExternalLink,
} from 'lucide-react';
import { useCounter } from '@/context/CounterContext';

export default function Footer() {
  const { globalCounter } = useCounter();

  const qrLinks = [
    { href: '/qr/metin', label: 'Metin', icon: Type },
    { href: '/qr/resim-video-belge', label: 'Resim/Video/Belge', icon: ImageIcon },
    { href: '/qr/kartvizit', label: 'Dijital Kartvizit', icon: CreditCard },
    { href: '/qr/wifi', label: 'WiFi', icon: Wifi },
    { href: '/qr/sosyal-medya', label: 'Sosyal Medya', icon: Share2 },
    { href: '/qr/ses-dosyasi', label: 'Ses Dosyası', icon: Mic },
    { href: '/qr/iban', label: 'IBAN', icon: Landmark },
    { href: '/qr/fiyat-listesi', label: 'Fiyat Listesi', icon: ShoppingBag },
    { href: '/qr/bio-link', label: 'Bio Link', icon: ExternalLink },
  ];

  const companyLinks = [
    { href: '/about', label: 'Hakkımızda', icon: Users },
    { href: '/privacy', label: 'Gizlilik Politikası', icon: Shield },
    { href: '/terms', label: 'Şartlar ve Koşullar', icon: Scale },
  ];

  const helpLinks = [
    { href: '/contact', label: 'İletişim', icon: Mail },
    { href: '/faq', label: 'SSS', icon: BookOpen },
    { href: '/blog', label: 'Blog', icon: FileText },
  ];

  const Column = ({ title, icon: Icon, items }: { title: string; icon: React.ElementType; items: typeof qrLinks }) => (
    <div>
      <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-3">
        <Icon className="w-3.5 h-3.5" />
        {title}
      </h3>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex items-center gap-2 rounded-md px-2 py-1.5 -mx-2 text-[13px] text-gray-400 hover:bg-white/[0.06] hover:text-white transition-colors"
            >
              <item.icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-300 flex-shrink-0 transition-colors" />
              <span className="truncate">{item.label}</span>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ml-auto flex-shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="border-t border-white/[0.08] bg-[#1b1b1b]">
      <div className="container mx-auto px-4 md:px-6 pt-8 pb-5">

        {/* Top row: brand + columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-3">
              <Image src="/favicon.svg" alt="NedQr" width={30} height={30} className="rounded-md" />
              <span className="text-white font-semibold text-base tracking-tight">NedQr</span>
            </Link>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Modern, ücretsiz ve güvenli QR kod çözümleri.
            </p>
            {/* counter chip */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-white/[0.05] border border-white/[0.08]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span className="text-[11px] text-gray-400">
                <span className="text-white font-semibold tabular-nums">{globalCounter.toLocaleString('tr-TR')}+</span>
                {' '}QR kod oluşturuldu
              </span>
            </div>
          </div>

          {/* QR Türleri — 2 inner columns */}
          <div className="col-span-2">
            <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-3">
              <Zap className="w-3.5 h-3.5" />
              QR Türleri
            </h3>
            <ul className="grid grid-cols-2 gap-x-4">
              {qrLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 rounded-md px-2 py-1.5 -mx-2 text-[13px] text-gray-400 hover:bg-white/[0.06] hover:text-white transition-colors"
                  >
                    <item.icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-300 flex-shrink-0 transition-colors" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Column title="Şirket" icon={Info} items={companyLinks} />
          <Column title="Yardım" icon={HelpCircle} items={helpLinks} />
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-gray-500">
            © 2026 <span className="text-gray-300 font-medium">NedQr</span> — Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-4 text-[11px] text-gray-500">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Gizlilik</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Şartlar</Link>
            <Link href="/contact" className="hover:text-gray-300 transition-colors">İletişim</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
