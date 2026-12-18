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

// Parses the hex colors inside a CSS background value and returns the
// luminance of every stop, so foreground colors and scrims can adapt.
function backgroundLuminances(background?: string): number[] {
  if (!background) return [];
  const hexes = background.match(/#[0-9a-fA-F]{3,6}\b/g);
  if (!hexes || hexes.length === 0) return [];
  return hexes.map((hex) => {
    let h = hex.slice(1);
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  });
}

export function isLightBackground(background?: string): boolean {
  const lums = backgroundLuminances(background);
  if (lums.length === 0) return false;
  const avg = lums.reduce((s, l) => s + l, 0) / lums.length;
  return avg > 0.55;
}

// Adaptive foreground classes for bio link pages rendered on user-picked
// gradient/image backgrounds. Mixed gradients (bright top, dark bottom or
// the reverse) get a corrective scrim so text stays readable on every stop.
export function getBioTheme(background?: string) {
  const lums = backgroundLuminances(background);
  const avg = lums.length ? lums.reduce((s, l) => s + l, 0) / lums.length : 0;
  const min = lums.length ? Math.min(...lums) : 0;
  const max = lums.length ? Math.max(...lums) : 0;
  // Dark text only wins when the average is clearly light; anything else is
  // treated as dark so white text is used.
  const light = lums.length > 0 && avg > 0.55;
  // Mixed gradients need a flat scrim on top of the gentle vertical gradient
  // so the foreground keeps contrast even over the "wrong" end of the bg.
  const overlay = light
    ? min < 0.45
      ? 'bg-gradient-to-b from-white/35 via-white/15 to-white/30'
      : 'bg-gradient-to-b from-white/10 via-transparent to-black/10'
    : max > 0.5
      ? 'bg-gradient-to-b from-black/25 via-black/10 to-black/40'
      : 'bg-gradient-to-b from-white/5 via-transparent to-black/20';

  return {
    isLight: light,
    title: light ? 'text-slate-900' : 'text-white',
    subtitle: light ? 'text-slate-700' : 'text-white/85',
    muted: light ? 'text-slate-600' : 'text-white/65',
    linkButton: light
      ? 'bg-white/80 hover:bg-white border-black/10 text-slate-900 shadow-sm'
      : 'bg-black/25 hover:bg-black/35 border-white/25 hover:border-white/45 text-white',
    avatarRing: light ? 'ring-black/15' : 'ring-white/30',
    avatarFallback: light
      ? 'bg-white/70 border-black/10 text-slate-500'
      : 'bg-white/15 border-white/30 text-white/70',
    overlay,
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
