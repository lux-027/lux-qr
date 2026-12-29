'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertCircle, 
  Download, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Clock,
  Wifi,
  User,
  Mail,
  Phone,
  Globe,
  Building2,
  MapPin,
  QrCode,
  Lock,
  Key,
  EyeOff,
  Share2,
  Link as LinkIcon,
  Instagram,
  Facebook,
  Youtube,
  Music,
  Landmark,
  ShoppingBag,
  Tag,
  Package,
  Menu,
  ChevronLeft,
  ChevronRight,
  Info,
  Copy,
  Check
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { showNotification } from '@/components/Notification';
import { getBioTheme, getLinkIcon } from '@/lib/bioTheme';
import PriceListPage from './PriceListPage';

type QrCodeData = {
  id: string;
  content: string;
  contentType: string;
  fileName: string | null;
  filePath: string | null;
  note: string | null;
  expiresAt: string | null;
  createdAt: string;
  viewUrl: string | null;
};

const NoteBox = ({ note }: { note: string | null }) => {
  if (!note || note.trim() === '') return null;
  return (
    <div className="mt-4 p-3 md:p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-left">
      <Info className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-amber-300 text-xs font-bold uppercase tracking-wide mb-1">Açıklama</p>
        <p className="text-gray-100 text-sm md:text-base whitespace-pre-wrap">{note}</p>
      </div>
    </div>
  );
};

