'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  HelpCircle, 
  ChevronDown,
  FileText,
  Zap,
  Shield,
  Users,
  CheckCircle,
  QrCode,
  Smartphone,
  Lock,
} from 'lucide-react';

const faqCategories = [
  {
    label: 'Genel',
    icon: HelpCircle,
    from: '#3b82f6', to: '#06b6d4',
    glow: 'rgba(59,130,246,0.28)',
    accent: '#3b82f6',
    items: [
      { question: 'NedQr nedir?', answer: 'NedQr; dosya, metin, resim ve videolarınızı saniyeler içinde yüksek kaliteli QR kodlara dönüştüren modern bir platformdur.' },
      { question: 'Hizmetiniz ücretsiz mi?', answer: 'NedQr temel QR oluşturma özelliklerini tüm kullanıcılarına tamamen ücretsiz olarak sunar. Gelecekte premium özellikler eklenebilir ancak temel hizmet her zaman ücretsiz kalacaktır.' },
      { question: 'Kaç tane QR kod oluşturabilirim?', answer: 'Sınırsız sayıda QR kod oluşturabilirsiniz. Herhangi bir kısıtlama yoktur. İhtiyacınız kadar QR kod üretebilirsiniz.' },
      { question: 'Mobil uyumlu mu?', answer: 'Evet, NedQr tamamen mobil uyumludur. Herhangi bir cihazdan QR kod oluşturabilir ve tarayabilirsiniz. iOS ve Android cihazlarda sorunsuz çalışır.' },
    ],
  },
  {
    label: 'Güvenlik & Veri',
    icon: Lock,
    from: '#10b981', to: '#06b6d4',
    glow: 'rgba(16,185,129,0.28)',
    accent: '#10b981',
    items: [
      { question: 'Verilerim güvende mi?', answer: "Evet. Yüklediğiniz içerikler şifreli altyapımızda saklanır ve belirlediğiniz süre sonunda sistemimizden kalıcı olarak silinir. Sadece QR kod URL'sini bilen kişiler verilerinize erişebilir." },
      { question: 'Oluşturduğum QR kodlar ne kadar süre geçerli?', answer: 'Kullanıcılarımıza 1 gün, 1 hafta, 1 ay ve maksimum 3 ay olmak üzere farklı geçerlilik süreleri sunuyoruz. Veri güvenliği gereği 3 aydan uzun süreli saklama yapılmamaktadır.' },
      { question: 'Verilerim kime ait?', answer: 'Yüklediğiniz veriler size aittir. Geçerlilik süresi boyunca verileriniz güvenli bir şekilde saklanır. Süre dolduğunda veriler kalıcı olarak silinir.' },
      { question: 'QR kodumun süresi dolduğunda ne olur?', answer: 'Geçerlilik süresi dolduğunda QR kod çalışmayı durdurur ve verileriniz sistemden otomatik olarak silinir. Kullanıcılar QR kodu taramaya çalıştığında hata mesajı alır.' },
    ],
  },
  {
    label: 'Kullanım',
    icon: Zap,
    from: '#f97316', to: '#f59e0b',
    glow: 'rgba(249,115,22,0.28)',
    accent: '#f97316',
    items: [
      { question: 'Hangi dosya türlerini yükleyebilirim?', answer: 'PNG, JPG, PDF, MP4 gibi popüler formatların yanı sıra düz metin ve URL paylaşımlarını da destekliyoruz. Maksimum 100MB boyutunda dosya yükleyebilirsiniz.' },
      { question: 'QR kodumun içeriğini değiştirebilir miyim?', answer: 'QR kod oluşturulduktan sonra içeriği değiştiremezsiniz. Ancak yeni bir QR kod oluşturabilir ve eski kodun geçerlilik süresi dolduğunda otomatik silinmesini bekleyebilirsiniz.' },
      { question: 'QR kodumu paylaşabilir miyim?', answer: 'Evet, QR kodunuzu indirebilir veya link olarak paylaşabilirsiniz. İndirdiğiniz QR kodu herhangi bir platformda kullanabilir veya linki arkadaşlarınızla paylaşabilirsiniz.' },
      { question: 'Dinamik QR kod ne demek?', answer: 'Dinamik QR kodlar, oluşturulduktan sonra bile içeriğini değiştirebileceğiniz kodlardır. QR kodun kendisi değişmez, ancak yönlendirdiği içerik güncellenebilir. NedQr şu an için statik QR kodlar sunmaktadır.' },
    ],
  },
  {
    label: 'QR Türleri',
    icon: QrCode,
    from: '#8b5cf6', to: '#6366f1',
    glow: 'rgba(139,92,246,0.28)',
    accent: '#8b5cf6',
    items: [
      { question: 'Kartvizit QR kodu nasıl oluştururum?', answer: 'Kartvizit sayfasına giderek ad, soyad, telefon, e-posta ve diğer iletişim bilgilerinizi girerek vCard formatında dijital kartvizit QR kodu oluşturabilirsiniz.' },
      { question: 'WiFi QR kodu güvenli mi?', answer: 'Evet, WiFi QR kodları şifrenizi metin olarak değil, güvenli bir şekilde kodlar. Sadece QR kodu tarayan kişiler ağa erişebilir.' },
      { question: 'Ses dosyası QR kodu nedir?', answer: 'Ses dosyası QR kodları, MP3, WAV, M4A gibi ses dosyalarınızı paylaşmanızı sağlar. Maksimum 50MB boyutunda ses dosyaları yükleyebilirsiniz.' },
      { question: 'Sosyal medya QR kodu hangi platformları destekler?', answer: 'Instagram, TikTok, Facebook ve YouTube hesaplarınız için QR kod oluşturabilirsiniz. Link-in-bio sayfalarınız için de QR kod paylaşabilirsiniz.' },
    ],
  },
];

