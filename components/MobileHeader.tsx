'use client';

import Link from 'next/link';
import Image from 'next/image';
import ShareButton from './ShareButton';

interface MobileHeaderProps {
  isOpen: boolean;
  onMenuClick: () => void;
}

export default function MobileHeader({ isOpen, onMenuClick }: MobileHeaderProps) {
  return (
    <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#1f1f1f]/95 backdrop-blur-md border-b border-white/[0.08]">
      <div className="flex items-center justify-between px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/favicon.svg" alt="NedQr" width={28} height={28} className="rounded-md" />
          <span className="text-base font-semibold text-white tracking-tight">NedQr</span>
        </Link>

        <div className="flex items-center gap-2">
          <ShareButton />
          <button
            onClick={onMenuClick}
          aria-label={isOpen ? "Menüyü Kapat" : "Menüyü Aç"}
          className="p-2 rounded-md bg-white/[0.06] hover:bg-white/10 border border-white/[0.08] transition-colors duration-150"
        >
          {isOpen ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="18" y1="6" x2="6" y2="18" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
              <line x1="6" y1="6" x2="18" y2="18" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="3" y1="6" x2="21" y2="6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
              <line x1="3" y1="18" x2="21" y2="18" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
        </div>
      </div>
    </header>
  );
}
