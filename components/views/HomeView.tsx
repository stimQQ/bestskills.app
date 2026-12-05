import Link from 'next/link';
import { CategoryTabs, type CategoryTab } from '@/components/CategoryTabs';
import { HomeGuide } from '@/components/HomeGuide';
import { type Locale, localePath } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildHomeJsonLd, jsonLdScript } from '@/lib/seo';
import { getAllCategories, getAllSkills, getCatalogStats, toSummary } from '@/lib/skills';

const SKILLS_PER_TAB = 12;

export async function HomeView({ locale }: { locale: Locale }) {
  const [allSkills, categories] = await Promise.all([
    getAllSkills(locale),
    getAllCategories(locale),
  ]);
  const { updatedAt } = getCatalogStats();
  const t = getMessages(locale).home;

  const tabs: CategoryTab[] = [
    {
      id: 'popular',
      label: t.mostPopularTab,
      skills: allSkills.slice(0, SKILLS_PER_TAB).map((s) => toSummary(s)),
    },
    ...categories
      .map((cat) => ({
        id: cat.id,
        label: cat.name,
        href: localePath(locale, `/category/${cat.id}`),
        skills: allSkills
          .filter((s) => s.category === cat.id)
          .slice(0, SKILLS_PER_TAB)
          .map((s) => toSummary(s)),
      }))
      .filter((tab) => tab.skills.length > 0),
  ];

  const jsonLd = buildHomeJsonLd(locale, updatedAt);

  return (
    <div className="min-h-screen tech-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* Hero: H1 followed directly by the category tabs */}
      <section
        id="categories"
        className="hero-bg relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a] overflow-hidden"
      >
        <div className="relative z-10 mx-auto max-w-6xl">
          <h1 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance">
            {t.h1}
          </h1>
          <div id="skills" className="mt-10 scroll-mt-20">
            <CategoryTabs tabs={tabs} locale={locale} />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-4">{t.howItWorksTitle}</h2>
            <p className="text-[#a1a1aa]">{t.howItWorksSubtitle}</p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {t.howItWorksSteps.map((step, i) => (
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
              href={localePath(locale, '/getting-started')}
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              {t.readFullGuide}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <HomeGuide updatedAt={updatedAt} locale={locale} />
    </div>
  );
}
