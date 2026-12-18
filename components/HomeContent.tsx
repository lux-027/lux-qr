'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Type, CreditCard, Wifi, Share2, Mic, ArrowRight, Sparkles, Zap, Shield, HelpCircle, ChevronDown, ChevronRight, Landmark, Image as ImageIcon, ShoppingBag, ExternalLink, QrCode } from 'lucide-react';
import dynamic from 'next/dynamic';
import React, { useState, useEffect } from 'react';

const BlogSlider = dynamic(() => import('@/components/BlogSlider'), {
  ssr: false,
  loading: () => <div className="h-64 bg-white/10 rounded-2xl animate-pulse" />
});

const QrHeroCarousel = dynamic(() => import('@/components/QrHeroCarousel'), {
  ssr: false,
  loading: () => <div className="h-[280px] md:h-[360px] bg-white/10 rounded-2xl animate-pulse mb-10 md:mb-14" />
});

const basicQrCategories = [
  { title: 'Metin',             description: 'Metin içeriğinizi QR koda dönüştürün',                              icon: Type,        href: '/qr/metin',         color: 'from-blue-500 to-purple-500',   iconColor: '#6366f1' },
  { title: 'Resim/Video/Belge', description: 'Resim, video ve belge yükleyerek QR kod oluşturun',                 icon: ImageIcon,   href: '/qr/resim-video-belge',   color: 'from-purple-500 to-pink-500',   iconColor: '#a855f7' },
  { title: 'Ses Dosyası',       description: 'Ses dosyalarınız yükleyerek QR kod oluşturun',                      icon: Mic,         href: '/qr/ses-dosyasi',   color: 'from-green-500 to-emerald-500', iconColor: '#22c55e' },
  { title: 'WiFi',              description: 'WiFi ağ bilgilerinizi QR kod ile kolayca paylaşın',                 icon: Wifi,        href: '/qr/wifi',          color: 'from-pink-500 to-rose-500',     iconColor: '#ec4899' },
  { title: 'IBAN',              description: 'IBAN bilgilerinizi QR kod ile kolayca paylaşın',                    icon: Landmark,    href: '/qr/iban',          color: 'from-blue-500 to-cyan-500',     iconColor: '#3b82f6' },
];

const advancedQrCategories = [
  { title: 'Kartvizit',         description: 'vCard formatında dijital kartvizit oluşturun ve paylaşın',         icon: CreditCard,  href: '/qr/kartvizit',     color: 'from-cyan-500 to-blue-500',     iconColor: '#06b6d4' },
  { title: 'Sosyal Medya',      description: 'Instagram, TikTok ve Link-in-bio sayfalarınız için QR kod',        icon: Share2,      href: '/qr/sosyal-medya',  color: 'from-orange-500 to-red-500',    iconColor: '#f97316' },
  { title: 'Fiyat Listesi',     description: 'Restoran menüsü, hizmet ve ürün fiyat listenizi QR koda dönüştürün', icon: ShoppingBag, href: '/qr/fiyat-listesi', color: 'from-orange-500 to-amber-500',  iconColor: '#f59e0b' },
  { title: 'Bio Link',          description: 'Tüm sosyal medya ve web linklerinizi tek bir sayfada toplayın',    icon: ExternalLink, href: '/qr/bio-link',     color: 'from-emerald-500 to-teal-500',  iconColor: '#10b981' },
];

type QrCategory = { title: string; description: string; icon: React.ElementType; href: string; color: string; iconColor: string };

