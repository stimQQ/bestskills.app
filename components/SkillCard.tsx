import Link from 'next/link';
import { Skill } from '@/lib/types';
import { Tag } from './Tag';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <Link href={`/skill/${skill.id}`} className="block">
      <div className="skill-card rounded-xl p-6 h-full">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-white truncate">{skill.name}</h3>
            <p className="mt-2 text-sm text-gray-400 line-clamp-2">{skill.description}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {skill.official && <Tag variant="official">Official</Tag>}
          {skill.tags.slice(0, 2).map((tag) => (
            tag !== 'official' && <Tag key={tag} variant="default">{tag}</Tag>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>by {skill.author}</span>
          <span className="text-purple-400 hover:text-purple-300">View details →</span>
        </div>
      </div>
    </Link>
  );
}
