'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { SkillCard, type SkillCardData } from './SkillCard';

export interface CategoryTab {
  id: string;
  label: string;
  /** Category page with the full list; omitted for the "Popular" tab. */
  href?: string;
  skills: SkillCardData[];
}

/**
 * Category tabs under the homepage H1. Every panel is rendered into the static HTML
 * (inactive ones are `hidden`), so crawlers see all skill links, not just the first tab.
 */
export function CategoryTabs({ tabs, locale = DEFAULT_LOCALE }: { tabs: CategoryTab[]; locale?: Locale }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const t = getMessages(locale).home;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const current = tabs.findIndex((tab) => tab.id === active);
    const next = (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    buttons.current[next]?.focus();
    event.preventDefault();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={t.tablistLabel}
        onKeyDown={onKeyDown}
        className="-mx-4 px-4 flex gap-2 overflow-x-auto pb-2 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={`shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                selected ? 'bg-white text-black' : 'bg-[#27272a] text-white hover:bg-[#3f3f46]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={tab.id !== active}
          className="mt-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
            {tab.skills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} locale={locale} />
            ))}
          </div>
          {tab.href && (
            <div className="mt-8 text-center">
              <Link
                href={tab.href}
                className="inline-flex items-center gap-2 text-base text-[#a1a1aa] hover:text-white transition-colors"
              >
                {t.browseAll(tab.label)}
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
