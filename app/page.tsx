import { CategoryCard } from '@/components/CategoryCard';
import { SkillCard } from '@/components/SkillCard';
import { getAllCategories, getAllSkills, getCatalogStats, toSummary } from '@/lib/skills';
import { categories } from '@/data/categories';
import Link from 'next/link';

export default async function HomePage() {
  const allCategories = await getAllCategories();
  const allSkills = await getAllSkills();
  const { totalSkills: skillCount, totalRepos, minStars } = getCatalogStats();

  // Top skills per category (allSkills is already sorted by stars)
  const TOP_PER_CATEGORY = 6;
  const skillsByCategory = categories.map((cat) => {
    const inCategory = allSkills.filter((s) => s.category === cat.id);
    return { category: cat, total: inCategory.length, skills: inCategory.slice(0, TOP_PER_CATEGORY) };
  });

  return (
    <div className="min-h-screen tech-bg">
      {/* Hero Section */}
      <section className="hero-bg relative py-24 px-4 sm:px-6 lg:px-8 border-b border-[#27272a] overflow-hidden">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            AI Skills for Creators
          </h1>
          <p className="mt-6 text-xl text-[#a1a1aa]">
            {skillCount.toLocaleString('en-US')} hand-reviewed skills for writing, design, video, social media and everyday work, picked from {totalRepos.toLocaleString('en-US')} GitHub repositories with {minStars}+ stars. Each one is explained in plain language, with install commands for Claude, Codex, Cursor and other AI agents.
          </p>

          {/* Supported Platforms */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {['Claude Desktop', 'Claude Code', 'Cursor', 'Codex', 'VS Code'].map((platform) => (
              <span
                key={platform}
                className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-[#18181b]/80 border border-[#27272a] text-[#a1a1aa] backdrop-blur-sm"
              >
                {platform}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#skills"
              className="btn-primary inline-flex items-center px-6 py-3 font-medium"
            >
              Browse Skills
            </a>
            <a
              href="https://github.com/anthropics/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 px-6 py-3 font-medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-4">How it Works</h2>
            <p className="text-[#a1a1aa]">Get started with Agent Skills in 4 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                <span className="text-xl font-bold text-white">1</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Browse</h3>
              <p className="text-sm text-[#a1a1aa]">Find a skill by category, ranked by GitHub stars</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                <span className="text-xl font-bold text-white">2</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Read</h3>
              <p className="text-sm text-[#a1a1aa]">See what it does, when to use it and what you need</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                <span className="text-xl font-bold text-white">3</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Install</h3>
              <p className="text-sm text-[#a1a1aa]">Copy one command to install it from the author&apos;s GitHub</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                <span className="text-xl font-bold text-white">4</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Use</h3>
              <p className="text-sm text-[#a1a1aa]">Ask your AI agent in plain language and it applies the skill</p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/getting-started"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              Read the full guide
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-white">Categories</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {allCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* All Skills Section */}
      <section id="skills" className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-white">Top Skills by Category</h2>
            <p className="mt-2 text-base text-[#71717a]">
              The most-starred skills in each category. Open a category to search all {skillCount.toLocaleString('en-US')}.
            </p>
          </div>

          {skillsByCategory.map(({ category, skills, total }) => (
            skills.length > 0 && (
              <div key={category.id} className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{category.icon}</span>
                    <h3 className="text-xl font-medium text-white">{category.name}</h3>
                    <span className="text-base text-[#71717a]">({total})</span>
                  </div>
                  <Link
                    href={`/category/${category.id}`}
                    className="text-base text-[#a1a1aa] hover:text-white transition-colors"
                  >
                    View all {total} →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {skills.map((skill) => (
                    <SkillCard key={skill.id} skill={toSummary(skill)} />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </section>
    </div>
  );
}
