import {
  ExternalLink,
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Music,
  Send,
  Twitter,
  Youtube,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Parses the hex colors inside a CSS background value and decides whether it
// is light or dark overall, so foreground colors can adapt for readability.
export function isLightBackground(background?: string): boolean {
  if (!background) return false;
  const hexes = background.match(/#[0-9a-fA-F]{3,6}\b/g);
  if (!hexes || hexes.length === 0) return false;
  const total = hexes.reduce((sum, hex) => {
    let h = hex.slice(1);
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return sum + (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }, 0);
  return total / hexes.length > 0.55;
}

// Adaptive foreground classes for bio link pages rendered on user-picked
// gradient/image backgrounds.
export function getBioTheme(background?: string) {
  const light = isLightBackground(background);
  return {
    isLight: light,
    title: light ? 'text-gray-900' : 'text-white',
    subtitle: light ? 'text-gray-600' : 'text-white/75',
    muted: light ? 'text-gray-500' : 'text-white/50',
    linkButton: light
      ? 'bg-white/70 hover:bg-white/90 border-white/80 text-gray-900'
      : 'bg-white/10 hover:bg-white/20 border-white/20 hover:border-white/40 text-white',
    avatarRing: light ? 'ring-white/80' : 'ring-white/30',
    avatarFallback: light
      ? 'bg-white/60 border-white/80 text-gray-400'
      : 'bg-white/15 border-white/30 text-white/70',
    overlay: light
      ? 'bg-gradient-to-b from-white/10 via-transparent to-black/10'
      : 'bg-gradient-to-b from-white/5 via-transparent to-black/20',
  };
}

// Returns a brand-ish icon for a link URL so bio link pages look like
// professional link-in-bio tools instead of plain text buttons.
export function getLinkIcon(url?: string): LucideIcon {
  if (!url) return ExternalLink;
  const u = url.toLowerCase();
  if (u.includes('instagram.com')) return Instagram;
  if (u.includes('facebook.com') || u.includes('fb.com') || u.includes('fb.me')) return Facebook;
  if (u.includes('twitter.com') || u.includes('x.com')) return Twitter;
  if (u.includes('youtube.com') || u.includes('youtu.be')) return Youtube;
  if (u.includes('tiktok.com') || u.includes('spotify.com') || u.includes('soundcloud.com')) return Music;
  if (u.includes('github.com')) return Github;
  if (u.includes('linkedin.com')) return Linkedin;
  if (u.includes('wa.me') || u.includes('whatsapp.com')) return MessageCircle;
  if (u.includes('t.me') || u.includes('telegram.')) return Send;
  if (u.startsWith('mailto:')) return Mail;
  if (u.startsWith('http')) return Globe;
  return ExternalLink;
}
