import type { Metadata } from 'next';
import { CategoryView } from '@/components/views/CategoryView';
import { categories } from '@/data/categories';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';
import { getCategoryById, getSkillsByCategory } from '@/lib/skills';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({ id: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const category = await getCategoryById(id, 'en');
  const t = getMessages('en').categoryPage;
  if (!category) return { title: t.notFoundTitle };
  const skills = await getSkillsByCategory(category.id, 'en');
  return buildPageMetadata('en', `/category/${category.id}`, {
    title: t.metaTitle(category.name),
    description: t.metaDescription(category.name, category.description, skills.length),
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { id } = await params;
  return <CategoryView id={id} locale="en" />;
}
