'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { MousePointerClick } from 'lucide-react';

type UseCase = { icon: LucideIcon; title: string; desc: string };
type Step = { title: string; desc: string };

// Flat Microsoft-style "Kullanım Alanları" grid for QR type pages
export function QrUseCases({ title = 'Kullanım Alanları', items }: { title?: string; items: UseCase[] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.3 }}
      className="mb-6 md:mb-8"
    >
      <h2 className="text-base md:text-xl font-bold text-white mb-3 md:mb-4">{title}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-3">
        {items.map(({ icon: Icon, title: t, desc }) => (
          <div key={t} className="card-premium p-3.5 md:p-4">
            <div className="w-9 h-9 rounded-md bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-2.5">
              <Icon className="w-4 h-4 text-blue-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">{t}</h3>
            <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

// Flat numbered "Nasıl Çalışır?" steps for QR type pages
export function QrHowItWorks({ steps }: { steps: Step[] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.3 }}
      className="card-premium p-4 md:p-6 mb-6 md:mb-8"
    >
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-md bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
          <MousePointerClick className="w-4 h-4 text-blue-400" />
        </div>
        <h2 className="text-base md:text-lg font-bold text-white">Nasıl Çalışır?</h2>
      </div>
      <ol className="grid md:grid-cols-3 gap-3 md:gap-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex items-start gap-3 rounded-lg bg-white/[0.04] border border-white/[0.08] p-3.5">
            <span className="w-6 h-6 rounded-md bg-[#1f1f1f] border border-white/15 flex items-center justify-center flex-shrink-0 text-[11px] font-bold text-blue-400">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-white mb-0.5">{s.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </motion.section>
  );
}
