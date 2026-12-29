'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe2, QrCode, FileText, MessageSquare, Phone, Lock, Info, ChevronLeft, ChevronRight} from 'lucide-react';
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
function NavLink({ item, pathname, onNavigate, compact = false, trailing }: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
  compact?: boolean;
  trailing?: React.ReactNode;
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
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-[#c084fc]" />
      )}
      <item.icon className={`${compact ? 'w-3.5 h-3.5 md:w-4 md:h-4' : 'w-4 h-4 md:w-5 md:h-5'} shrink-0 ${isActive ? 'text-[#c084fc]' : item.color}`} />
      <span className={`${compact ? 'text-[8px] md:text-[9px]' : 'text-[10px] md:text-[11.5px]'} font-medium text-center leading-tight flex items-center gap-1`}>
        {item.label}
        {trailing}
      </span>
    </Link>
  );
}

export default function Sidebar({ isOpen, setIsOpen, isCollapsed = false, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();

  const [expandReady, setExpandReady] = useState(false);

  // Show expand button only after sidebar closing transition finishes
  useEffect(() => {
    if (!isCollapsed) {
      setExpandReady(false);
      return;
    }
    const timer = setTimeout(() => setExpandReady(true), 350);
    return () => clearTimeout(timer);
  }, [isCollapsed]);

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
          <nav className="space-y-1">
            {mainItems.slice(0, 1).map((item) => (
              <NavLink
                key={item.href}
                item={item}
                pathname={pathname}
                onNavigate={() => setIsOpen(false)}
              />
            ))}
            <NavLink
              item={{ href: '/#kategoriler', label: 'QR Türleri', icon: QrCode, color: 'text-[#c084fc]' }}
              pathname={pathname}
              onNavigate={() => setIsOpen(false)}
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
