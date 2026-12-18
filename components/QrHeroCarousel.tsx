'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Wifi,
  CreditCard,
  ExternalLink,
  ShoppingBag,
  Image as ImageIcon,
  Share2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Landmark,
  Type,
  Mic,
  QrCode,
  Zap,
  ShieldCheck,
  Infinity as InfinityIcon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Slide = {
  id: string;
  tag: string;
  title: string;
  desc: string;
  href: string;
  cta: string;
  gradient: string;
  accent: string;
  icon: LucideIcon;
  variant?: 'brand';
};

const SLIDES: Slide[] = [
  {
    id: 'nedqr',
    tag: 'NedQr',
    title: 'Tüm İçeriklerinizi QR Koda Dönüştürün',
    desc: 'WiFi, kartvizit, bio link, dosya paylaşımı ve daha fazlası — saniyeler içinde, ücretsiz, kayıt gerektirmeden.',
    href: '/#kategoriler',
    cta: 'QR Türlerini Keşfet',
    gradient: 'linear-gradient(115deg, #1e1040 0%, #4c1d95 48%, #831843 100%)',
    accent: '#c084fc',
    icon: QrCode,
    variant: 'brand',
  },
  {
    id: 'wifi',
    tag: 'WiFi QR',
    title: 'WiFi Şifrenizi Tek Taramayla Paylaşın',
    desc: 'Misafirleriniz ağ adı ve şifre yazmadan, kamerayı göstererek anında WiFi ağınıza bağlansın.',
    href: '/qr/wifi',
    cta: 'WiFi QR Oluştur',
    gradient: 'linear-gradient(120deg, #0c4a6e 0%, #0369a1 45%, #0891b2 100%)',
    accent: '#22d3ee',
    icon: Wifi,
  },
  {
    id: 'kartvizit',
    tag: 'Kartvizit QR',
    title: 'Dijital Kartvizitinizi Cebinizde Taşıyın',
    desc: 'vCard formatında telefon, e-posta ve adres bilgileriniz tek taramayla rehbere kaydedilsin.',
    href: '/qr/kartvizit',
    cta: 'Kartvizit Oluştur',
    gradient: 'linear-gradient(120deg, #1e3a8a 0%, #1d4ed8 45%, #06b6d4 100%)',
    accent: '#60a5fa',
    icon: CreditCard,
  },
  {
    id: 'bio-link',
    tag: 'Bio Link',
    title: 'Tüm Linkleriniz Tek Bir Sayfada',
    desc: 'Instagram, YouTube, TikTok ve web sitenizi tek link ve tek QR kod ile takipçilerinize ulaştırın.',
    href: '/qr/bio-link',
    cta: 'Bio Link Oluştur',
    gradient: 'linear-gradient(120deg, #064e3b 0%, #059669 45%, #14b8a6 100%)',
    accent: '#34d399',
    icon: ExternalLink,
  },
  {
    id: 'fiyat-listesi',
    tag: 'Fiyat Listesi',
    title: 'Menünüzü Dijitalleştirin',
    desc: 'Restoran menüsü, ürün ve hizmet fiyat listenizi şık bir sayfada sunun — güncellemesi saniyeler sürer.',
    href: '/qr/fiyat-listesi',
    cta: 'Liste Oluştur',
    gradient: 'linear-gradient(120deg, #7c2d12 0%, #ea580c 45%, #f59e0b 100%)',
    accent: '#fbbf24',
    icon: ShoppingBag,
  },
  {
    id: 'dosya',
    tag: 'Dosya QR',
    title: 'Resim, Video ve Belgeleri QR ile Gönderin',
    desc: 'Dosyayı yükleyin, QR kodu paylaşın. Karşı taraf indirmeden görüntüleyebilsin.',
    href: '/qr/resim-video-belge',
    cta: 'Dosya Yükle',
    gradient: 'linear-gradient(120deg, #4c1d95 0%, #7c3aed 45%, #ec4899 100%)',
    accent: '#c084fc',
    icon: ImageIcon,
  },
  {
    id: 'sosyal-medya',
    tag: 'Sosyal Medya QR',
    title: 'Takipçilerinizi Büyütün',
    desc: 'Instagram, TikTok ve YouTube profillerinize yönlendiren QR kodlarla sosyal medyanızı öne çıkarın.',
    href: '/qr/sosyal-medya',
    cta: 'Profil QR Oluştur',
    gradient: 'linear-gradient(120deg, #831843 0%, #db2777 45%, #f97316 100%)',
    accent: '#f472b6',
    icon: Share2,
  },
];

