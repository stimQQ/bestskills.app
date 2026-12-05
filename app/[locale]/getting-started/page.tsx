import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GettingStartedView } from '@/components/views/GettingStartedView';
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
  const g = getMessages(locale).gettingStarted;
  return buildPageMetadata(locale, '/getting-started', {
    title: g.metaTitle,
    description: g.metaDescription,
  });
}

export default async function LocalizedGettingStartedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === 'en') notFound();
  return <GettingStartedView locale={locale} />;
}
