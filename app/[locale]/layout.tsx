import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocaleShell } from '@/components/LocaleShell';
import { isLocale, NON_DEFAULT_LOCALES, OG_LOCALE } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { canonicalUrl, OG_IMAGE_URL, SITE_NAME, SITE_URL } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getMessages(locale).meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: t.siteTitle,
    description: t.siteDescription,
    keywords: t.siteKeywords,
    openGraph: {
      title: t.ogTitle,
      description: t.ogDescription,
      url: canonicalUrl(locale, '/'),
      siteName: SITE_NAME,
      type: 'website',
      locale: OG_LOCALE[locale],
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: t.ogTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.ogTitle,
      description: t.ogDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === 'en') notFound();

  return <LocaleShell locale={locale}>{children}</LocaleShell>;
}
