import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SkillList } from '@/components/SkillList';
import { type Locale, localePath } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildCategoryJsonLd, jsonLdScript } from '@/lib/seo';
import {
  getAllCategories,
  getCatalogStats,
  getCategoryById,
  getSkillsByCategory,
  toSummary,
} from '@/lib/skills';

export async function CategoryView({ id, locale }: { id: string; locale: Locale }) {
  const category = await getCategoryById(id, locale);
  if (!category) notFound();

  const [skills, allCategories] = await Promise.all([
    getSkillsByCategory(category.id, locale),
    getAllCategories(locale),
  ]);
  const { minStars } = getCatalogStats();
  const otherCategories = allCategories.filter((c) => c.id !== category.id);
  const t = getMessages(locale).categoryPage;
  const jsonLd = buildCategoryJsonLd(locale, category, skills);

  return (
    <div className="min-h-screen tech-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-[#71717a]">
              <li>
                <Link href={localePath(locale, '/')} className="hover:text-white transition-colors">
                  {t.home}
                </Link>
              </li>
              <li>/</li>
              <li className="text-white">{category.name}</li>
            </ol>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">{category.icon}</span>
            <div>
              <h1 className="text-3xl font-semibold text-white">{category.name}</h1>
              <p className="mt-1 text-base text-[#a1a1aa]">{category.description}</p>
              <p className="mt-1 text-sm text-[#71717a]">{t.countSubtitle(skills.length, minStars)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {skills.length > 0 ? (
            <SkillList skills={skills.map(toSummary)} locale={locale} />
          ) : (
            <div className="text-center py-12">
              <p className="text-[#71717a]">{t.empty}</p>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-medium text-white mb-4">{t.otherCategories}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                href={localePath(locale, `/category/${cat.id}`)}
                className="flex items-center gap-2 p-3 rounded-lg bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] transition-colors"
              >
                <span className="text-lg" aria-hidden="true">{cat.icon}</span>
                <span className="text-sm text-[#a1a1aa]">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
