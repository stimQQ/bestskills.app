import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SkillCard } from '@/components/SkillCard';
import { getCategoryById, getSkillsByCategory, getAllCategories } from '@/lib/skills';
import { categories } from '@/data/categories';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    id: category.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const category = await getCategoryById(id);

  if (!category) {
    return {
      title: 'Category Not Found - BestSkills',
    };
  }

  return {
    title: `${category.name} Skills - BestSkills`,
    description: `Browse ${category.description.toLowerCase()}. Curated agent skills for AI agents.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { id } = await params;
  const category = await getCategoryById(id);

  if (!category) {
    notFound();
  }

  const skills = await getSkillsByCategory(category.id);
  const allCategories = await getAllCategories();
  const otherCategories = allCategories.filter((c) => c.id !== category.id);

  return (
    <div className="min-h-screen tech-bg">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[#71717a]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-white">{category.name}</li>
            </ol>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-3xl">{category.icon}</span>
            <div>
              <h1 className="text-3xl font-semibold text-white">{category.name}</h1>
              <p className="mt-1 text-base text-[#a1a1aa]">{category.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-base text-[#71717a]">
            {skills.length} skill{skills.length !== 1 ? 's' : ''}
          </p>

          {skills.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#71717a]">No skills in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-medium text-white mb-4">Other Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="flex items-center gap-2 p-3 rounded-lg bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] transition-colors"
              >
                <span className="text-lg">{cat.icon}</span>
                <span className="text-sm text-[#a1a1aa]">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
