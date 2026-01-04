import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getSkillById, getRelatedSkills, getCategoryById } from '@/lib/skills';
import { skills } from '@/data/skills';
import { CopyButton } from '@/components/CopyButton';
import { SkillCard } from '@/components/SkillCard';
import { Tag } from '@/components/Tag';
import { MarkdownContent } from '@/components/MarkdownContent';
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
  const hasFullContent = !!skill.fullSkillMd;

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
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl font-semibold text-white">{skill.name}</h1>
              {skill.official && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-500/10 text-green-400 border border-green-500/20">
                  Official
                </span>
              )}
            </div>
            <p className="mt-3 text-base text-[#a1a1aa]">{skill.description}</p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              <Tag variant="category">{category?.name}</Tag>
              {skill.tags.filter(t => t !== 'official').map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            {/* Author, License & Links */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="text-[#71717a]">
                by <span className="text-[#a1a1aa]">{skill.author}</span>
              </span>
              {skill.license && (
                <span className="text-[#71717a]">
                  License: <span className="text-[#a1a1aa]">{skill.license}</span>
                </span>
              )}
              <a
                href={skill.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#a1a1aa] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-[#27272a] bg-[#0f0f0f]/50">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* When to Use */}
            <div>
              <h2 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#60a5fa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                When to Use
              </h2>
              <p className="text-base text-[#a1a1aa] leading-relaxed">{skill.useCase}</p>
            </div>
            {/* How to Use */}
            <div>
              <h2 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#34d399]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                How to Use
              </h2>
              <div className="text-base text-[#a1a1aa] leading-relaxed whitespace-pre-line">{skill.howToUse}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Full SKILL.md Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-medium text-white flex items-center gap-2">
              <svg className="w-5 h-5 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              SKILL.md
            </h2>
            <CopyButton text={skill.fullSkillMd || skill.skillMd} />
          </div>

          {hasFullContent ? (
            <div className="p-6 rounded-xl bg-[#18181b] border border-[#27272a]">
              <MarkdownContent content={skill.fullSkillMd!} />
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-[#0f0f0f] border border-[#27272a] overflow-x-auto">
              <pre className="text-base text-[#a1a1aa] font-mono whitespace-pre-wrap">{skill.skillMd}</pre>
            </div>
          )}

          {/* References */}
          {skill.references && skill.references.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#fbbf24]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Additional References
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skill.references.map((ref) => (
                  <div key={ref.name} className="p-4 rounded-lg bg-[#18181b] border border-[#27272a]">
                    <h4 className="font-medium text-white mb-1">{ref.name}</h4>
                    <p className="text-sm text-[#71717a] mb-3">{ref.description}</p>
                    {ref.content ? (
                      <details className="group">
                        <summary className="text-sm text-[#60a5fa] hover:text-[#93c5fd] cursor-pointer">
                          View content
                        </summary>
                        <div className="mt-3 p-3 rounded bg-[#0f0f0f] max-h-64 overflow-y-auto">
                          <pre className="text-xs text-[#a1a1aa] font-mono whitespace-pre-wrap">{ref.content}</pre>
                        </div>
                      </details>
                    ) : (
                      <a
                        href={`${skill.repo}/${ref.name}.md`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#60a5fa] hover:text-[#93c5fd]"
                      >
                        View on GitHub →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Skills */}
      {relatedSkills.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-xl font-medium text-white mb-4">Related Skills</h2>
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
