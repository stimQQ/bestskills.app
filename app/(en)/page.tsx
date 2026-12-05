import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  const m = getMessages('en').meta;
  return buildPageMetadata('en', '/', {
    title: m.siteTitle,
    description: m.siteDescription,
    keywords: m.siteKeywords,
  });
}

export default function HomePage() {
  return <HomeView locale="en" />;
}
