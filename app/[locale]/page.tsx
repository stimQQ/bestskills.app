import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeView } from '@/components/views/HomeView';
import { isLocale, NON_DEFAULT_LOCALES } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === 'en') return {};
  const m = getMessages(locale).meta;
  return buildPageMetadata(locale, '/', {
    title: m.siteTitle,
    description: m.siteDescription,
    keywords: m.siteKeywords,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === 'en') notFound();
  return <HomeView locale={locale} />;
}
