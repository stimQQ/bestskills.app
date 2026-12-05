'use client';

import { useMemo, useState } from 'react';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { SkillCard, SkillCardData } from './SkillCard';

const PAGE_SIZE = 48;

type SortKey = 'stars' | 'name';

export function SkillList({ skills, locale = DEFAULT_LOCALE }: { skills: SkillCardData[]; locale?: Locale }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('stars');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const t = getMessages(locale).skillList;

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = terms.length
      ? skills.filter((s) => {
          const text = `${s.name} ${s.description} ${s.author} ${s.tags.join(' ')}`.toLowerCase();
          return terms.every((term) => text.includes(term));
        })
      : skills;
    return sort === 'name'
      ? [...matches].sort((a, b) => a.name.localeCompare(b.name))
      : [...matches].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  }, [skills, query, sort]);

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(PAGE_SIZE);
          }}
          placeholder={t.searchPlaceholder(skills.length)}
          className="w-full sm:max-w-sm rounded-lg bg-[#18181b] border border-[#27272a] px-4 py-2 text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-[#52525b]"
        />
        <div className="flex items-center gap-3 text-sm text-[#71717a]">
          <span>{t.countLabel(filtered.length)}</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg bg-[#18181b] border border-[#27272a] px-3 py-2 text-sm text-[#a1a1aa] focus:outline-none"
            aria-label={t.sortLabel}
          >
            <option value="stars">{t.sortStars}</option>
            <option value="name">{t.sortName}</option>
          </select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, index) => (
            <div key={skill.id} hidden={index >= visible} className={index >= visible ? 'hidden' : undefined}>
              <SkillCard skill={skill} locale={locale} />
            </div>
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-[#71717a]">{t.noMatch(query)}</p>
      )}

      {visible < filtered.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="btn-secondary inline-flex items-center px-6 py-2.5 text-sm font-medium"
          >
            {t.showMore(filtered.length - visible)}
          </button>
        </div>
      )}
    </div>
  );
}
