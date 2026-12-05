import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryView } from '@/components/views/CategoryView';
import { categories } from '@/data/categories';
import { isLocale, NON_DEFAULT_LOCALES } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';
import { getCategoryById, getSkillsByCategory } from '@/lib/skills';

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateStaticParams() {
  return NON_DEFAULT_LOCALES.flatMap((locale) =>
    categories.map((category) => ({ locale, id: category.id })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale) || locale === 'en') return {};
  const category = await getCategoryById(id, locale);
  const t = getMessages(locale).categoryPage;
  if (!category) return { title: t.notFoundTitle };
  const skills = await getSkillsByCategory(category.id, locale);
  return buildPageMetadata(locale, `/category/${category.id}`, {
    title: t.metaTitle(category.name),
    description: t.metaDescription(category.name, category.description, skills.length),
  });
}

export default async function LocalizedCategoryPage({ params }: PageProps) {
  const { locale, id } = await params;
  if (!isLocale(locale) || locale === 'en') notFound();
  return <CategoryView id={id} locale={locale} />;
}
