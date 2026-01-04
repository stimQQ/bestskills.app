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
      <div className="category-card rounded-lg p-3 h-full text-center">
        <div className="text-2xl mb-1">{category.icon}</div>
        <h3 className="text-xs font-medium text-white">{category.name}</h3>
        <div className="mt-0.5 text-xs text-[#71717a]">{skillCount}</div>
      </div>
    </Link>
  );
}
