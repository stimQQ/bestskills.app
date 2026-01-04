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
    description: `Browse ${category.description.toLowerCase()}. Curated agent skills for AI coding assistants.`,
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
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-white">{category.name}</li>
            </ol>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-4xl font-bold text-white">{category.name}</h1>
              <p className="mt-2 text-lg text-gray-400">{category.description}</p>
            </div>
          </div>

          <p className="text-gray-500">
            {skills.length} skill{skills.length !== 1 ? 's' : ''} in this category
          </p>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl">
          {skills.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">No skills in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white mb-8">Other Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="flex items-center gap-3 p-4 rounded-lg bg-[#1a1a1a] border border-[#262626] hover:border-[#404040] transition-colors"
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-sm text-gray-300">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
