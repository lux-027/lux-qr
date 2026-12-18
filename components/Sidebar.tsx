'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe2, QrCode, FileText, MessageSquare, Phone, Lock, Info, Type, CreditCard, Wifi, Share2, Mic, Landmark, Image as ImageIcon, ShoppingBag, ExternalLink, ChevronLeft, ChevronRight, ArrowLeft} from 'lucide-react';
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

// Fluent nav item — icon on top, label below (Clipchamp-style rail item)
function NavLink({ item, pathname, onNavigate, compact = false }: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const isActive = pathname === item.href;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`relative flex flex-col items-center justify-center gap-1 md:gap-1.5 rounded-lg transition-colors duration-150 ${
        compact ? 'px-2 py-1.5 md:py-2' : 'px-2 py-2 md:py-3'
      } ${
        isActive
          ? 'bg-white/[0.09] text-white'
          : 'text-gray-400 hover:bg-white/[0.05] hover:text-white'
      }`}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-full bg-[#c084fc]" />
      )}
      <item.icon className={`${compact ? 'w-3.5 h-3.5 md:w-4 md:h-4' : 'w-4 h-4 md:w-5 md:h-5'} shrink-0 ${isActive ? 'text-[#c084fc]' : item.color}`} />
      <span className={`${compact ? 'text-[8px] md:text-[9px]' : 'text-[10px] md:text-[11.5px]'} font-medium text-center leading-tight`}>{item.label}</span>
    </Link>
  );
}

// Same stacked style for non-link buttons (e.g. "QR Türleri" view switcher)
function NavButton({ icon: Icon, label, color, onClick, trailing }: {
  icon: React.ElementType;
  label: string;
  color: string;
  onClick: () => void;
  trailing?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="relative w-full flex flex-col items-center justify-center gap-1 md:gap-1.5 rounded-lg px-2 py-2 md:py-3 text-gray-400 hover:bg-white/[0.05] hover:text-white transition-colors duration-150"
    >
      <Icon className={`w-4 h-4 md:w-5 md:h-5 shrink-0 ${color}`} />
      <span className="text-[10px] md:text-[11.5px] font-medium text-center leading-tight flex items-center gap-1">
        {label}
        {trailing}
      </span>
    </button>
  );
}

export default function Sidebar({ isOpen, setIsOpen, isCollapsed = false, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();

  const [view, setView] = useState<'main' | 'qr'>('main');
  const [expandReady, setExpandReady] = useState(false);

  // Land on the QR list when the current page is a QR-type page
  useEffect(() => {
    setView(pathname.startsWith('/qr/') ? 'qr' : 'main');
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

  const mainItems: NavItem[] = [
    { href: '/', label: 'Ana Sayfa', icon: Globe2, color: 'text-gray-400' },
    { href: '/blog', label: 'NedQr Blog', icon: FileText, color: 'text-gray-400' },
    { href: '/faq', label: 'SSS', icon: MessageSquare, color: 'text-gray-400' },
    { href: '/contact', label: 'İletişim', icon: Phone, color: 'text-gray-400' },
  ];

  const legalItems: NavItem[] = [
    { href: '/terms', label: 'Şartlar', icon: FileText, color: 'text-gray-500' },
    { href: '/privacy', label: 'Gizlilik', icon: Lock, color: 'text-gray-500' },
    { href: '/about', label: 'Hakkımızda', icon: Info, color: 'text-gray-500' },
  ];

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
        className={`fixed top-0 left-0 h-full w-28 bg-[#1f1f1f]/95 backdrop-blur-md z-50 border-r border-white/[0.08] shadow-xl transition-transform duration-300 ease-in-out flex flex-col ${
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
        <div className="px-2 pt-3 pb-2 md:pt-4 md:pb-3 border-b border-white/[0.08]">
          <div className="flex flex-col items-center gap-1.5 md:gap-2">
            <Link href="/" className="flex flex-col items-center gap-1 md:gap-1.5">
              <NextImage src="/favicon.svg" alt="NedQr" width={38} height={38} className="rounded-md w-[34px] h-[34px] md:w-[38px] md:h-[38px]" />
              <span className="text-xs md:text-sm font-brand text-white">NedQr</span>
            </Link>
            <ShareButton variant="solid" className="w-7 h-7 rounded-lg hidden md:flex" />
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2 px-2 bg-transparent">
          {view === 'main' ? (
            <nav className="space-y-1">
              {mainItems.slice(0, 1).map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setIsOpen(false)}
                />
              ))}
              <NavButton
                icon={QrCode}
                label="QR Türleri"
                color="text-[#c084fc]"
                onClick={() => setView('qr')}
                trailing={<ChevronRight className="w-3.5 h-3.5 text-gray-500" />}
              />
              {mainItems.slice(1).map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setIsOpen(false)}
                />
              ))}
            </nav>
          ) : (
            <nav className="space-y-1">
              <NavLink
                item={mainItems[0]}
                pathname={pathname}
                onNavigate={() => setIsOpen(false)}
              />
              <button
                onClick={() => setView('main')}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 mb-2 text-[10.5px] font-medium text-gray-400 hover:bg-white/[0.05] hover:text-white transition-colors duration-150 border border-dashed border-white/[0.12]"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#4cc2ff]" />
                Geri
              </button>
              <p className="px-2 pb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-gray-600 text-center select-none">Temel</p>
              {qrItemsBasic.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setIsOpen(false)}
                />
              ))}
              <div className="flex items-center gap-2 px-2 pt-3 pb-1 select-none">
                <span className="flex-1 h-px bg-white/[0.08]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-gray-600">Gelişmiş</span>
                <span className="flex-1 h-px bg-white/[0.08]" />
              </div>
              {qrItemsAdvanced.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setIsOpen(false)}
                />
              ))}
            </nav>
          )}
        </div>

        {/* Legal Section - Fixed at bottom */}
        <div className="border-t border-white/[0.08]">
          <div className="px-2 pt-2 pb-1">
            <nav className="space-y-0.5">
              {legalItems.map((item) => (
                <NavLink key={item.href} item={item} pathname={pathname} onNavigate={() => setIsOpen(false)} compact />
              ))}
            </nav>
          </div>

          {/* Copyright */}
          <div className="px-2 py-2.5 border-t border-white/[0.06]">
            <p className="text-[10px] text-gray-500 text-center">
              © 2026 NedQr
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