// Microsoft Store "Popüler" list panel — icon tile + name/desc + free label
function QrListPanel({ title, items }: { title: string; items: QrCategory[] }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#2a2a2a]/85 backdrop-blur-sm p-4 md:p-5 shadow-xl">
      <div className="flex items-center justify-between mb-2 md:mb-3">
        <h2 className="flex items-center gap-0.5 text-base md:text-lg font-bold text-white">
          {title}
          <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
        {items.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex flex-col items-center gap-2 rounded-xl p-2 min-w-0 text-center hover:bg-white/5 transition-colors md:flex-row md:items-center md:gap-2.5 md:text-left"
          >
            <span className={`w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center shadow-md`}>
              <c.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </span>
            <span className="min-w-0 flex-1 w-full md:w-auto">
              <span className="block text-[12px] md:text-sm font-semibold text-white leading-tight">{c.title}</span>
              <span className="block text-[10px] md:text-xs text-gray-400 truncate">{c.description}</span>
            </span>
            <span className="text-[10px] md:text-[11px] text-gray-400 shrink-0 md:pr-1">Ücretsiz</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomeContent() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  // Hash navigation lands after dynamic carousel mounts — re-scroll once layout settles
  useEffect(() => {
    if (window.location.hash !== '#kategoriler') return;
    const t = setTimeout(() => {
      document.getElementById('kategoriler')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
    return () => clearTimeout(t);
  }, []);

  const faqCategories = [
    {
      label: 'Genel',
      icon: HelpCircle,
      from: '#3b82f6', to: '#06b6d4',
      glow: 'rgba(59,130,246,0.30)',
      accent: '#3b82f6',
      items: [
        { question: 'NedQr nedir?', answer: 'NedQr, metin, resim, video, kartvizit, WiFi, IBAN, ses dosyası, sosyal medya ve fiyat listesi gibi içerikleri saniyeler içinde QR koda dönüştüren ücretsiz bir platformdur.' },
        { question: 'QR kod ücretsiz mi?', answer: 'Evet, NedQR platformunda QR kod oluşturma tamamen ücretsizdir. Temel özelliklerin tamamını hiçbir ücret ödemeden kullanabilirsiniz.' },
        { question: 'QR kodu nerede kullanabilirim?', answer: 'QR kodlarınızı kartvizitlerde, broşürlerde, menülerde, sosyal medyada, web sitelerinde ve daha birçok yerde kullanabilirsiniz. Yüksek çözünürlüklü baskı kalitesindedir.' },
      ],
    },
    {
      label: 'Güvenlik & Veri',
      icon: Shield,
      from: '#10b981', to: '#06b6d4',
      glow: 'rgba(16,185,129,0.28)',
      accent: '#10b981',
      items: [
        { question: 'Verilerim güvende mi?', answer: 'Evet, tüm verileriniz AES-256 şifreleme ile korunur ve güvenli bulut sistemlerinde saklanır. Belirlediğiniz geçerlilik süresi dolduğunda verileriniz otomatik olarak silinir.' },
        { question: 'QR kodun geçerlilik süresi nedir?', answer: 'QR kodlarınız için 1 gün, 1 hafta, 1 ay, 3 ay, 6 ay veya 12 ay geçerlilik süresi seçebilirsiniz. Süre dolduğunda verileriniz otomatik olarak güvenli bir şekilde silinir.' },
        { question: 'Kişisel bilgilerimi topluyor musunuz?', answer: 'Hayır. NedQr; isim, e-posta veya telefon gibi kişisel bilgileri toplamaz. Yalnızca oluşturduğunuz QR içerik verileri güvenli sistemlerde saklanır.' },
      ],
    },
    {
      label: 'Kullanım',
      icon: Zap,
      from: '#f97316', to: '#f59e0b',
      glow: 'rgba(249,115,22,0.28)',
      accent: '#f97316',
      items: [
        { question: 'Hangi dosya türlerini yükleyebilirim?', answer: 'Resim (JPG, PNG, WebP), video (MP4, MOV), ses (MP3, WAV) ve belge (PDF, DOC) dosyalarını yükleyebilirsiniz. Maksimum dosya boyutu içerik türüne göre değişir.' },
        { question: 'Dinamik QR kod nedir?', answer: 'Dinamik QR kodlar, basılı materyalleri değiştirmeden arkasındaki içeriği güncellemenize olanak tanır. NedQr ile oluşturulan QR kodlar bu esnekliği sunar.' },
        { question: 'Kaç QR kod oluşturabilirim?', answer: 'Sınırsız QR kod oluşturabilirsiniz. Her QR kod bağımsız olarak çalışır ve seçtiğiniz süre boyunca aktif kalır.' },
      ],
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="min-h-screen"
    >
      <div className="px-4 md:px-6 max-w-7xl mx-auto pt-4 md:pt-6">
        {/* QR Türleri Vitrin Bannerı (Microsoft Store tarzı) */}
        <QrHeroCarousel />

        {/* QR Category Lists (Microsoft Store style) */}
        <div id="kategoriler" className="grid lg:grid-cols-2 gap-4 md:gap-5 mb-16 scroll-mt-4">
          <QrListPanel title="Temel QR" items={basicQrCategories} />
          <QrListPanel title="Gelişmiş QR" items={advancedQrCategories} />
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16"
        >
          {[
            { icon: Zap,      title: 'Hızlı ve Kolay',    desc: 'Saniyeler içinde QR kod oluşturun',          from: '#3b82f6', to: '#06b6d4', glow: 'rgba(59,130,246,0.28)',  accent: '#3b82f6', iconColor: '#1d4ed8' },
            { icon: Shield,   title: 'Güvenli Depolama',  desc: 'AES-256 şifreleme ile verileriniz korunur',  from: '#8b5cf6', to: '#ec4899', glow: 'rgba(139,92,246,0.28)', accent: '#8b5cf6', iconColor: '#6d28d9' },
            { icon: Sparkles, title: 'Modern Tasarım',    desc: 'Şık ve kullanıcı dostu arayüz',              from: '#f97316', to: '#f59e0b', glow: 'rgba(249,115,22,0.28)',  accent: '#f97316', iconColor: '#c2410c', colSpan: true },
          ].map(({ icon: Icon, title, desc, from, to, accent, colSpan }) => (
            <div key={title} className={`relative overflow-hidden rounded-lg p-3.5 md:p-4 flex flex-col items-start gap-2.5 md:flex-row md:items-center md:gap-4${colSpan ? ' col-span-2 md:col-span-1' : ''}`}
              style={{
                background: 'rgba(44,44,44,0.72)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.22)',
              }}>
              {/* icon badge */}
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `linear-gradient(135deg,${from},${to})` }}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[13px] md:text-sm font-semibold text-white mb-0.5">{title}</h3>
                <p className="text-gray-400 text-[11px] md:text-xs leading-relaxed mb-0">{desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.2 }}
          className="card-premium p-5 md:p-7 mb-16 flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6"
        >
          <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-[#60cdff] to-[#0091f8] flex items-center justify-center flex-shrink-0">
            <QrCode className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg md:text-xl font-bold text-white mb-1">Hemen Başlayın</h2>
            <p className="text-gray-400 text-xs md:text-sm">
              NedQr ile dijital içeriklerinizi profesyonel QR kodlara dönüştürün. Ücretsiz ve hızlı.
            </p>
          </div>
          <CtaButton />
        </motion.div>

        {/* Blog Slider */}
        <BlogSlider />

        <ExtraContent openFaq={openFaq} setOpenFaq={setOpenFaq} faqCategories={faqCategories} />
      </div>
    </motion.main>
  );
}

function CtaButton() {
  return (
    <button
      onClick={() => {
                const startPosition = window.pageYOffset;
                const duration = 1500;
                let start: number | null = null;

                const animation = (currentTime: number) => {
                  if (!start) start = currentTime;
                  const timeElapsed = currentTime - start;
                  const run = easeInOutQuad(timeElapsed, startPosition, -startPosition, duration);
                  window.scrollTo(0, run);
                  if (timeElapsed < duration) requestAnimationFrame(animation);
                };

                const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
                  t /= d / 2;
                  if (t < 1) return c / 2 * t * t + b;
                  t--;
                  return -c / 2 * (t * (t - 2) - 1) + b;
                };

                requestAnimationFrame(animation);
              }}
              className="btn-primary !py-2.5 !px-5 text-sm whitespace-nowrap flex-shrink-0"
            >
              İlk QR Kodunuzu Oluşturun
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
    </button>
  );
}

type FaqCategory = { label: string; icon: React.ElementType; from: string; to: string; glow: string; accent: string; items: { question: string; answer: string }[] };
function ExtraContent({ openFaq, setOpenFaq, faqCategories }: { openFaq: string | null; setOpenFaq: (v: string | null) => void; faqCategories: FaqCategory[] }) {
  const [seoOpen, setSeoOpen] = useState(false);
  const [dynOpen, setDynOpen] = useState(false);
  const [secOpen, setSecOpen] = useState(false);
  return (
    <>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.2 }}
          className="card-premium p-4 md:p-8 md:p-12 mb-16"
        >
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-gradient">
            NedQR ile Profesyonel ve Dinamik QR Kod Yönetimi
          </h2>
          <div className="space-y-4 md:space-y-6 text-gray-400 leading-relaxed text-sm md:text-lg">
            <p className="border-l-4 border-blue-500/50 pl-3 md:pl-4 mb-0">
              QR kodları, modern iş dünyasında dijital ve fiziksel dünyaları birbirine bağlayan en güçlü araçlardan biri haline gelmiştir. Restoranlarda menülere hızlı erişim sağlamak, sosyal medya hesaplarını büyütmek, dijital pazarlama kampanyalarını optimize etmek ve işletmelerin müşteri deneyimini geliştirmek için QR kod teknolojisi vazgeçilmezdir. NedQR platformu, bu ihtiyacı karşılamak için gelişmiş QR kod çözümleri sunar.
            </p>
            <div className={`${seoOpen ? 'block' : 'hidden'} md:contents`}>
              <p className="border-l-4 border-purple-500/50 pl-3 md:pl-4 mb-4 md:mb-6">
                İş dünyasında vCard QR kodları, profesyonel kartvizitlerin dijital dönüşümünü sağlar. Toplantılarda, networking etkinliklerinde ve iş toplantılarında tek bir tarama ile tüm iletişim bilgilerinizi paylaşabilirsiniz. WiFi QR kodları, restoranlar, kafeler, oteller ve ofislerde müşterilere şifre paylaşımı sorununu ortadan kaldırır. Sosyal medya QR kodları, Instagram, TikTok ve diğer platformlarda takipçi kitlenizi artırmanızı sağlarken, Link-in-bio QR kodları ile tüm dijital varlıklarınızı tek bir noktada toplayabilirsiniz.
              </p>
              <p className="border-l-4 border-cyan-500/50 pl-3 md:pl-4 mb-0">
                Dijital pazarlamada QR kodlar, kampanyaların takibini kolaylaştırır, kullanıcı etkileşimini ölçer ve dönüşüm oranlarını artırır. NedQR ile oluşturulan QR kodlar, yüksek çözünürlüklü baskı kalitesi ve tarama hızı ile markanızın profesyonel imajını güçlendirir. Mobil uyumlu yapısı sayesinde her cihazda kusursuz çalışır ve kullanıcı dostu arayüzü ile QR kod oluşturma sürecini saniyeler içinde tamamlamanızı sağlar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSeoOpen(!seoOpen)}
              className="md:hidden flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors mt-1"
            >
              {seoOpen ? 'Daha az göster' : 'Devamını oku'}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${seoOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </motion.div>

        {/* Dynamic vs Static QR Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.2 }}
          className="card-premium p-4 md:p-8 md:p-12 mb-16"
        >
          <h2 className="text-lg md:text-2xl lg:text-3xl font-bold mb-4 md:mb-8 text-gradient">
            Neden Dinamik QR Kod Tercih Etmelisiniz?
          </h2>
          <div className="space-y-4 md:space-y-8">
            <div className="flex items-start gap-3 md:gap-4">
              <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-md md:shadow-lg">
                <span className="text-white font-bold text-sm md:text-base">1</span>
              </div>
              <div>
                <h3 className="text-base md:text-xl font-semibold text-white mb-1 md:mb-2">İçerik Güncelleme Esnekliği</h3>
                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                  Dinamik QR kodlar, basılı materyalleri değiştirmeden arkasındaki yönlendirme linkini güncellemenize olanak tanır. Bu sayede promosyon kampanyalarınızı, ürün bilgilerinizi veya iletişim detaylarınızı anında güncelleyebilirsiniz. Statik QR kodlarda ise bir kez basıldıktan sonra içeriği değiştirilemez.
                </p>
              </div>
            </div>

            <div className={`${dynOpen ? 'contents' : 'hidden'} md:contents`}>
              <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-8">
                <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md md:shadow-lg">
                  <span className="text-white font-bold text-sm md:text-base">2</span>
                </div>
                <div>
                  <h3 className="text-base md:text-xl font-semibold text-white mb-1 md:mb-2">Gelişmiş Veri Analitiği</h3>
                  <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                    NedQR dinamik QR kodları ile tarama istatistiklerini takip edebilir, coğrafi konum verilerini analiz edebilir ve kullanıcı etkileşimini ölçebilirsiniz. Hangi saatlerde daha fazla tarama yapıldığını, hangi bölgelerden ilgi gördüğünüzü ve kampanyalarınızın performansını detaylı raporlarla inceleyebilirsiniz.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md md:shadow-lg">
                  <span className="text-white font-bold text-sm md:text-base">3</span>
                </div>
                <div>
                  <h3 className="text-base md:text-xl font-semibold text-white mb-1 md:mb-2">Tıklama Takibi ve Optimizasyon</h3>
                  <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                    Her QR kod taraması kaydedilir ve analiz edilir. Bu veriler sayesinde pazarlama stratejilerinizi optimize edebilir, hedef kitlenizin davranışlarını daha iyi anlayabilir ve dönüşüm oranlarınızı artırabilirsiniz. A/B testleri yaparak farklı QR kod versiyonlarının performansını karşılaştırabilirsiniz.
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDynOpen(!dynOpen)}
              className="md:hidden flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              {dynOpen ? 'Daha az göster' : 'Devamını oku'}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dynOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </motion.div>

        {/* Step-by-Step Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.2 }}
          className="mb-16"
        >
          <div className="text-center mb-6 md:mb-8">
            <span className="inline-block px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.1] text-gray-400 text-[11px] font-semibold mb-3">Nasıl Çalışır?</span>
            <h2 className="text-xl md:text-3xl font-bold text-white">
              3 Adımda QR Kodunuz Hazır
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 relative">

            {/* Step 1 */}
            <div className="card-premium p-4 md:p-5 flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h8" /></svg>
                </div>
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#1f1f1f] border border-white/15 rounded-md flex items-center justify-center">
                  <span className="text-orange-400 font-bold text-[10px]">1</span>
                </div>
              </div>
              <h3 className="text-white font-semibold text-sm md:text-base mb-1">Tür Seçin</h3>
              <p className="text-gray-400 text-xs leading-relaxed">İhtiyacınıza uygun QR türünü seçin.</p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {['WiFi', 'vCard', 'Sosyal Medya', 'Fiyat Listesi', 'Bio Link'].map(t => (
                  <span key={t} className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-gray-400 text-[10px] font-medium">{t}</span>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="card-premium p-4 md:p-5 flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                </div>
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#1f1f1f] border border-white/15 rounded-md flex items-center justify-center">
                  <span className="text-amber-400 font-bold text-[10px]">2</span>
                </div>
              </div>
              <h3 className="text-white font-semibold text-sm md:text-base mb-1">Bilgileri Girin</h3>
              <p className="text-gray-400 text-xs leading-relaxed">Formları doldurun veya dosyanızı yükleyin.</p>
              <div className="mt-3 w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-2.5 text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="text-gray-400 text-[10px]">Ağ Adı</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full w-3/4 mb-2" />
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="text-gray-400 text-[10px]">Şifre</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full w-1/2 mt-1.5" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="card-premium p-4 md:p-5 flex flex-col items-center text-center col-span-2 md:col-span-1">
              <div className="relative mb-3">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.243m-4.243 0a1 1 0 00-1 1M9 17h2m2 0h2M3 21l1.5-1.5M21 21l-1.5-1.5M3 3l1.5 1.5M21 3l-1.5 1.5" /></svg>
                </div>
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#1f1f1f] border border-white/15 rounded-md flex items-center justify-center">
                  <span className="text-emerald-400 font-bold text-[10px]">3</span>
                </div>
              </div>
              <h3 className="text-white font-semibold text-sm md:text-base mb-1">QR Kodunuzu Alın</h3>
              <p className="text-gray-400 text-xs leading-relaxed">QR kodunuzu saniyeler içinde indirin ve paylaşın.</p>
              <div className="mt-3 flex items-center justify-center gap-2.5">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  </div>
                  <span className="text-gray-500 text-[9px]">İndir</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                  </div>
                  <span className="text-gray-500 text-[9px]">Paylaş</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  </div>
                  <span className="text-gray-500 text-[9px]">Kopyala</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security and Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.2 }}
          className="card-premium p-4 md:p-8 md:p-12 mb-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
          <div className="relative z-10">
            <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-8">
              <div className="flex-shrink-0 p-2 md:p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-md md:shadow-lg">
                <Shield className="w-5 h-5 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h2 className="text-lg md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2 text-gradient">
                  Güvenlik ve Gizlilik Önceliğimiz
                </h2>
                <p className="text-gray-400 text-sm md:text-lg leading-relaxed">
                  NedQR platformu, kullanıcı verilerinin güvenliğini ve gizliliğini en üst düzeyde korumayı taahhüt eder. Tüm verileriniz endüstri standardı şifreleme protokolleri ile korunur ve güvenli bulut sistemlerinde saklanır. Kişisel bilgilerinizi asla üçüncü taraflarla paylaşmıyoruz ve veri toplama politikamız şeffaftır.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3 md:gap-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 md:p-6 hover:border-blue-500/30 transition-colors">
                <h3 className="text-sm md:text-lg font-semibold text-white mb-2 md:mb-3">Şifreli Veri Saklama</h3>
                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                  Tüm QR kod verileriniz AES-256 şifreleme ile korunur. Dosyalarınız ve içerikleriniz güvenli bulut depolama sistemlerinde saklanır ve sadece QR kod URL'sini bilen kişiler tarafından erişilebilir.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 md:p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-sm md:text-lg font-semibold text-white mb-2 md:mb-3">Otomatik Veri Temizleme</h3>
                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                  Belirlediğiniz geçerlilik süresi dolduğunda verileriniz otomatik olarak sistemden güvenli bir şekilde silinir. Bu sayede verilerinizin kontrolü sizde kalır ve gizliliğiniz korunur.
                </p>
              </div>
              <div className={`bg-white/5 border border-white/10 rounded-2xl p-3 md:p-6 hover:border-cyan-500/30 transition-colors ${secOpen ? '' : 'hidden'} md:block`}>
                <h3 className="text-sm md:text-lg font-semibold text-white mb-2 md:mb-3">GDPR Uyumluluğu</h3>
                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                  Platformumuz Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR) ile tam uyumludur. Veri işleme politikalarımız şeffaftır ve kullanıcı haklarına saygı duyarız.
                </p>
              </div>
              <div className={`bg-white/5 border border-white/10 rounded-2xl p-3 md:p-6 hover:border-pink-500/30 transition-colors ${secOpen ? '' : 'hidden'} md:block`}>
                <h3 className="text-sm md:text-lg font-semibold text-white mb-2 md:mb-3">Güvenli Altyapı</h3>
                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                  Vercel'in güçlü altyapısı ve modern güvenlik protokolleri ile platformumuz sürekli olarak güvenlik testlerinden geçer. DDoS koruması, SSL sertifikası ve düzenli güvenlik güncellemeleri ile verileriniz güvende.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSecOpen(!secOpen)}
              className="md:hidden flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors mt-3"
            >
              {secOpen ? 'Daha az göster' : 'Devamını oku'}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${secOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.2 }}
          className="mb-16"
        >
          {/* Section header */}
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-4 h-4 text-blue-400" />
            </div>
            <h2 className="text-lg md:text-2xl font-bold text-white">Sıkça Sorulan Sorular</h2>
          </div>

          <div className="space-y-6">
            {faqCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.label}>
                  {/* category header */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg mb-2 bg-white/[0.04] border border-white/[0.08]">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                      style={{ background: `linear-gradient(135deg,${cat.from},${cat.to})` }}>
                      <Icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-white">{cat.label}</span>
                    <span className="ml-auto px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/[0.06] text-gray-400">
                      {cat.items.length} soru
                    </span>
                  </div>

                  {/* Questions */}
                  <div className="space-y-2 pl-1">
                    {cat.items.map((faq, index) => {
                      const key = `${cat.label}-${index}`;
                      const isOpen = openFaq === `${cat.label}-${index}`;
                      return (
                        <div key={key} className="card-premium overflow-hidden">
                          <button
                            onClick={() => setOpenFaq(isOpen ? null : `${cat.label}-${index}`)}
                            className="w-full flex items-center justify-between px-4 md:px-5 py-3 md:py-4 text-left hover:bg-white/5 transition-colors"
                          >
                            <span className="text-sm md:text-base font-semibold text-white flex-1 pr-3">{faq.question}</span>
                            <ChevronDown
                              className="w-4 h-4 flex-shrink-0 transition-transform duration-300"
                              style={{ color: cat.accent, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            />
                          </button>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="px-4 md:px-5 pb-4"
                            >
                              <div className="h-px mb-3" style={{ background: `linear-gradient(90deg,${cat.from}33,transparent)` }} />
                              <p className="text-gray-300 leading-relaxed text-xs md:text-sm">{faq.answer}</p>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <Link href="/faq" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-semibold text-sm md:text-base">
              Tüm Soruları Gör
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </Link>
          </div>
        </motion.div>
    </>
  );
}