export default function ViewPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [data, setData] = useState<QrCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [copiedIban, setCopiedIban] = useState(false);
  const [copiedWifi, setCopiedWifi] = useState(false);
  const [copiedSsid, setCopiedSsid] = useState(false);
  const [copiedHolder, setCopiedHolder] = useState(false);

  useEffect(() => {
    fetchQrCode();
  }, [params.id]);

  const fetchQrCode = async () => {
    try {
      const response = await fetch(`/api/qr/${params.id}`);
      const result = await response.json();

      if (result.success) {
        setData(result.data);
        if (result.data.expiresAt && new Date() > new Date(result.data.expiresAt)) {
          setExpired(true);
          setData(null);
        }
      } else if (result.expired) {
        setExpired(true);
      } else {
        setError('QR kod bulunamadı');
      }
    } catch (err) {
      setError('Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const downloadFile = async () => {
    if (data?.filePath) {
      try {
        // Fetch the file as a blob to preserve original quality
        const response = await fetch(data.filePath);
        const blob = await response.blob();
        
        // Create object URL from blob
        const url = window.URL.createObjectURL(blob);
        
        // Create download link
        const link = document.createElement('a');
        link.href = url;
        link.download = data.fileName || 'download';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error('Download error:', error);
        showNotification('Dosya indirilemedi', 'error');
      }
    }
  };

  const parseVCard = (vcardContent: string) => {
    const lines = vcardContent.split('\n');
    const vcardData: any = {};
    
    lines.forEach(line => {
      if (line.startsWith('FN:')) vcardData.fullName = line.substring(3);
      if (line.startsWith('N:')) {
        const parts = line.substring(2).split(';');
        vcardData.lastName = parts[0];
        vcardData.firstName = parts[1];
      }
      if (line.startsWith('TEL:')) vcardData.phone = line.substring(4);
      if (line.startsWith('EMAIL:')) vcardData.email = line.substring(6);
      if (line.startsWith('ORG:')) vcardData.company = line.substring(4);
      if (line.startsWith('TITLE:')) vcardData.title = line.substring(6);
      if (line.startsWith('URL:')) vcardData.website = line.substring(4);
      if (line.startsWith('ADR:')) {
        const parts = line.substring(4).split(';');
        vcardData.address = parts[2] || '';
      }
      if (line.startsWith('PHOTO;VALUE=URI:')) vcardData.photo = line.substring(16).trim();
    });
    
    return vcardData;
  };

  const parseWifi = (wifiContent: string) => {
    const data: any = {};
    // Strip leading WIFI: prefix before splitting
    const stripped = wifiContent.startsWith('WIFI:') ? wifiContent.substring(5) : wifiContent;
    const parts = stripped.split(';');
    
    parts.forEach(part => {
      if (part.startsWith('S:')) data.ssid = part.substring(2);
      if (part.startsWith('T:')) data.security = part.substring(2);
      if (part.startsWith('P:')) data.password = part.substring(2);
      if (part.startsWith('H:')) data.hidden = part.substring(2) === 'true';
    });
    
    return data;
  };

  const parseSocialMedia = (url: string) => {
    const data: any = { platform: '', username: '', profileUrl: url };
    const urlLower = url.toLowerCase();

    if (urlLower.includes('instagram.com')) {
      data.platform = 'Instagram';
      const match = url.match(/instagram\.com\/([^\/\?]+)/);
      if (match) {
        data.username = match[1].replace('@', '').split('?')[0];
      }
    } else if (urlLower.includes('tiktok.com')) {
      data.platform = 'TikTok';
      const match = url.match(/tiktok\.com\/@?([^\/\?]+)/);
      if (match) {
        data.username = match[1].replace('@', '').split('?')[0];
      }
    } else if (urlLower.includes('facebook.com')) {
      data.platform = 'Facebook';
      const match = url.match(/facebook\.com\/([^\/\?]+)/);
      if (match) {
        data.username = match[1].replace('@', '').split('?')[0];
      }
    } else if (urlLower.includes('youtube.com')) {
      data.platform = 'YouTube';
      const match = url.match(/youtube\.com\/@?([^\/\?]+)/);
      if (match) {
        data.username = match[1].replace('@', '').split('?')[0];
      }
    }

    return data;
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#262626] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Yükleniyor...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#262626] flex items-center justify-center p-4">
        <div className="bg-[#2c2c2c] border border-white/[0.08] rounded-xl p-8 max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Hata</h2>
          <p className="text-gray-400">{error}</p>
        </div>
      </main>
    );
  }

  if (expired) {
    return (
      <main className="min-h-screen bg-[#262626] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#2c2c2c] border border-white/[0.08] rounded-xl p-10 max-w-md w-full text-center"
        >
          <Clock className="w-20 h-20 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-3">Süre Doldu</h2>
          <p className="text-gray-400 mb-8 text-lg">
            Bu QR kodun geçerlilik süresi dolmuştur.
          </p>
        </motion.div>
      </main>
    );
  }

  const renderContent = () => {
    if (!data) return null;

    // Check if content is a URL (old format)
    const isUrl = data.content.startsWith('http://') || data.content.startsWith('https://');
    const displayContent = isUrl ? 'Bu QR kod eski formatta oluşturulmuş. Lütfen yeni bir QR kod oluşturun.' : data.content;

    // Check if content is a vCard (business card)
    const isVCard = data.content.startsWith('BEGIN:VCARD');
    let companyName = '';
    let contentTitle = 'Metin İçeriği';
    let contentIcon = <FileText className="w-6 h-6 text-blue-400" />;

    // Check if content is WiFi
    const isWifi = data.content.startsWith('WIFI:');
    // Check if content is social media
    const isSocialMedia = isUrl && (data.content.includes('instagram.com') || data.content.includes('tiktok.com') || data.content.includes('facebook.com') || data.content.includes('youtube.com'));
    
    if (isSocialMedia) {
      const socialData = parseSocialMedia(data.content);
      contentTitle = socialData.platform;
      contentIcon = <Share2 className="w-6 h-6 text-pink-500" />;
    } else if (isWifi) {
      contentTitle = 'WiFi Ağı';
      contentIcon = <Wifi className="w-6 h-6 text-cyan-400" />;
    } else if (isVCard) {
      // Extract company name from vCard
      const orgMatch = data.content.match(/ORG:([^\r\n]+)/);
      if (orgMatch) {
        companyName = orgMatch[1];
        contentTitle = companyName;
        contentIcon = <Building2 className="w-6 h-6 text-blue-400" />;
      }
    }

    switch (data.contentType) {
      case 'text':
        if (isSocialMedia) {
          const socialData = parseSocialMedia(data.content);
          const getProfilePicture = (platform: string, username: string) => {
            if (platform === 'Facebook') {
              return `https://graph.facebook.com/${username}/picture?type=large`;
            }
            return null;
          };
          
          const profilePic = getProfilePicture(socialData.platform, socialData.username);
          const platformIcons: any = {
            Instagram: <Instagram className="w-8 h-8 text-pink-500" />,
            TikTok: <Music className="w-8 h-8 text-blue-400" />,
            Facebook: <Facebook className="w-8 h-8 text-blue-400" />,
            YouTube: <Youtube className="w-8 h-8 text-red-400" />,
          };
          
          return (
            <div className="bg-[#2c2c2c] border border-white/[0.08] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                {contentIcon}
                <div>
                  <h3 className="text-lg font-semibold text-white">{contentTitle}</h3>
                  <p className="text-sm text-gray-400">Sosyal Medya Hesabı</p>
                </div>
              </div>
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-6">
                <div className="flex items-center gap-6">
                  {profilePic ? (
                    <img 
                      src={profilePic} 
                      alt={`${socialData.username} profile`}
                      className="w-20 h-20 rounded-full object-cover border-2 border-white/5"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {platformIcons[socialData.platform as keyof typeof platformIcons] || <Share2 className="w-6 h-6 text-pink-500" />}
                      <h4 className="text-xl font-bold text-white">{socialData.platform}</h4>
                    </div>
                    <p className="text-2xl font-semibold text-white mb-1">@{socialData.username}</p>
                    <a 
                      href={socialData.profileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-500 transition-colors text-sm"
                    >
                      <LinkIcon className="w-4 h-4" />
                      Profili Görüntüle
                    </a>
                  </div>
                </div>
              </div>
              <NoteBox note={data.note} />
            </div>
          );
        }
        if (isWifi) {
          const wifiData = parseWifi(data.content);

          const handleCopySsid = () => {
            if (!wifiData.ssid) return;
            navigator.clipboard.writeText(wifiData.ssid).then(() => {
              setCopiedSsid(true);
              setTimeout(() => setCopiedSsid(false), 2000);
            }).catch(() => {
              showNotification('Kopyalama başarısız', 'error');
            });
          };

          const handleCopyPassword = () => {
            if (!wifiData.password) return;
            navigator.clipboard.writeText(wifiData.password).then(() => {
              setCopiedWifi(true);
              setTimeout(() => setCopiedWifi(false), 2000);
            }).catch(() => {
              showNotification('Kopyalama başarısız', 'error');
            });
          };

          return (
            <div className="bg-[#262626] border border-white/[0.08] rounded-xl p-5 md:p-8 shadow-lg shadow-black/20 overflow-hidden relative">
              {/* Decorative gradient header */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

              <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-6">
                <div className="w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <Wifi className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-2xl font-bold text-white">{wifiData.ssid || 'WiFi Ağı'}</h3>
                  <p className="text-gray-400 text-xs md:text-sm">WiFi Ağ Bilgileri</p>
                </div>
              </div>

              <div className="space-y-4 md:space-y-5">
                {wifiData.ssid && (
                  <div className="p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">Ağ Adı (SSID)</p>
                      <button
                        onClick={handleCopySsid}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#262626] border border-white/10 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/10 transition-colors"
                      >
                        {copiedSsid ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Kopyalandı
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Kopyala
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-white text-sm md:text-base font-semibold break-all">{wifiData.ssid}</p>
                  </div>
                )}

                {wifiData.security && (
                  <div className="flex items-start gap-3 p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                    <Lock className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-400 text-xs font-medium uppercase tracking-wide mb-1">Güvenlik Türü</p>
                      <p className="text-white text-sm md:text-base font-semibold">{wifiData.security}</p>
                    </div>
                  </div>
                )}

                {wifiData.password && (
                  <div className="p-3 md:p-4 rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 border border-cyan-500/25">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-cyan-300 text-xs font-bold uppercase tracking-wide">Şifre</p>
                      <button
                        onClick={handleCopyPassword}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#262626] border border-cyan-500/30 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/15 transition-colors"
                      >
                        {copiedWifi ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Kopyalandı
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Kopyala
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-white text-sm md:text-base font-mono tracking-wider break-all">{wifiData.password}</p>
                  </div>
                )}

                {wifiData.hidden !== undefined && (
                  <div className="flex items-start gap-3 p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                    <EyeOff className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-400 text-xs font-medium uppercase tracking-wide mb-1">Gizli Ağ</p>
                      <p className="text-white text-sm md:text-base font-semibold">{wifiData.hidden ? 'Evet' : 'Hayır'}</p>
                    </div>
                  </div>
                )}

                {data.note && data.note.trim() !== '' && (
                  <div className="flex items-start gap-3 p-3 md:p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
                    <Info className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-amber-300 text-xs font-bold uppercase tracking-wide mb-1">Açıklama</p>
                      <p className="text-gray-100 text-sm md:text-base whitespace-pre-wrap">{data.note}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 md:mt-6 p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-3">
                <Info className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                  Şifreyi kopyalamak için <span className="font-semibold text-gray-300">Kopyala</span> butonunu kullanın. Cihazınızın WiFi ayarlarından manuel olarak bağlanabilirsiniz.
                </p>
              </div>
            </div>
          );
        }
        if (isVCard) {
          const vcardData = parseVCard(data.content);
          const fullName = vcardData.fullName || `${vcardData.firstName || ''} ${vcardData.lastName || ''}`.trim();
          const initials = `${vcardData.firstName?.[0] || ''}${vcardData.lastName?.[0] || ''}`.toUpperCase();
          return (
            <div className="max-w-sm mx-auto">
              {/* ── Kart Gövdesi ── */}
              <div className="rounded-xl overflow-hidden shadow-lg shadow-black/25 border border-white/[0.08]">

                {/* HEADER — gradient banner */}
                <div className="relative bg-gradient-to-br from-blue-500/15 via-[#2b2b2b] to-[#2b2b2b] px-6 pt-8 pb-16">
                  {/* Dekoratif arka plan daireler */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl" />

                  {/* Logo + Şirket adı — sağ üst */}
                  <div className="flex justify-between items-start relative z-10">
                    <div>
                      <p className="text-blue-600/70 text-[10px] font-semibold uppercase tracking-widest mb-1">Dijital Kartvizit</p>
                      {vcardData.company && (
                        <p className="text-white/80 text-sm font-medium">{vcardData.company}</p>
                      )}
                    </div>
                    {vcardData.photo && (
                      <img
                        src={vcardData.photo}
                        alt={vcardData.company || 'logo'}
                        className="w-12 h-12 rounded-xl object-contain bg-[#262626] p-1.5 shadow-lg"
                      />
                    )}
                  </div>
                </div>

                {/* AVATAR — banner üstüne taşan */}
                <div className="relative bg-[#262626] px-6 pt-0 pb-5">
                  <div className="flex items-end gap-4 -mt-10 mb-4">
                    {vcardData.photo ? (
                      <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-xl overflow-hidden flex-shrink-0 bg-[#262626]">
                        <img src={vcardData.photo} alt={fullName} className="w-full h-full object-contain p-1" />
                      </div>
                    ) : (
                      <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-xl flex-shrink-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <span className="text-white text-2xl font-bold">{initials || <User className="w-8 h-8 text-white" />}</span>
                      </div>
                    )}
                    <div className="pb-1">
                      <h2 className="text-xl font-bold text-white leading-tight">{fullName}</h2>
                      {vcardData.title && (
                        <span className="inline-block mt-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2 py-0.5 rounded-full">
                          {vcardData.title}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Ayraç */}
                  <div className="h-px bg-white/10 mb-4" />

                  {/* İletişim satırları */}
                  <div className="space-y-2.5">
                    {vcardData.phone && (
                      <a href={`tel:${vcardData.phone}`} className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/30 transition-all">
                          <Phone className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">Telefon</p>
                          <p className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">{vcardData.phone}</p>
                        </div>
                      </a>
                    )}
                    {vcardData.email && (
                      <a href={`mailto:${vcardData.email}`} className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-500/30 transition-all">
                          <Mail className="w-4 h-4 text-purple-400" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">E-posta</p>
                          <p className="text-white text-sm font-medium group-hover:text-purple-400 transition-colors">{vcardData.email}</p>
                        </div>
                      </a>
                    )}
                    {vcardData.website && (
                      <a href={vcardData.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/30 transition-all">
                          <Globe className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">Web Sitesi</p>
                          <p className="text-white text-sm font-medium group-hover:text-cyan-400 transition-colors">{vcardData.website.replace(/^https?:\/\//, '')}</p>
                        </div>
                      </a>
                    )}
                    {vcardData.address && (
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">Adres</p>
                          <p className="text-white text-sm font-medium">{vcardData.address}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Rehbere Ekle butonu */}
                  <a
                    href={`data:text/vcard;charset=utf-8,${encodeURIComponent(data.content)}`}
                    download={`${fullName.replace(/\s+/g, '_')}.vcf`}
                    className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02]"
                  >
                    <User className="w-4 h-4" />
                    Rehbere Ekle
                  </a>
                  <NoteBox note={data.note} />
                </div>
              </div>
            </div>
          );
        }
        return (
          <div className="p-8 rounded-xl bg-[#2c2c2c] border border-white/[0.08]">
            {data.fileName ? (
              <>
                <FileText className="w-20 h-20 text-blue-500 mx-auto mb-6" />
                <p className="text-white font-medium mb-2 text-xl text-center">{data.fileName}</p>
                <p className="text-gray-400 text-sm mb-6 text-center">Belge</p>
                <a 
                  href={data.content} 
                  download={data.fileName || 'belge'}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors mx-auto"
                >
                  <Download className="w-5 h-5" />
                  Dosyayı İndir
                </a>
              </>
            ) : (
              <p className="text-white whitespace-pre-wrap text-lg leading-relaxed">{displayContent}</p>
            )}
            <NoteBox note={data.note} />
          </div>
        );
      case 'image': {
        // Check if filePath is a JSON string (multiple images)
        let imageUrls: string[] = [];
        try {
          if (data.filePath) {
            const parsed = JSON.parse(data.filePath);
            if (Array.isArray(parsed)) {
              imageUrls = parsed.map((item: any) => item.url);
            }
          }
        } catch (e) {
          // Not a JSON string, use single image
          imageUrls = [data.filePath || data.content];
        }
        
        if (imageUrls.length === 0) {
          imageUrls = [data.filePath || data.content];
        }

        return (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-white/10 relative">
              {imageUrls.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : imageUrls.length - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev < imageUrls.length - 1 ? prev + 1 : 0))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              <img
                src={imageUrls[currentImageIndex]}
                alt={data.fileName || `Image ${currentImageIndex + 1}`}
                className="w-full h-auto max-h-[600px] object-contain bg-black"
                onError={(e) => {
                  console.error('Image load error:', e);
                  console.error('Image source:', imageUrls[currentImageIndex]);
                }}
              />
              {imageUrls.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
                  {currentImageIndex + 1} / {imageUrls.length}
                </div>
              )}
            </div>
            <NoteBox note={data.note} />
          </div>
        );
      }
      case 'video':
        return (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-white/10">
              <video
                src={data.filePath || data.content}
                controls
                playsInline
                preload="metadata"
                className="w-full h-auto max-h-[600px] bg-black"
                onError={(e) => {
                  console.error('Video load error:', e);
                  console.error('Video source:', data.filePath || data.content);
                }}
              >
                <source src={data.filePath || data.content} type="video/mp4" />
                <source src={data.filePath || data.content} type="video/quicktime" />
                Tarayıcınız video oynatmayı desteklemiyor.
              </video>
              <div className="p-3 bg-white/[0.04] flex items-center justify-between">
                <span className="text-gray-400 text-sm">{data.fileName || 'Video'}</span>
                <a
                  href={data.filePath || data.content}
                  download={data.fileName || 'video.mp4'}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  İndir
                </a>
              </div>
            </div>
            <NoteBox note={data.note} />
          </div>
        );
      case 'file': {
        const audioExt = /\.(mp3|wav|ogg|m4a|flac|aac)$/i;
        const isAudio = audioExt.test(data.fileName || '') || audioExt.test(data.filePath || '') || /^audio\//.test('');
        if (isAudio) {
          const src = data.filePath || data.content;
          return (
            <div className="p-6 md:p-10 rounded-xl bg-[#2c2c2c] border border-white/[0.08] text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center mx-auto mb-5">
                <Music className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <p className="text-white font-medium mb-1 text-lg md:text-xl truncate">{data.fileName || 'Ses Dosyası'}</p>
              <p className="text-gray-400 text-sm mb-5">Ses Dosyası</p>
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 mb-4">
                <audio src={src} controls preload="metadata" className="w-full">
                  Tarayıcınız ses oynatmayı desteklemiyor.
                </audio>
              </div>
              <a
                href={src}
                download={data.fileName || 'ses'}
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                İndir
              </a>
              <NoteBox note={data.note} />
            </div>
          );
        }
        return (
          <div className="p-10 rounded-xl bg-[#2c2c2c] border border-white/[0.08] text-center">
            <FileText className="w-20 h-20 text-blue-500 mx-auto mb-6" />
            <p className="text-white font-medium mb-2 text-xl">{data.fileName}</p>
            <p className="text-gray-400 text-sm mb-6">Belge Dosyası</p>
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-6 mb-6">
              <p className="text-gray-400 text-sm mb-4">
                Dosya boyutu: {data.fileName ? 'Bilinmiyor' : '-'}
              </p>
              {data.filePath && (
                <a 
                  href={data.filePath} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-2xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
                >
                  Dosyayı Görüntüle
                </a>
              )}
            </div>
            <NoteBox note={data.note} />
          </div>
        );
      }
      case 'iban':
        // Parse IBAN content
        let ibanNumber = '';
        let bankName = 'Bilinmiyor';
        let accountHolder = 'Bilinmiyor';
        let userNote = '';
        try {
          // Parse EPC format for IBAN and account holder
          const lines = data.content.split('\n');
          lines.forEach((line: string) => {
            if (line.startsWith('<IBAN>+')) {
              ibanNumber = line.replace('<IBAN>+', '');
            } else if (line.startsWith('<BENM>+')) {
              accountHolder = line.replace('<BENM>+', '');
            }
          });

          // Parse original data and user note from note field
          if (data.note && data.note.includes('|||')) {
            const [originalData, note] = data.note.split('|||');
            userNote = note;
            const parts = originalData.split('|');
            parts.forEach((part: string) => {
              if (part.startsWith('IBAN:')) {
                ibanNumber = part.replace('IBAN:', '');
              } else if (part.startsWith('BANKA:')) {
                bankName = part.replace('BANKA:', '');
              } else if (part.startsWith('HESAP:')) {
                accountHolder = part.replace('HESAP:', '');
              }
            });
          }
        } catch (e) {
          console.error('IBAN parse error:', e);
        }
        
        const handleCopyIban = () => {
          if (!ibanNumber) return;
          navigator.clipboard.writeText(ibanNumber);
          setCopiedIban(true);
          setTimeout(() => setCopiedIban(false), 2000);
        };

        const handleCopyHolder = () => {
          if (!accountHolder || accountHolder === 'Bilinmiyor') return;
          navigator.clipboard.writeText(accountHolder);
          setCopiedHolder(true);
          setTimeout(() => setCopiedHolder(false), 2000);
        };

        return (
          <div className="bg-[#262626] border border-white/[0.08] rounded-xl p-5 md:p-8 shadow-lg shadow-black/20 overflow-hidden relative">
            {/* Decorative gradient header */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
            
            <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-6">
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <Landmark className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg md:text-2xl font-bold text-white">IBAN Bilgileri</h3>
                <p className="text-gray-400 text-xs md:text-sm">Havale / EFT için bilgiler</p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-5">
              {bankName !== 'Bilinmiyor' && (
                <div className="flex items-start gap-3 p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <Building2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wide mb-1">Banka Adı</p>
                    <p className="text-white text-sm md:text-base font-semibold">{bankName}</p>
                  </div>
                </div>
              )}

              <div className="p-3 md:p-4 rounded-xl bg-gradient-to-br from-emerald-500/15 to-teal-500/15 border border-emerald-500/25">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-emerald-300 text-xs font-bold uppercase tracking-wide">IBAN Numarası</p>
                  <button
                    onClick={handleCopyIban}
                    disabled={!ibanNumber}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#262626] border border-emerald-500/30 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/15 transition-colors disabled:opacity-50"
                  >
                    {copiedIban ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Kopyala
                      </>
                    )}
                  </button>
                </div>
                <p className="text-white text-base md:text-xl font-mono tracking-[0.08em] break-all">{ibanNumber || '-'}</p>
              </div>

              {accountHolder !== 'Bilinmiyor' && (
                <div className="p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">Hesap Sahibi</p>
                    <button
                      onClick={handleCopyHolder}
                      disabled={!accountHolder}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#262626] border border-white/10 text-teal-300 text-xs font-semibold hover:bg-teal-500/10 transition-colors disabled:opacity-50"
                    >
                      {copiedHolder ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Kopyalandı
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Kopyala
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-white text-sm md:text-base font-semibold">{accountHolder}</p>
                </div>
              )}

              {userNote && userNote.trim() !== '' && (
                <div className="flex items-start gap-3 p-3 md:p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
                  <Info className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-amber-300 text-xs font-bold uppercase tracking-wide mb-1">Açıklama</p>
                    <p className="text-gray-100 text-sm md:text-base whitespace-pre-wrap">{userNote}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 md:mt-6 p-3 md:p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-3">
              <Info className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                IBAN numarasını kopyalamak için yukarıdaki <span className="font-semibold text-gray-300">Kopyala</span> butonunu kullanabilirsiniz. Banka uygulamanızda havale/EFT yaparken bu numarayı kullanın.
              </p>
            </div>
          </div>
        );
      case 'price-list': {
        return <PriceListPage content={data.content} />;
      }
      case 'bio-link': {
        let bio: any = null;
        try { bio = JSON.parse(data.content); } catch {}
        if (!bio) return <div className="p-8 rounded-xl bg-[#2c2c2c] border border-white/[0.08] text-center"><p className="text-gray-400">Bio link yüklenemedi.</p></div>;
        const theme = getBioTheme(bio.background);
        return (
          <div className="max-w-md mx-auto">
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10"
              style={{ minHeight: '560px' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: bio.background,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: '#0f172a',
                }}
              />
              <div className={`absolute inset-0 ${theme.overlay}`} />
              <div className="relative z-10 flex flex-col items-center justify-center min-h-[560px] px-6 py-10 text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {bio.logoUrl ? (
                    <img
                      src={bio.logoUrl}
                      alt={bio.title}
                      className={`w-24 h-24 rounded-full object-cover ring-4 ${theme.avatarRing} shadow-2xl mb-5`}
                    />
                  ) : (
                    <div className={`w-24 h-24 rounded-full border-2 ${theme.avatarFallback} backdrop-blur-md flex items-center justify-center mb-5 shadow-xl`}>
                      <User className="w-11 h-11" />
                    </div>
                  )}
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className={`text-2xl font-bold ${theme.title} mb-1 drop-shadow-sm`}
                >
                  {bio.title}
                </motion.h2>
                {bio.username && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.18 }}
                    className={`${theme.subtitle} text-sm font-medium mb-8`}
                  >
                    @{bio.username}
                  </motion.p>
                )}
                {!bio.username && <div className="mb-8" />}
                <div className="w-full max-w-xs space-y-3">
                  {(bio.links || []).map((link: any, idx: number) => {
                    const LinkIconCmp = getLinkIcon(link.url);
                    return (
                      <motion.a
                        key={link.id || idx}
                        href={link.url && !link.url.match(/^https?:\/\//) ? `https://${link.url}` : link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.22 + idx * 0.06 }}
                        className={`group flex items-center justify-center gap-2.5 w-full py-3.5 px-5 rounded-2xl border backdrop-blur-md font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/15 ${theme.linkButton}`}
                      >
                        <LinkIconCmp className="w-4 h-4 flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity" />
                        <span className="truncate">{link.title}</span>
                      </motion.a>
                    );
                  })}
                </div>
                <div className="mt-auto pt-10">
                  <a
                    href="https://luxqrpro.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${theme.muted} text-[11px] font-semibold tracking-wide inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    NedQr ile oluşturuldu
                  </a>
                </div>
              </div>
            </div>
            <NoteBox note={data.note} />
          </div>
        );
      }
      default:
        return (
          <div className="p-8 rounded-xl bg-[#2c2c2c] border border-white/[0.08]">
            <p className="text-white whitespace-pre-wrap text-lg leading-relaxed">{displayContent}</p>
            <NoteBox note={data.note} />
          </div>
        );
    }
  };

  if (data?.contentType === 'price-list') {
    let pl: any = null;
    try { pl = JSON.parse(data.content); } catch {}
    const currSymbols: any = { TL: '₺', USD: '$', EUR: '€', GBP: '£' };
    const sym = currSymbols[pl?.currency] || '₺';
    const totalItems = pl?.categories?.reduce((a: number, c: any) => a + c.items.length, 0) || 0;
    const allItems = (pl?.categories || []).flatMap((c: any) =>
      (c.items || []).map((item: any) => ({ ...item, categoryName: c.name }))
    );
    const discounted = allItems.filter((item: any) => (item.discountedPrice && Number(item.discountedPrice) > 0) || (item.discount && Number(item.discount) > 0));
    const nonDiscounted = allItems.filter((item: any) => !discounted.includes(item));
    const minCount = 4;
    const discountedSlice = discounted.slice(0, 6);
    const needed = Math.max(0, minCount - discountedSlice.length);
    const featured = [...discountedSlice, ...nonDiscounted.slice(0, needed)];

    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="min-h-screen bg-[#262626]"
      >
        {/* Site Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg">
          <div className="flex items-center justify-between px-5 py-4 max-w-lg mx-auto">
            <Link href="/" className="flex items-center gap-2 text-white">
              <img
                src="/nedqr-logo.svg"
                alt="NedQr"
                className="w-9 h-9 object-contain"
                style={{ imageRendering: '-webkit-optimize-contrast' }}
                decoding="async"
              />
              <span className="text-xl font-black tracking-tight">NedQr</span>
            </Link>
            <Link
              href="/"
              className="text-sm font-semibold text-white px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/30 transition-all"
            >
              QR Oluştur
            </Link>
          </div>
        </header>

        <div className="max-w-lg mx-auto px-4 pt-24 pb-8 space-y-5">

          {/* Brand Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-[#2c2c2c] border border-white/[0.08] rounded-xl p-6 text-center"
          >
            <div className="flex justify-center mb-4">
              {pl?.logoUrl ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-orange-500/10 blur-2xl rounded-full scale-150" />
                  <img src={pl.logoUrl} alt={pl.brandName} className="relative w-28 h-28 rounded-2xl object-cover border-2 border-white/5 shadow-xl" />
                </div>
              ) : (
                <div className="relative">
                  <div className="absolute inset-0 bg-orange-500/10 blur-2xl rounded-full scale-150" />
                  <img
                    src="/nedqr-logo.svg"
                    alt={pl.brandName}
                    className="relative w-24 h-24 rounded-2xl object-contain bg-[#262626] border-2 border-white/5 shadow-xl p-2"
                  />
                </div>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">{pl?.brandName || 'Marka'}</h1>
            {pl?.brandDescription && (
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{pl.brandDescription}</p>
            )}
            {/* Stats */}
            <div className="flex items-center justify-center gap-6 py-4 border-y border-white/10 mb-5">
              <div className="text-center">
                <p className="text-xl font-bold text-white">{pl?.categories?.length || 0}</p>
                <p className="text-gray-400 text-xs mt-0.5">Kategori</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-xl font-bold text-white">{totalItems}</p>
                <p className="text-gray-400 text-xs mt-0.5">Ürün</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-xl font-bold text-orange-500">{sym}</p>
                <p className="text-gray-400 text-xs mt-0.5">{pl?.currency || 'TL'}</p>
              </div>
            </div>
            <Link
              href={`/menu/${data.id}`}
              className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3.5 rounded-2xl transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-500/30"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{pl?.brandName || 'Marka'} Fiyat Listesini Görüntüle</span>
            </Link>
          </motion.div>

          {/* Featured Items - Horizontal Scroll Carousel */}
          {featured.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
            >
              <div className="flex items-center gap-2 mb-3 px-1">
                <Tag className="w-4 h-4 text-orange-500" />
                <h2 className="text-sm font-semibold text-white">Öne Çıkan Ürünler</h2>
                {discounted.length > 0 && (
                  <span className="ml-auto text-[10px] text-red-500 bg-red-500/10 border border-red-500/25 px-2 py-0.5 rounded-full">
                    {discounted.length} indirimli
                  </span>
                )}
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
                {featured.map((item: any, i: number) => {
                  const hasDiscount = item.discount && Number(item.discount) > 0;
                  const finalPrice = hasDiscount
                    ? (Number(item.price) * (1 - Number(item.discount) / 100)).toFixed(2)
                    : null;
                  return (
                    <div
                      key={i}
                      className="flex-shrink-0 w-[calc(50%-6px)] snap-start bg-white/[0.04] border border-white/[0.08] rounded-lg overflow-hidden"
                    >
                      {item.imageUrl ? (
                        <div className="relative">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-28 object-cover" />
                          {hasDiscount && (
                            <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-lg leading-none shadow">
                              %{item.discount}
                            </div>
                          )}
                        </div>
                      ) : hasDiscount ? (
                        <div className="h-10 flex items-center px-3 bg-red-500/10 border-b border-red-500/25">
                          <span className="text-red-500 text-xs font-bold">%{item.discount} İndirim</span>
                        </div>
                      ) : null}
                      <div className="p-3">
                        <p className="text-white text-xs font-semibold leading-tight line-clamp-2 mb-1">{item.name}</p>
                        <p className="text-gray-400 text-[10px] mb-2">{item.categoryName}</p>
                        {hasDiscount ? (
                          <div>
                            <p className="text-gray-400 text-[10px] line-through tabular-nums">{sym}{item.price}</p>
                            <p className="text-orange-500 font-bold text-sm tabular-nums">{sym}{finalPrice}</p>
                          </div>
                        ) : (
                          <p className="text-orange-500 font-bold text-sm tabular-nums">{sym}{item.price}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Category List */}
          {pl?.categories?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="bg-[#262626] border border-white/[0.08] rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 shadow-md shadow-blue-500/20">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-sm font-bold text-white">Kategoriler</h2>
                <span className="ml-auto text-[10px] font-semibold text-gray-400 bg-white/[0.06] border border-white/[0.08] px-2 py-0.5 rounded-md">
                  {pl.categories.length} kategori
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {pl.categories.map((cat: any, i: number) => (
                  <div
                    key={i}
                    className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-white/[0.06] cursor-default"
                  >
                    {cat.imageUrl ? (
                      <img
                        src={cat.imageUrl}
                        alt={cat.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white font-bold text-sm leading-tight drop-shadow-md line-clamp-1">
                        {cat.name}
                      </p>
                      <p className="text-white/85 text-xs mt-0.5">
                        {cat.items?.length || 0} ürün
                      </p>
                    </div>
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-[10px] font-bold">{i + 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Location & Contact */}
          {(pl.address || pl.phone || pl.instagram || pl.website) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="bg-[#262626] border border-white/[0.08] rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/20">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">Konum</h2>
              </div>

              {pl.address && (
                <>
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-white/[0.08] bg-white/[0.04] mb-4">
                    <iframe
                      title="Konum Haritası"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        pl.address + (pl.city ? ', ' + pl.city : '')
                      )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {pl.address}{pl.city ? `, ${pl.city}` : ''}
                  </p>
                  <a
                    href={
                      pl.mapsUrl ||
                      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pl.address + (pl.city ? ', ' + pl.city : ''))}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-lg transition-colors"
                  >
                    <MapPin className="w-4 h-4" /> Haritada Aç
                  </a>
                </>
              )}
            </motion.div>
          )}

          {/* About */}
          {(pl?.brandDescription || pl?.phone || pl?.instagram || pl?.website) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="bg-[#262626] border border-white/[0.08] rounded-xl p-5 text-white"
            >
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-4 h-4" />
                <h2 className="text-sm font-bold uppercase tracking-wider">Hakkımızda</h2>
              </div>
              {pl?.brandDescription && (
                <p className="text-sm text-white/90 leading-relaxed mb-4">{pl.brandDescription}</p>
              )}
              <div className="space-y-2">
                {pl?.phone && (
                  <a href={`tel:${pl.phone}`} className="flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors">
                    <Phone className="w-4 h-4" /> {pl.phone}
                  </a>
                )}
                {pl?.instagram && (
                  <a
                    href={pl.instagram.startsWith('http') ? pl.instagram : `https://instagram.com/${pl.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" /> {pl.instagram}
                  </a>
                )}
                {pl?.website && (
                  <a
                    href={pl.website.startsWith('http') ? pl.website : `https://${pl.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
                  >
                    <Globe className="w-4 h-4" /> {pl.website}
                  </a>
                )}
              </div>
            </motion.div>
          )}

          {/* NedQr Promo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="bg-[#2c2c2c] border border-white/[0.08] rounded-xl p-5 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <QrCode className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-white font-semibold text-sm">NedQr ile Oluşturuldu</span>
            </div>
            <p className="text-gray-400 text-xs mb-3">Siz de işletmeniz için dijital fiyat listesi, WiFi QR ve daha fazlasını ücretsiz oluşturun.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-500 text-xs font-medium transition-colors"
            >
              Ücretsiz QR Oluştur →
            </Link>
          </motion.div>

        </div>

        {/* Footer */}
        <footer className="bg-[#262626] border-t border-white/5 py-6">
          <div className="max-w-lg mx-auto px-4 text-center">
            <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
              <QrCode className="w-4 h-4 text-blue-500" />
              <span>NedQr tarafından oluşturulmuştur</span>
            </p>
          </div>
        </footer>

      </motion.main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#262626] flex flex-col"
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-zinc-900 via-gray-700 to-zinc-800 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight">NedQr</span>
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-white/90 hover:text-white bg-white/15 hover:bg-white/25 px-4 py-2 rounded-xl transition-all"
          >
            QR Oluştur
          </Link>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center p-4 pt-24 pb-8">
        <div className="max-w-4xl w-full">
          {renderContent()}
        </div>

      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
            <QrCode className="w-4 h-4 text-blue-500" />
            <span>NedQr tarafından oluşturulmuştur</span>
          </p>
        </div>
      </footer>
    </motion.main>
  );
}