type Promo = {
  id: string;
  tag: string;
  title: string;
  desc?: string;
  href: string;
  gradient: string;
  accent: string;
  icon: LucideIcon;
};

const PROMOS: Promo[] = [
  {
    id: 'iban',
    tag: 'IBAN QR',
    title: 'Ödemelerinizi Tek Taramayla Alın',
    desc: 'IBAN bilginizi QR koda dönüştürün — karşı taraf elle yazmadan saniyeler içinde transfer yapsın.',
    href: '/qr/iban',
    gradient: 'linear-gradient(130deg, #312e81 0%, #4338ca 50%, #6d28d9 100%)',
    accent: '#a5b4fc',
    icon: Landmark,
  },
  {
    id: 'metin',
    tag: 'Metin QR',
    title: 'Her Metni QR Yapın',
    href: '/qr/metin',
    gradient: 'linear-gradient(130deg, #134e4a 0%, #0f766e 55%, #0d9488 100%)',
    accent: '#5eead4',
    icon: Type,
  },
  {
    id: 'ses',
    tag: 'Ses QR',
    title: 'Sesinizi Paylaşın',
    href: '/qr/ses-dosyasi',
    gradient: 'linear-gradient(130deg, #3b0764 0%, #7e22ce 55%, #a855f7 100%)',
    accent: '#d8b4fe',
    icon: Mic,
  },
];

// Deterministic pseudo-QR tile (finder squares + dotted matrix)
function QrTile({ accent }: { accent: string }) {
  const cells: boolean[] = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const inFinder = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      cells.push(inFinder || ((r * 7 + c) * 13 + 7) % 5 < 2);
    }
  }
  return (
    <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white/95 p-1.5 md:p-2 shadow-2xl grid grid-cols-7 gap-[2px] rotate-3">
      {cells.map((on, i) => (
        <div key={i} className="rounded-[1px]" style={{ background: on ? '#0f172a' : 'transparent' }} />
      ))}
      <div className="absolute inset-0 rounded-xl" style={{ boxShadow: `0 0 0 2px ${accent}55` }} />
    </div>
  );
}

// Microsoft Store style visual collage on the right side of a slide
function SlideDecor({ slide }: { slide: Slide }) {
  const Icon = slide.icon;
  const tiles = [0.35, 0.55, 0.2, 0.7, 0.45, 0.3];
  return (
    <div className="absolute inset-y-0 right-0 w-[52%] hidden sm:flex items-center justify-end pr-6 md:pr-10 pointer-events-none select-none">
      {/* icon tile collage */}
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
      {/* foreground device card + QR */}
      <div className="absolute right-4 md:right-8 bottom-5 md:bottom-7 flex items-end gap-3">
        <div
          className="flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-2xl backdrop-blur-md shadow-2xl -rotate-2"
          style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.25)' }}
        >
          <span className="w-8 h-8 md:w-9 md:h-9 rounded-xl flex items-center justify-center" style={{ background: slide.accent }}>
            <Icon className="w-4 h-4 md:w-5 md:h-5 text-gray-900" />
          </span>
          <div>
            <p className="text-white text-[10px] md:text-xs font-bold leading-tight">{slide.tag}</p>
            <p className="text-white/60 text-[8px] md:text-[10px] leading-tight">Tara &amp; Kullan</p>
          </div>
        </div>
        <QrTile accent={slide.accent} />
      </div>
    </div>
  );
}

