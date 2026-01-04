import Link from 'next/link';
import { Skill } from '@/lib/types';
import { Tag } from './Tag';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <Link href={`/skill/${skill.id}`} className="block">
      <div className="skill-card rounded-lg p-4 h-full">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-medium text-white">{skill.name}</h3>
            <p className="mt-1.5 text-sm text-[#71717a] line-clamp-2">{skill.description}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {skill.official && <Tag variant="official">Official</Tag>}
          {skill.tags.slice(0, 2).map((tag) => (
            tag !== 'official' && <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-3 text-sm text-[#71717a]">
          {skill.author}
        </div>
      </div>
    </Link>
  );
}