const faqData = faqCategories.flatMap(c => c.items);

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
};

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen "
    >
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 md:mb-16"
        >
          <div className="rounded-lg border border-white/[0.08] bg-[#2a2a2a]/80 p-5 md:p-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}>
                <HelpCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white mb-1">
                  Sıkça Sorulan Sorular
                </h1>
                <p className="text-gray-400 text-xs md:text-sm">NedQr hakkında merak edilenler ve sıkça karşılaşılan sorular</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQ Accordion - Categorized */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.2 }}
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 md:mb-16 items-start"
        >
          {faqCategories.map((cat, catIdx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + catIdx * 0.07, duration: 0.25 }}
              >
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
                  {cat.items.map((item, idx) => {
                    const key = `${cat.label}-${idx}`;
                    const isOpen = openIndex === (catIdx * 100 + idx);
                    return (
                      <div key={key} className="card-premium overflow-hidden">
                        <button
                          onClick={() => toggleAccordion(catIdx * 100 + idx)}
                          className="w-full px-4 md:px-5 py-3 md:py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                        >
                          <h2 className="text-sm md:text-base font-semibold text-white flex-1 pr-3">
                            {item.question}
                          </h2>
                          <ChevronDown
                            className="w-4 h-4 flex-shrink-0 transition-transform duration-300"
                            style={{ color: cat.accent, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 md:px-5 pb-4">
                                <div className="h-px mb-3" style={{ background: `linear-gradient(90deg,${cat.from}33,transparent)` }} />
                                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">{item.answer}</p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-3 md:gap-5 mb-8 md:mb-14">
          {[
            { icon: QrCode,  value: faqData.length.toString(), label: 'SSS Cevabı', from: '#3b82f6', to: '#06b6d4', glow: 'rgba(59,130,246,0.28)',  accent: '#3b82f6' },
            { icon: Smartphone, value: '9+',  label: 'QR Kod Türü',   from: '#8b5cf6', to: '#6366f1', glow: 'rgba(139,92,246,0.28)', accent: '#8b5cf6' },
            { icon: Shield,  value: '24/7',   label: 'Güvenli Destek', from: '#10b981', to: '#06b6d4', glow: 'rgba(16,185,129,0.28)', accent: '#10b981' },
          ].map(({ icon: Icon, value, label, from, to }) => (
            <div key={label} className="rounded-lg border border-white/[0.08] bg-[#2a2a2a]/80 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `linear-gradient(135deg,${from},${to})` }}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xl md:text-2xl font-bold text-white leading-tight">{value}</p>
                <p className="text-gray-400 text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* QR Code Types Section */}
        <div className="mb-8 md:mb-14">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
              <QrCode className="w-4 h-4 text-purple-400" />
            </div>
            <h2 className="text-lg md:text-2xl font-bold text-white">QR Kod Türleri</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: FileText,   title: 'Metin',            desc: 'Metin içeriği',       link: '/qr/metin',       from: '#3b82f6', to: '#6366f1', glow: 'rgba(59,130,246,0.22)',  accent: '#3b82f6' },
              { icon: FileText,   title: 'Resim/Belge',      desc: 'PDF ve dosya paylaşımı', link: '/qr/resim-video-belge', from: '#8b5cf6', to: '#ec4899', glow: 'rgba(139,92,246,0.22)', accent: '#8b5cf6' },
              { icon: Users,      title: 'Kartvizit',        desc: 'Dijital vCard',        link: '/qr/kartvizit',   from: '#06b6d4', to: '#3b82f6', glow: 'rgba(6,182,212,0.22)',   accent: '#06b6d4' },
              { icon: Zap,        title: 'WiFi',             desc: 'Ağ paylaşımı',         link: '/qr/wifi',        from: '#10b981', to: '#06b6d4', glow: 'rgba(16,185,129,0.22)', accent: '#10b981' },
            ].map(({ icon: Icon, title, desc, link, from, to }) => (
              <Link key={title} href={link}>
                <div className="rounded-lg border border-white/[0.08] bg-[#2a2a2a]/80 p-4 group hover:bg-white/[0.06] transition-colors">
                  <div className="w-9 h-9 rounded-md flex items-center justify-center mb-2.5"
                    style={{ background: `linear-gradient(135deg,${from},${to})` }}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-0.5">{title}</h3>
                  <p className="text-gray-400 text-xs">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="rounded-lg border border-white/[0.08] bg-[#2a2a2a]/80 p-6 md:p-8 mb-8 md:mb-14 text-center">
          <div className="w-11 h-11 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mx-auto mb-3">
            <HelpCircle className="w-5 h-5 text-purple-400" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Hâlâ Sorularınız mı Var?</h2>
          <p className="text-gray-400 text-sm mb-5 max-w-xl mx-auto">Bizimle iletişime geçin, size yardımcı olalım.</p>
          <Link href="/contact"
            className="btn-primary text-sm">
            İletişime Geç
            <ChevronDown className="w-4 h-4 -rotate-90" />
          </Link>
        </div>

        {/* Quick Links Section */}
        <div className="rounded-lg border border-white/[0.08] bg-[#2a2a2a]/80 p-5 mb-8 md:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-blue-400" />
            </div>
            <h2 className="text-base md:text-lg font-bold text-white">Hızlı Linkler</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {[
              { label: 'Ana Sayfa',          link: '/' },
              { label: 'Blog',               link: '/blog' },
              { label: 'İletişim',           link: '/contact' },
              { label: 'Gizlilik Politikası',link: '/privacy' },
              { label: 'Şartlar ve Koşullar',link: '/terms' },
              { label: 'Hakkımızda',         link: '/about' },
            ].map(({ label, link }) => (
              <Link key={label} href={link}>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-md bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors">
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500 -rotate-90 flex-shrink-0" />
                  <span className="text-gray-300 font-medium text-xs md:text-sm">{label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.main>
  );
}
