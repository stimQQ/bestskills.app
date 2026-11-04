'use client';

import { useMemo, useState } from 'react';
import { SkillCard, SkillCardData } from './SkillCard';

const PAGE_SIZE = 48;

type SortKey = 'stars' | 'name';

export function SkillList({ skills }: { skills: SkillCardData[] }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('stars');
  const [visible, setVisible] = useState(PAGE_SIZE);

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

  const shown = filtered.slice(0, visible);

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
          placeholder={`Search ${skills.length} skills...`}
          className="w-full sm:max-w-sm rounded-lg bg-[#18181b] border border-[#27272a] px-4 py-2 text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-[#52525b]"
        />
        <div className="flex items-center gap-3 text-sm text-[#71717a]">
          <span>
            {filtered.length} skill{filtered.length !== 1 ? 's' : ''}
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg bg-[#18181b] border border-[#27272a] px-3 py-2 text-sm text-[#a1a1aa] focus:outline-none"
            aria-label="Sort skills"
          >
            <option value="stars">Most stars</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-[#71717a]">No skills match &ldquo;{query}&rdquo;.</p>
      )}

      {visible < filtered.length && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="btn-secondary inline-flex items-center px-6 py-2.5 text-sm font-medium"
          >
            Show more ({filtered.length - visible} left)
          </button>
        </div>
      )}
    </div>
  );
}
