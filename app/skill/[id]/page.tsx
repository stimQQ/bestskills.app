import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getSkillById, getRelatedSkills, getCategoryById, getAllSkillIds, toSummary } from '@/lib/skills';
import { InstallCommands } from '@/components/InstallCommands';
import { SkillCard } from '@/components/SkillCard';
import { Tag } from '@/components/Tag';
import { StarCount } from '@/components/StarCount';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllSkillIds().map((id) => ({ id }));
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
    title: `${skill.name} - What It Does & How to Install | BestSkills`,
    description: skill.intro.tagline,
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-medium text-white mb-3">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base text-[#d4d4d8] leading-relaxed">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71717a]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const GITHUB_ICON = (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export default async function SkillPage({ params }: PageProps) {
  const { id } = await params;
  const skill = await getSkillById(id);

  if (!skill) {
    notFound();
  }

  const category = await getCategoryById(skill.category);
  const relatedSkills = await getRelatedSkills(skill);
  const { intro } = skill;

  return (
    <div className="min-h-screen tech-bg">
      {/* Header */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <nav className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[#71717a]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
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

          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-semibold text-white">{skill.name}</h1>
              <p className="mt-3 text-lg text-[#d4d4d8] leading-relaxed">{intro.tagline}</p>
            </div>
            {skill.official && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                Official
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Tag variant="category">{category?.name}</Tag>
            {skill.tags.slice(0, 4).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
            <span className="text-sm text-[#71717a]">by {skill.author}</span>
            <StarCount stars={skill.stars} />
            <a
              href={skill.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#71717a] hover:text-white transition-colors"
            >
              {GITHUB_ICON}
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Introduction + sidebar */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-10 min-w-0">
            <Section title="What it is">
              <div className="space-y-4">
                {intro.overview.map((paragraph) => (
                  <p key={paragraph} className="text-base text-[#d4d4d8] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Section>

            <Section title="What it can do">
              <BulletList items={intro.capabilities} />
            </Section>

            <Section title="When to use it">
              <BulletList items={intro.useCases} />
            </Section>

            <Section title="How it works">
              <ol className="space-y-3">
                {intro.howItWorks.map((step, i) => (
                  <li key={step} className="flex gap-3 text-base text-[#d4d4d8] leading-relaxed">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#27272a] text-xs font-medium text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="Try asking">
              <div className="grid gap-3 sm:grid-cols-2">
                {intro.examplePrompts.map((prompt) => (
                  <div key={prompt} className="rounded-lg bg-[#18181b] border border-[#27272a] px-4 py-3 text-sm text-[#e4e4e7]">
                    &ldquo;{prompt}&rdquo;
                  </div>
                ))}
              </div>
            </Section>

            <Section title="How to install">
              <InstallCommands install={skill.install} firstPrompt={intro.examplePrompts[0]} />
            </Section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-20 self-start">
            <div className="rounded-xl bg-[#111113] border border-[#27272a] p-5">
              <h2 className="text-sm font-medium text-white mb-3">What you need</h2>
              {intro.requirements.length > 0 ? (
                <ul className="space-y-2">
                  {intro.requirements.map((req) => (
                    <li key={req} className="text-sm text-[#a1a1aa] leading-relaxed">
                      {req}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#a1a1aa]">Nothing beyond an AI agent that supports skills.</p>
              )}
            </div>

            <div className="rounded-xl bg-[#111113] border border-[#27272a] p-5 space-y-3 text-sm">
              <h2 className="font-medium text-white">Source</h2>
              <dl className="space-y-2">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#71717a]">Repository</dt>
                  <dd className="text-right">
                    <a href={skill.repo} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 break-all">
                      {skill.install.source}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#71717a]">Stars</dt>
                  <dd className="text-[#e4e4e7] tabular-nums">{skill.stars.toLocaleString('en-US')}</dd>
                </div>
                {skill.license && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#71717a]">License</dt>
                    <dd className="text-[#e4e4e7] text-right">{skill.license.length > 40 ? 'See repository' : skill.license}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <dt className="text-[#71717a]">Files</dt>
                  <dd className="text-[#e4e4e7] tabular-nums">{skill.fileCount}</dd>
                </div>
              </dl>
              {skill.repoDescription && <p className="text-[#a1a1aa] leading-relaxed">{skill.repoDescription}</p>}
              <a
                href={skill.skillMdUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
              >
                {GITHUB_ICON}
                Read SKILL.md on GitHub
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Skills */}
      {relatedSkills.length > 0 && (
        <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-lg font-medium text-white mb-4">More {category?.name} skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedSkills.map((relatedSkill) => (
                <SkillCard key={relatedSkill.id} skill={toSummary(relatedSkill)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
