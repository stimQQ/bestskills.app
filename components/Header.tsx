'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { DEFAULT_LOCALE, type Locale, localePath } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { GITHUB_REPO_URL } from '@/lib/seo';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getMessages(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-[#27272a] bg-[#0a0a0a]/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-14 items-center justify-between gap-4">
          <Link href={localePath(locale, '/')} className="flex items-center gap-2 shrink-0">
            <Image src="/logo.png" alt="BestSkills" width={28} height={28} className="invert" />
            <span className="text-base font-semibold text-white">BestSkills</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href={localePath(locale, '/#categories')}
              className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
            >
              {t.nav.categories}
            </Link>
            <Link
              href={localePath(locale, '/#skills')}
              className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
            >
              {t.nav.skills}
            </Link>
            <Link
              href={localePath(locale, '/getting-started')}
              className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
            >
              {t.nav.gettingStarted}
            </Link>
            <a
              href="https://docs.anthropic.com/en/agents-and-tools/agent-skills/overview"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
            >
              {t.nav.docs}
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#a1a1aa] hover:text-white transition-colors flex items-center gap-1.5"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              {t.nav.github}
            </a>
            <LanguageSwitcher locale={locale} label={t.nav.languageLabel} />
          </nav>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <LanguageSwitcher locale={locale} label={t.nav.languageLabel} />
            <button
              type="button"
              aria-label={t.nav.menuLabel}
              className="p-2 text-[#a1a1aa] hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#27272a]">
            <nav className="flex flex-col gap-3">
              <Link
                href={localePath(locale, '/#categories')}
                className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.categories}
              </Link>
              <Link
                href={localePath(locale, '/#skills')}
                className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.skills}
              </Link>
              <Link
                href={localePath(locale, '/getting-started')}
                className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.gettingStarted}
              </Link>
              <a
                href="https://docs.anthropic.com/en/agents-and-tools/agent-skills/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
              >
                {t.nav.docs}
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a1a1aa] hover:text-white transition-colors"
              >
                {t.nav.github}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
