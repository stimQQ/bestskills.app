import { CategoryCard } from '@/components/CategoryCard';
import { SkillCard } from '@/components/SkillCard';
import { getAllCategories, getFeaturedSkills, getAllSkills, getSkillCount } from '@/lib/skills';
import { categories } from '@/data/categories';
import Link from 'next/link';

export default async function HomePage() {
  const allCategories = await getAllCategories();
  const featuredSkills = await getFeaturedSkills();
  const allSkills = await getAllSkills();
  const skillCount = await getSkillCount();

  // Group skills by category
  const skillsByCategory = categories.map((cat) => ({
    category: cat,
    skills: allSkills.filter((s) => s.category === cat.id),
  }));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Curated Agent Skills
          </h1>
          <p className="mt-4 text-lg text-[#a1a1aa]">
            Hand-picked collection of {skillCount} high-quality SKILL.md files for Claude, Cursor, Codex, and other AI agents.
          </p>

          {/* Supported Platforms */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['Claude Desktop', 'Claude Code', 'Cursor', 'Codex', 'VS Code'].map((platform) => (
              <span
                key={platform}
                className="inline-flex items-center px-3 py-1.5 rounded-md text-sm bg-[#18181b] border border-[#27272a] text-[#a1a1aa]"
              >
                {platform}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#skills"
              className="btn-primary inline-flex items-center px-5 py-2.5 rounded-lg font-medium"
            >
              Browse Skills
            </a>
            <a
              href="https://github.com/anthropics/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white">Categories</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {allCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* All Skills Section */}
      <section id="skills" className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white">All Skills</h2>
            <p className="mt-1 text-sm text-[#71717a]">{skillCount} curated skills</p>
          </div>

          {skillsByCategory.map(({ category, skills }) => (
            skills.length > 0 && (
              <div key={category.id} className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{category.icon}</span>
                    <h3 className="text-base font-medium text-white">{category.name}</h3>
                    <span className="text-sm text-[#71717a]">{skills.length}</span>
                  </div>
                  <Link
                    href={`/category/${category.id}`}
                    className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
                  >
                    View all
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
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
