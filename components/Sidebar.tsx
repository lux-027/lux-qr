'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe2, QrCode, FileText, MessageSquare, Phone, Scale, Lock, Info, Type, CreditCard, Wifi, Share2, Mic, Landmark, Image as ImageIcon, ShoppingBag, ExternalLink, ChevronLeft, ChevronRight} from 'lucide-react';
import NextImage from 'next/image';
import ShareButton from './ShareButton';
import { useState, useEffect } from 'react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  isCollapsed?: boolean;
  setIsCollapsed?: (isCollapsed: boolean) => void;
}

type NavItem = { href: string; label: string; icon: React.ElementType; color: string };

// Fluent-style nav link: subtle hover fill, thin left accent bar when active
function NavLink({ item, pathname, onNavigate, accent = 'blue', compact = false }: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
  accent?: 'blue' | 'purple';
  compact?: boolean;
}) {
  const isActive = pathname === item.href;
  const accentText = accent === 'purple' ? 'text-purple-300' : 'text-blue-300';
  const accentIcon = accent === 'purple' ? 'text-purple-400' : 'text-blue-400';
  const accentBar = accent === 'purple' ? 'bg-purple-400' : 'bg-[#4cc2ff]';

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`relative flex items-center gap-2.5 rounded-md transition-colors duration-150 ${
        compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
      } ${
        isActive
          ? `bg-white/[0.09] ${accentText} font-semibold`
          : 'text-gray-300 hover:bg-white/[0.06] hover:text-white'
      }`}
    >
      {isActive && (
        <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full ${accentBar}`} />
      )}
      <item.icon className={`w-4 h-4 shrink-0 ${isActive ? accentIcon : item.color}`} />
      <span className="text-[13px] font-medium">{item.label}</span>
    </Link>
  );
}

export default function Sidebar({ isOpen, setIsOpen, isCollapsed = false, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();

  const basicHrefs = ['/qr/metin', '/qr/resim-video-belge', '/qr/ses-dosyasi', '/qr/wifi', '/qr/iban'];
  const advancedHrefs = ['/qr/kartvizit', '/qr/sosyal-medya', '/qr/fiyat-listesi', '/qr/bio-link'];

  const [qrOpen, setQrOpen] = useState(false);
  const [qrOpen2, setQrOpen2] = useState(false);
  const [expandReady, setExpandReady] = useState(false);

  const mainItems: NavItem[] = [
    { href: '/', label: 'Ana Sayfa', icon: Globe2, color: 'text-gray-400' },
  ];

  // Auto-open the category that contains the current route
  useEffect(() => {
    if (basicHrefs.includes(pathname)) setQrOpen(true);
    else if (advancedHrefs.includes(pathname)) setQrOpen2(true);
  }, [pathname]);

  // Show expand button only after sidebar closing transition finishes
  useEffect(() => {
    if (!isCollapsed) {
      setExpandReady(false);
      return;
    }
    const timer = setTimeout(() => setExpandReady(true), 350);
    return () => clearTimeout(timer);
  }, [isCollapsed]);

  const qrItemsBasic: NavItem[] = [
    { href: '/qr/metin', label: 'Metin', icon: Type, color: 'text-blue-400' },
    { href: '/qr/resim-video-belge', label: 'Resim/Video/Belge', icon: ImageIcon, color: 'text-violet-400' },
    { href: '/qr/ses-dosyasi', label: 'Ses Dosyası', icon: Mic, color: 'text-orange-400' },
    { href: '/qr/wifi', label: 'WiFi', icon: Wifi, color: 'text-emerald-400' },
    { href: '/qr/iban', label: 'IBAN', icon: Landmark, color: 'text-yellow-400' },
  ];

  const qrItemsAdvanced: NavItem[] = [
    { href: '/qr/kartvizit', label: 'Kartvizit', icon: CreditCard, color: 'text-cyan-400' },
    { href: '/qr/sosyal-medya', label: 'Sosyal Medya', icon: Share2, color: 'text-pink-400' },
    { href: '/qr/fiyat-listesi', label: 'Fiyat Listesi', icon: ShoppingBag, color: 'text-rose-400' },
    { href: '/qr/bio-link', label: 'Bio Link', icon: ExternalLink, color: 'text-emerald-400' },
  ];

  const otherItems: NavItem[] = [
    { href: '/blog', label: 'NedQr Blog', icon: FileText, color: 'text-gray-400' },
    { href: '/faq', label: 'SSS', icon: MessageSquare, color: 'text-gray-400' },
    { href: '/contact', label: 'İletişim', icon: Phone, color: 'text-gray-400' },
  ];

  const legalItems: NavItem[] = [
    { href: '/terms', label: 'Kullanım Şartları', icon: FileText, color: 'text-gray-500' },
    { href: '/privacy', label: 'Gizlilik Politikası', icon: Lock, color: 'text-gray-500' },
    { href: '/about', label: 'Hakkımızda', icon: Info, color: 'text-gray-500' },
  ];

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <p className="px-3 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 select-none">
      {children}
    </p>
  );

  const CategoryGroup = ({ label, items, open, onToggle, accent, tint }: {
    label: string;
    items: NavItem[];
    open: boolean;
    onToggle: () => void;
    accent: 'blue' | 'purple';
    tint: string;
  }) => (
    <div>
      <button
        onClick={onToggle}
        className={`cursor-pointer w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors duration-150 ${
          open ? 'text-white bg-white/[0.06]' : 'text-gray-300 hover:bg-white/[0.06] hover:text-white'
        }`}
      >
        <ChevronRight className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${open ? 'rotate-90' : ''}`} />
        <QrCode className={`w-4 h-4 ${tint}`} />
        <span>{label}</span>
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="mt-0.5 ml-[19px] pl-3 border-l border-white/10 space-y-0.5">
          {items.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} onNavigate={() => setIsOpen(false)} accent={accent} compact />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Overlay - Only on mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
        />
      )}

      {/* Sidebar - Fixed on desktop, overlay on mobile */}
      <div
        className={`fixed top-0 left-0 h-full w-60 bg-[#1f1f1f]/95 backdrop-blur-md z-50 border-r border-white/[0.08] shadow-xl transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isCollapsed ? 'md:-translate-x-full' : 'md:translate-x-0'}`}
      >
        {/* Desktop collapse tab */}
        <button
          type="button"
          onClick={() => setIsCollapsed?.(!isCollapsed)}
          className={`hidden ${isCollapsed ? 'md:hidden' : 'md:flex'} absolute -right-4 top-1/2 -translate-y-1/2 z-50 w-8 h-12 rounded-md bg-[#2b2b2b] border border-white/15 text-gray-300 shadow-lg items-center justify-center hover:bg-[#383838] hover:text-white transition-colors`}
          aria-label="Sol barı daralt"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Logo */}
        <div className="px-4 pt-5 pb-4 border-b border-white/[0.08]">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <NextImage src="/favicon.svg" alt="NedQr" width={32} height={32} className="rounded-md" />
              <span className="text-lg font-semibold text-white tracking-tight">NedQr</span>
            </Link>
            <div className="hidden md:block">
              <ShareButton variant="solid" className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2 px-2 bg-transparent">
          <nav>
            {mainItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                pathname={pathname}
                onNavigate={() => setIsOpen(false)}
                accent="blue"
              />
            ))}

            <SectionLabel>QR Türleri</SectionLabel>
            <CategoryGroup
              label="Temel QR Türleri"
              items={qrItemsBasic}
              open={qrOpen}
              onToggle={() => { setQrOpen(o => !o); setQrOpen2(false); }}
              accent="blue"
              tint="text-blue-400"
            />
            <CategoryGroup
              label="Gelişmiş QR Türleri"
              items={qrItemsAdvanced}
              open={qrOpen2}
              onToggle={() => { setQrOpen2(o => !o); setQrOpen(false); }}
              accent="purple"
              tint="text-purple-400"
            />

            <SectionLabel>Sayfalar</SectionLabel>
            {otherItems.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} onNavigate={() => setIsOpen(false)} />
            ))}
          </nav>
        </div>

        {/* Legal Section - Fixed at bottom */}
        <div className="border-t border-white/[0.08]">
          <div className="px-2 pt-2 pb-1">
            <div className="flex items-center gap-1.5 mb-1 px-2.5">
              <Scale className="w-3.5 h-3.5 text-gray-500" />
              <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-[0.14em]">Yasal</p>
            </div>
            <nav className="space-y-0.5">
              {legalItems.map((item) => (
                <NavLink key={item.href} item={item} pathname={pathname} onNavigate={() => setIsOpen(false)} compact />
              ))}
            </nav>
          </div>

          {/* Copyright */}
          <div className="px-4 py-3 border-t border-white/[0.06]">
            <p className="text-[11px] text-gray-500 text-center">
              © 2026 NedQr. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </div>

      {/* Desktop expand tab when collapsed */}
      <button
        type="button"
        onClick={() => setIsCollapsed?.(false)}
        className={`hidden md:fixed md:left-0 md:top-1/2 md:-translate-y-1/2 md:z-50 md:w-8 md:h-12 md:rounded-r-md md:bg-[#2b2b2b] md:text-gray-300 md:border md:border-l-0 md:border-white/15 md:shadow-lg md:items-center md:justify-center md:hover:bg-[#383838] md:hover:text-white md:transition-colors ${expandReady ? 'md:flex' : 'md:hidden'}`}
        aria-label="Sol barı aç"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </>
  );
}
