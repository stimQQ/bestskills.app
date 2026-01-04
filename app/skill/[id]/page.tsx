import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getSkillById, getRelatedSkills, getCategoryById } from '@/lib/skills';
import { skills } from '@/data/skills';
import { CopyButton } from '@/components/CopyButton';
import { SkillCard } from '@/components/SkillCard';
import { Tag } from '@/components/Tag';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return skills.map((skill) => ({
    id: skill.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const skill = await getSkillById(id);

  if (!skill) {
    return {
      title: 'Skill Not Found - BestSkills',
    };
  }

  return {
    title: `${skill.name} - BestSkills`,
    description: skill.description,
  };
}

export default async function SkillPage({ params }: PageProps) {
  const { id } = await params;
  const skill = await getSkillById(id);

  if (!skill) {
    notFound();
  }

  const category = await getCategoryById(skill.category);
  const relatedSkills = await getRelatedSkills(skill);

  return (
    <div className="min-h-screen tech-bg">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[#71717a]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href={`/category/${skill.category}`} className="hover:text-white transition-colors">
                  {category?.name}
                </Link>
              </li>
              <li>/</li>
              <li className="text-white">{skill.name}</li>
            </ol>
          </nav>

          {/* Skill Header */}
          <div>
            <h1 className="text-2xl font-semibold text-white">{skill.name}</h1>
            <p className="mt-2 text-sm text-[#a1a1aa]">{skill.description}</p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {skill.official && <Tag variant="official">Official</Tag>}
              <Tag variant="category">{category?.name}</Tag>
              {skill.tags.filter(t => t !== 'official').map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            {/* Author & Links */}
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="text-sm text-[#71717a]">
                by <span className="text-[#a1a1aa]">{skill.author}</span>
              </span>
              <a
                href={skill.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* When to Use */}
          <div className="mb-10">
            <h2 className="text-base font-medium text-white mb-3">When to Use</h2>
            <div className="p-4 rounded-lg bg-[#18181b] border border-[#27272a]">
              <p className="text-sm text-[#a1a1aa] leading-relaxed">{skill.useCase}</p>
            </div>
          </div>

          {/* How to Use */}
          <div className="mb-10">
            <h2 className="text-base font-medium text-white mb-3">How to Use</h2>
            <div className="p-4 rounded-lg bg-[#18181b] border border-[#27272a]">
              <div className="text-sm text-[#a1a1aa] leading-relaxed whitespace-pre-line">{skill.howToUse}</div>
            </div>
          </div>

          {/* SKILL.md Content */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-medium text-white">SKILL.md</h2>
              <CopyButton text={skill.skillMd} />
            </div>
            <div className="p-4 rounded-lg bg-[#0f0f0f] border border-[#27272a] overflow-x-auto">
              <pre className="text-sm text-[#a1a1aa] font-mono whitespace-pre-wrap">{skill.skillMd}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Related Skills */}
      {relatedSkills.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-base font-medium text-white mb-4">Related Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedSkills.map((relatedSkill) => (
                <SkillCard key={relatedSkill.id} skill={relatedSkill} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
