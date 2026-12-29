'use client';

import Link from 'next/link';
import { DEMO_QRS } from './demos';
import { QrCode, ExternalLink, Eye } from 'lucide-react';

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#262626] py-8 md:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="card-premium p-5 md:p-8 mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-white mb-1 flex items-center gap-3">
            <QrCode className="w-6 h-6 text-[#c084fc]" />
            Demo QR Kontrol Sayfası
          </h1>
          <p className="text-gray-400 text-sm">
            Her tür için oluşturulmuş demo QR kayıtları. <span className="text-white">Görünüm</span> = QR'ı tarayan kişinin gördüğü sayfa, <span className="text-white">QR</span> = QR kod ekranı.
          </p>
        </div>

        <div className="space-y-2">
          {DEMO_QRS.map((d, i) => (
            <div
              key={d.id}
              className="card-premium flex items-center gap-3 px-4 py-3"
            >
              <span className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[11px] font-bold text-gray-400 shrink-0">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">{d.title}</p>
                <p className="text-gray-500 text-[10px] truncate">/view/{d.id}</p>
              </div>
              <Link
                href={`/view/${d.id}`}
                className="flex items-center gap-1.5 rounded-lg border border-[#4cc2ff]/40 bg-[#4cc2ff]/10 px-3 py-1.5 text-xs font-medium text-[#4cc2ff] hover:bg-[#4cc2ff]/20 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                Görünüm
              </Link>
              <Link
                href={`/qr/${d.id}`}
                className="flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <QrCode className="w-3.5 h-3.5" />
                QR
              </Link>
            </div>
          ))}
        </div>

        <p className="text-gray-600 text-[11px] text-center mt-6 flex items-center justify-center gap-1.5">
          <ExternalLink className="w-3 h-3" />
          Kayıtlar paylaşılan KV'de — luxqrpro.site/view/&lt;id&gt; üzerinden de açılır
        </p>
      </div>
    </main>
  );
}
