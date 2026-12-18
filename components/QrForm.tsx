'use client';

import { Clock, Timer, AlarmClock, CalendarDays, CalendarRange } from 'lucide-react';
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

// Unified flat duration picker — single accent instead of rainbow chips
export function DurationPicker({ value, onChange, disabled }: {
  value: string;
  onChange: (v: Expiration) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
      {DURATION_OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            disabled={disabled}
            className={`flex flex-col items-center gap-1.5 py-3 rounded-lg border transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${
              active
                ? 'border-[#4cc2ff]/60 bg-[#4cc2ff]/10 text-[#7cd4ff]'
                : 'border-white/[0.09] bg-white/[0.03] text-gray-400 hover:bg-white/[0.06] hover:text-gray-200'
            }`}
          >
            <option.icon className={`w-4 h-4 ${active ? 'text-[#4cc2ff]' : ''}`} />
            <span className="text-xs font-medium">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
