import type { Metadata } from 'next';
import { SkillView } from '@/components/views/SkillView';
import { getMessages } from '@/lib/messages';
import { buildPageMetadata } from '@/lib/seo';
import { getAllSkillIds, getSkillById } from '@/lib/skills';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllSkillIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const skill = await getSkillById(id, 'en');
  const t = getMessages('en').skillPage;
  if (!skill) return { title: t.notFoundTitle };
  return buildPageMetadata('en', `/skill/${skill.id}`, {
    title: t.metaTitle(skill.name),
    description: skill.intro.tagline,
    keywords: [skill.name, ...skill.tags, 'AI agent skill', 'Claude Code', 'Codex', 'Cursor'],
    type: 'article',
  });
}

export default async function SkillPage({ params }: PageProps) {
  const { id } = await params;
  return <SkillView id={id} locale="en" />;
}