// Game Pass style tilted cover collage for the brand slide — small feature
// cards grouped in a rotated grid, like a wall of app/game tiles.
function BrandDecor() {
  const covers = [
    { label: 'WiFi', icon: Wifi, gradient: 'linear-gradient(135deg,#0ea5e9,#0369a1)' },
    { label: 'Kartvizit', icon: CreditCard, gradient: 'linear-gradient(135deg,#38bdf8,#1d4ed8)' },
    { label: 'Bio Link', icon: ExternalLink, gradient: 'linear-gradient(135deg,#2dd4bf,#0f766e)' },
    { label: 'Fiyat Listesi', icon: ShoppingBag, gradient: 'linear-gradient(135deg,#fbbf24,#ea580c)' },
    { label: 'Dosya', icon: ImageIcon, gradient: 'linear-gradient(135deg,#c084fc,#7c3aed)' },
    { label: 'Sosyal', icon: Share2, gradient: 'linear-gradient(135deg,#fb7185,#db2777)' },
    { label: 'IBAN', icon: Landmark, gradient: 'linear-gradient(135deg,#fde047,#ca8a04)' },
    { label: 'Metin', icon: Type, gradient: 'linear-gradient(135deg,#5eead4,#0d9488)' },
    { label: 'Ses', icon: Mic, gradient: 'linear-gradient(135deg,#fdba74,#c2410c)' },
  ];
  const badges = [
    { label: 'Ücretsiz', icon: Zap },
    { label: 'Sınırsız', icon: InfinityIcon },
    { label: 'Güvenli', icon: ShieldCheck },
  ];
  return (
    <div className="absolute inset-y-0 right-0 w-[55%] hidden sm:flex items-center justify-end pr-4 md:pr-8 pointer-events-none select-none overflow-hidden">
      <div className="relative grid grid-cols-3 gap-2 md:gap-3 -rotate-6 translate-x-4">
        {covers.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={i}
              className="w-14 h-16 md:w-20 md:h-24 rounded-lg md:rounded-xl flex flex-col items-center justify-center gap-1.5 shadow-xl border border-white/15"
              style={{ background: c.gradient }}
            >
              <Icon className="w-5 h-5 md:w-7 md:h-7 text-white drop-shadow" strokeWidth={1.8} />
              <span className="text-white text-[8px] md:text-[10px] font-bold leading-none px-1 text-center">{c.label}</span>
            </div>
          );
        })}
        {/* foreground feature badges */}
        <div className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 rotate-6">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-md shadow-2xl"
                style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.25)' }}
              >
                <Icon className="w-3 h-3 md:w-3.5 md:h-3.5 text-white" />
                <span className="text-white text-[9px] md:text-[10px] font-bold">{b.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Static promo tile (right column, Microsoft Store style)
function PromoTile({ promo, tall, className = '' }: { promo: Promo; tall?: boolean; className?: string }) {
  const Icon = promo.icon;
  return (
    <Link href={promo.href} className={`block ${className}`}>
      <div
        className="group/tile relative h-full min-h-[104px] overflow-hidden rounded-xl md:rounded-2xl border border-white/10 shadow-xl transition-transform duration-300 hover:-translate-y-0.5"
        style={{ background: promo.gradient }}
      >
        {/* dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/5" />

        {/* ghost icon watermark */}
        <Icon
          className={`absolute text-white/15 -rotate-12 transition-transform duration-500 group-hover/tile:scale-110 group-hover/tile:-rotate-6 ${
            tall ? '-right-4 -bottom-5 w-24 h-24 md:w-28 md:h-28' : '-right-3 -bottom-4 w-16 h-16'
          }`}
          strokeWidth={1.2}
        />

        {/* mini icon collage on tall tile */}
        {tall && (
          <div className="absolute right-3 top-3 grid grid-cols-2 gap-1.5 rotate-3 opacity-80 pointer-events-none">
            {[0.5, 0.3, 0.65, 0.4].map((o, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: `rgba(255,255,255,${0.06 + o * 0.1})`, border: '1px solid rgba(255,255,255,0.14)' }}
              >
                <Icon className="w-3.5 h-3.5 text-white" style={{ opacity: o + 0.3 }} strokeWidth={1.8} />
              </div>
            ))}
          </div>
        )}

        {/* content */}
        <div className={`relative z-10 h-full flex flex-col justify-end ${tall ? 'p-4 md:p-5' : 'p-3 md:p-4'}`}>
          <span
            className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-md text-[9px] md:text-[10px] font-bold uppercase tracking-wider mb-1.5"
            style={{ background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.22)', color: '#fff' }}
          >
            <Icon className="w-2.5 h-2.5" />
            {promo.tag}
          </span>
          <h3 className={`font-bold text-white leading-snug drop-shadow-sm ${tall ? 'text-sm md:text-lg' : 'text-xs md:text-sm'}`}>
            {promo.title}
          </h3>
          {tall && promo.desc && (
            <p className="text-white/70 text-[10px] md:text-xs leading-relaxed mt-1 max-w-[85%]">{promo.desc}</p>
          )}
          <span className="inline-flex items-center gap-1 text-[10px] md:text-xs font-semibold mt-1.5 transition-transform duration-300 group-hover/tile:translate-x-1" style={{ color: promo.accent }}>
            Oluştur
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function QrHeroCarousel() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number, d = 1) => {
    setDir(d);
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const slide = SLIDES[index];
  const Icon = slide.icon;

  return (
    <div className="mb-10 md:mb-14 grid gap-3 md:gap-4 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]">
      {/* LEFT: rotating hero banner */}
      <div
        className="group relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative h-[280px] sm:h-[300px] md:h-[340px] lg:h-[360px] rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={slide.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{ background: slide.gradient }}
            >
              {/* subtle pattern */}
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />

              {/* content */}
              <div className="relative z-10 h-full flex flex-col justify-center px-5 md:px-12 max-w-full sm:max-w-[58%]">
                <span
                  className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-wider mb-3 md:mb-4"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.22)', color: '#fff' }}
                >
                  <Icon className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  {slide.tag}
                </span>
                <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-white leading-tight mb-2 md:mb-3 drop-shadow-sm">
                  {slide.title}
                </h2>
                <p className="text-white/80 text-xs md:text-base leading-relaxed mb-4 md:mb-6 max-w-md">
                  {slide.desc}
                </p>
                <div>
                  <Link
                    href={slide.href}
                    className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl bg-white text-gray-900 text-xs md:text-sm font-bold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all"
                  >
                    {slide.cta}
                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </Link>
                </div>
              </div>

              {slide.variant === 'brand' ? <BrandDecor /> : <SlideDecor slide={slide} />}
            </motion.div>
          </AnimatePresence>

          {/* arrows */}
          <button
            onClick={() => go(index - 1, -1)}
            aria-label="Önceki"
            className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
          >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button
            onClick={() => go(index + 1, 1)}
            aria-label="Sonraki"
            className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
          >
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>

          {/* dots */}
          <div className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-md">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => go(i, i > index ? 1 : -1)}
                aria-label={s.tag}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 18 : 6,
                  height: 6,
                  background: i === index ? '#fff' : 'rgba(255,255,255,0.4)',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: static promo tiles (Microsoft Store style) */}
      <div className="grid grid-cols-2 lg:flex lg:flex-col gap-3 md:gap-4 lg:h-[360px]">
        <PromoTile promo={PROMOS[0]} tall className="col-span-2 h-[150px] lg:h-auto lg:flex-[3]" />
        <PromoTile promo={PROMOS[1]} className="h-[110px] lg:h-auto lg:flex-[2]" />
        <PromoTile promo={PROMOS[2]} className="h-[110px] lg:h-auto lg:flex-[2]" />
      </div>
    </div>
  );
}
