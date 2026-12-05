import type { Metadata } from 'next';
import { GettingStartedView } from '@/components/views/GettingStartedView';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  const g = getMessages('en').gettingStarted;
  return buildPageMetadata('en', '/getting-started', {
    title: g.metaTitle,
    description: g.metaDescription,
  });
}

export default function GettingStartedPage() {
  return <GettingStartedView locale="en" />;
}
