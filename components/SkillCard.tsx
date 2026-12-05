import Link from 'next/link';
import { DEFAULT_LOCALE, type Locale, localePath } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { Tag } from './Tag';
import { StarCount } from './StarCount';

export interface SkillCardData {
  id: string;
  name: string;
  description: string;
  author: string;
  stars: number;
  official?: boolean;
  tags: string[];
}

interface SkillCardProps {
  skill: SkillCardData;
  locale?: Locale;
}

export function SkillCard({ skill, locale = DEFAULT_LOCALE }: SkillCardProps) {
  const officialLabel = getMessages(locale).skillPage.official;

  return (
    <Link href={localePath(locale, `/skill/${skill.id}`)} className="block">
      <div className="skill-card rounded-lg p-4 h-full flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-medium text-white min-w-0 break-words">{skill.name}</h3>
          <StarCount stars={skill.stars} className="shrink-0" />
        </div>
        <p className="mt-1.5 text-sm text-[#71717a] line-clamp-2">{skill.description}</p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <span className="text-sm text-[#71717a] truncate">{skill.author}</span>
          <div className="flex flex-wrap justify-end gap-1.5">
            {skill.official && <Tag variant="official">{officialLabel}</Tag>}
            {skill.tags.slice(0, 2).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
