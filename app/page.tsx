import Link from 'next/link';
import { CategoryTabs, type CategoryTab } from '@/components/CategoryTabs';
import { HomeGuide, HOME_FAQ } from '@/components/HomeGuide';
import { getAllSkills, getCatalogStats, toSummary } from '@/lib/skills';
import { categories } from '@/data/categories';

const SKILLS_PER_TAB = 12;

const HOW_IT_WORKS = [
  { title: 'Browse', body: 'Find a skill by category, ranked by GitHub stars' },
  { title: 'Read', body: 'See what it does, when to use it and what you need' },
  { title: 'Install', body: "Copy one command to install it from the author's GitHub" },
  { title: 'Use', body: 'Ask your AI agent in plain language and it applies the skill' },
];

export default async function HomePage() {
  const allSkills = await getAllSkills(); // sorted by stars
  const { updatedAt } = getCatalogStats();

  const tabs: CategoryTab[] = [
    {
      id: 'popular',
      label: 'Most Popular',
      skills: allSkills.slice(0, SKILLS_PER_TAB).map((s) => toSummary(s)),
    },
    ...categories
      .map((cat) => ({
        id: cat.id,
        label: cat.name,
        href: `/category/${cat.id}`,
        skills: allSkills
          .filter((s) => s.category === cat.id)
          .slice(0, SKILLS_PER_TAB)
          .map((s) => toSummary(s)),
      }))
      .filter((tab) => tab.skills.length > 0),
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="min-h-screen tech-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Hero: H1 followed directly by the category tabs */}
      <section id="categories" className="hero-bg relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a] overflow-hidden">
        <div className="relative z-10 mx-auto max-w-6xl">
          <h1 className="text-center text-4xl sm:whitespace-nowrap sm:text-[40px] md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white">
            1,000 Curated Skills for Creators
          </h1>
          <div id="skills" className="mt-10 scroll-mt-20">
            <CategoryTabs tabs={tabs} />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-4">How it Works</h2>
            <p className="text-[#a1a1aa]">Get started with Agent Skills in 4 simple steps</p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                  <span className="text-xl font-bold text-white">{i + 1}</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">{step.title}</h3>
                <p className="text-sm text-[#a1a1aa]">{step.body}</p>
              </li>
            ))}
          </ol>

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

      <HomeGuide updatedAt={updatedAt} />
    </div>
  );
}
