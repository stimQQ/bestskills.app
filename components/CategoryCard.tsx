import Link from 'next/link';
import { Category } from '@/lib/types';
import { getSkillCountByCategory } from '@/lib/skills';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const skillCount = getSkillCountByCategory(category.id);

  return (
    <Link href={`/category/${category.id}`} className="block">
      <div className="category-card rounded-xl p-6 h-full">
        <div className="text-4xl mb-4">{category.icon}</div>
        <h3 className="text-lg font-semibold text-white">{category.name}</h3>
        <p className="mt-2 text-sm text-gray-400">{category.description}</p>
        <div className="mt-4 text-xs text-gray-500">
          {skillCount} skill{skillCount !== 1 ? 's' : ''}
        </div>
      </div>
    </Link>
  );
}
