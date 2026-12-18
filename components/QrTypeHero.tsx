'use client';

import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type QrTypeHeroProps = {
  tag: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  gradient: string;
  accent: string;
  badges?: string[];
  secondary?: ReactNode;
};

// Microsoft Store style promo banner for QR type pages
export default function QrTypeHero({ tag, title, desc, icon: Icon, gradient, accent, badges = ['Ücretsiz', 'Anında', 'AES-256'], secondary }: QrTypeHeroProps) {
  const tiles = [0.3, 0.55, 0.2, 0.65, 0.4, 0.28];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-6 md:mb-8 rounded-xl md:rounded-2xl overflow-hidden border border-white/10 shadow-xl"
      style={{ background: gradient }}
    >
      {/* subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />

      {/* right icon collage */}
      <div className="absolute inset-y-0 right-0 w-[46%] hidden sm:flex items-center justify-end pr-6 md:pr-10 pointer-events-none select-none">
        <div className="grid grid-cols-3 gap-2 md:gap-3 -rotate-3 opacity-90">
          {tiles.map((o, i) => (
            <div
              key={i}
              className="w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center backdrop-blur-sm"
              style={{ background: `rgba(255,255,255,${0.08 + o * 0.12})`, border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" style={{ opacity: o + 0.3 }} strokeWidth={1.6} />
            </div>
          ))}
        </div>
      </div>

      {/* content */}
      <div className="relative z-10 flex flex-col justify-center px-5 py-7 md:px-10 md:py-10 max-w-full sm:max-w-[58%]">
        <span
          className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-wider mb-3"
          style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.22)', color: '#fff' }}
        >
          <Icon className="w-3 h-3 md:w-3.5 md:h-3.5" />
          {tag}
        </span>
        <h1 className="text-2xl md:text-4xl font-black text-white leading-tight mb-2 drop-shadow-sm">
          {title}
        </h1>
        <p className="text-white/80 text-xs md:text-base leading-relaxed mb-4 max-w-md">
          {desc}
        </p>

        {/* badges */}
        <div className="flex flex-wrap items-center gap-1.5 mb-5">
          {badges.map(b => (
            <span key={b} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] md:text-xs font-medium text-white/90"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)' }}>
              <BadgeCheck className="w-3 h-3" style={{ color: accent }} />
              {b}
            </span>
          ))}
        </div>

        {secondary}
      </div>
    </motion.section>
  );
}
