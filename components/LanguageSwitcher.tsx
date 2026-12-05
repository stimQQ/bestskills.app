'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { LOCALES, LOCALE_LABELS, type Locale, localePath, stripLocalePrefix } from '@/lib/i18n';

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { path } = stripLocalePrefix(pathname);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={label}
        className="inline-flex items-center gap-1.5 rounded-md border border-[#27272a] bg-[#18181b] px-2.5 py-1 text-xs font-medium text-[#d4d4d8] hover:border-[#3f3f46] hover:text-white transition-colors"
      >
        <svg className="w-3.5 h-3.5 text-[#a1a1aa]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.5-2.6 3.75-5.6 3.75-9S14.5 5.6 12 3m0 18c-2.5-2.6-3.75-5.6-3.75-9S9.5 5.6 12 3M3.6 9h16.8M3.6 15h16.8"
          />
        </svg>
        <span>{LOCALE_LABELS[locale]}</span>
        <svg className="w-3 h-3 text-[#71717a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-32 rounded-lg border border-[#27272a] bg-[#18181b] py-1 shadow-xl z-50"
        >
          {LOCALES.map((target) => {
            const active = target === locale;
            return (
              <Link
                key={target}
                href={localePath(target, path)}
                hrefLang={target === 'zh' ? 'zh-Hans' : target}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-3 py-1.5 text-xs transition-colors ${
                  active ? 'bg-[#27272a] text-white font-medium' : 'text-[#a1a1aa] hover:bg-[#27272a]/60 hover:text-white'
                }`}
              >
                <span>{LOCALE_LABELS[target]}</span>
                {active && <span className="text-blue-400">✓</span>}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
