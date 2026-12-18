'use client';

import { Share2 } from 'lucide-react';

interface ShareButtonProps {
  title: string;
  description: string;
  slug: string;
}

export default function ShareButton({ title, description, slug }: ShareButtonProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title,
        text: description,
        url: `https://luxqrpro.site/blog/${slug}`,
      });
    } else {
      navigator.clipboard.writeText(`https://luxqrpro.site/blog/${slug}`);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10 transition-colors duration-200"
      title="Paylaş"
    >
      <Share2 className="w-4 h-4" strokeWidth={1.5} />
    </button>
  );
}
