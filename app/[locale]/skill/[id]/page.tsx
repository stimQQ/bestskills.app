import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SkillView } from '@/components/views/SkillView';
import { isLocale, NON_DEFAULT_LOCALES } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';
import { getAllSkillIds, getSkillById } from '@/lib/skills';

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateStaticParams() {
  const ids = getAllSkillIds();
  return NON_DEFAULT_LOCALES.flatMap((locale) => ids.map((id) => ({ locale, id })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale) || locale === 'en') return {};
  const skill = await getSkillById(id, locale);
  const t = getMessages(locale).skillPage;
  if (!skill) return { title: t.notFoundTitle };
  return buildPageMetadata(locale, `/skill/${skill.id}`, {
    title: t.metaTitle(skill.name),
    description: skill.intro.tagline,
    keywords: [skill.name, ...skill.tags, 'AI agent skill', 'Claude Code', 'Codex', 'Cursor'],
    type: 'article',
  });
}

export default async function LocalizedSkillPage({ params }: PageProps) {
  const { locale, id } = await params;
  if (!isLocale(locale) || locale === 'en') notFound();
  return <SkillView id={id} locale={locale} />;
}
