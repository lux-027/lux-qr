'use client';

import { Clock, Timer, AlarmClock, CalendarDays, CalendarRange, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Expiration = '1day' | '1week' | '1month' | '3months' | '6months' | '12months';

// Shared Fluent-style field styles for all QR form inputs
export const inputCls =
  'w-full bg-white/[0.04] border border-white/[0.09] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#4cc2ff]/60 focus:bg-white/[0.06] transition-colors text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed';

export const textareaCls = `${inputCls} resize-none`;

export function qrInputCls(error?: boolean) {
  return error
    ? inputCls.replace('border-white/[0.09]', 'border-red-500/70').replace('focus:border-[#4cc2ff]/60', 'focus:border-red-500')
    : inputCls;
}

export function qrTextareaCls(error?: boolean) {
  return `${qrInputCls(error)} resize-none`;
}

// Consistent field label: small flat icon chip + label text
export function FieldLabel({ icon: Icon, color = 'text-blue-400', children }: {
  icon: LucideIcon;
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-2.5 text-sm font-semibold text-white mb-2">
      <span className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0">
        <Icon className={`w-4 h-4 ${color}`} />
      </span>
      {children}
    </label>
  );
}

const DURATION_OPTIONS: { value: Expiration; label: string; icon: LucideIcon }[] = [
  { value: '1day', label: '1 Gün', icon: Timer },
  { value: '1week', label: '1 Hafta', icon: AlarmClock },
  { value: '1month', label: '1 Ay', icon: CalendarDays },
  { value: '3months', label: '3 Ay', icon: CalendarRange },
  { value: '6months', label: '6 Ay', icon: CalendarRange },
  { value: '12months', label: '12 Ay', icon: CalendarRange },
];

// Generic flat ‹ › stepper — same shell as DurationPicker
export function Stepper<T extends string>({ value, options, onChange, disabled }: {
  value: T;
  options: { value: T; label: string; icon: LucideIcon }[];
  onChange: (v: T) => void;
  disabled?: boolean;
}) {
  const idx = Math.max(0, options.findIndex((o) => o.value === value));
  const current = options[idx];
  const CurrentIcon = current.icon;
  const arrowCls = 'w-9 h-10 shrink-0 flex items-center justify-center rounded-md text-gray-400 hover:text-white hover:bg-white/[0.08] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-400';
  return (
    <div className="flex items-center gap-2 rounded-lg border border-white/[0.09] bg-white/[0.03] px-2 py-1.5">
      <button
        type="button"
        onClick={() => onChange(options[(idx - 1 + options.length) % options.length].value)}
        disabled={disabled}
        className={arrowCls}
        aria-label="Önceki seçenek"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <div className="flex-1 flex items-center justify-center gap-2 min-w-0">
        <CurrentIcon className="w-4 h-4 text-[#4cc2ff] shrink-0" />
        <span className="text-sm font-medium text-white truncate">{current.label}</span>
        <span className="text-[10px] text-gray-500 shrink-0">{idx + 1}/{options.length}</span>
      </div>
      <button
        type="button"
        onClick={() => onChange(options[(idx + 1) % options.length].value)}
        disabled={disabled}
        className={arrowCls}
        aria-label="Sonraki seçenek"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// Unified flat duration picker — ‹ › stepper (Fluent, single accent)
export function DurationPicker({ value, onChange, disabled }: {
  value: string;
  onChange: (v: Expiration) => void;
  disabled?: boolean;
}) {
  const idx = Math.max(0, DURATION_OPTIONS.findIndex((o) => o.value === value));
  const current = DURATION_OPTIONS[idx];
  const CurrentIcon = current.icon;
  const arrowCls = 'w-9 h-10 shrink-0 flex items-center justify-center rounded-md text-gray-400 hover:text-white hover:bg-white/[0.08] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-400';
  return (
    <div className="flex items-center gap-2 rounded-lg border border-white/[0.09] bg-white/[0.03] px-2 py-1.5">
      <button
        type="button"
        onClick={() => onChange(DURATION_OPTIONS[(idx - 1 + DURATION_OPTIONS.length) % DURATION_OPTIONS.length].value)}
        disabled={disabled}
        className={arrowCls}
        aria-label="Süreyi azalt"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <div className="flex-1 flex items-center justify-center gap-2 min-w-0">
        <CurrentIcon className="w-4 h-4 text-[#4cc2ff] shrink-0" />
        <span className="text-sm font-medium text-white truncate">{current.label}</span>
        <span className="text-[10px] text-gray-500 shrink-0">{idx + 1}/{DURATION_OPTIONS.length}</span>
      </div>
      <button
        type="button"
        onClick={() => onChange(DURATION_OPTIONS[(idx + 1) % DURATION_OPTIONS.length].value)}
        disabled={disabled}
        className={arrowCls}
        aria-label="Süreyi artır"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
