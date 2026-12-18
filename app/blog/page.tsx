import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, ArrowRight, QrCode, Home, FileText, Zap, Shield, Users, Mail, CheckCircle, TrendingUp } from 'lucide-react';
import { getAllPosts } from '@/lib/db';
import NewsletterForm from '@/components/NewsletterForm';
import BlogPageContent from '@/components/BlogPageContent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'NedQr Blog - QR Kod Rehberi ve Güncel Haberler',
  description: 'QR kod oluşturma ipuçları, kullanım rehberleri ve en son teknoloji haberleri. NedQr blogunda QR kod dünyasını keşfedin.',
  keywords: ['qr kod blog', 'qr kod rehberi', 'qr kod ipuçları', 'nedqr blog'],
  openGraph: {
    title: 'NedQr Blog - QR Kod Rehberi ve Güncel Haberler',
    description: 'QR kod oluşturma ipuçları, kullanım rehberleri ve en son teknoloji haberleri.',
    url: 'https://luxqrpro.site/blog',
    siteName: 'NedQr',
    type: 'website',
    locale: 'tr_TR',
    images: '/favicon.svg',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NedQr Blog - QR Kod Rehberi ve Güncel Haberler',
    description: 'QR kod oluşturma ipuçları, kullanım rehberleri ve en son teknoloji haberleri.',
    creator: '@luxqrpro',
    images: '/favicon.svg',
  },
};

async function getPosts() {
  try {
    const posts = await getAllPosts();
    console.log('Posts data:', posts);
    return posts || [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return <BlogPageContent posts={posts} />;
}
