import type { Metadata } from 'next';
import { LocaleShell } from '@/components/LocaleShell';
import { getMessages } from '@/lib/messages';
import { OG_IMAGE_URL, SITE_NAME, SITE_URL } from '@/lib/seo';

const t = getMessages('en').meta;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: t.siteTitle,
  description: t.siteDescription,
  keywords: t.siteKeywords,
  openGraph: {
    title: t.ogTitle,
    description: t.ogDescription,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: t.ogTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: t.ogTitle,
    description: t.ogDescription,
    images: [OG_IMAGE_URL],
  },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <LocaleShell locale="en">{children}</LocaleShell>;
}
