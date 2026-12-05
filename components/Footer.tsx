import Link from 'next/link';
import { DEFAULT_LOCALE, LOCALES, LOCALE_LABELS, type Locale, localePath } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { GITHUB_REPO_URL } from '@/lib/seo';

export function Footer({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const t = getMessages(locale);

  return (
    <footer className="border-t border-[#27272a]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={localePath(locale, '/')} className="text-sm font-medium text-white">
              BestSkills
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#71717a] hover:text-white transition-colors"
            >
              {t.footer.githubRepo}
            </a>
            <a
              href="https://github.com/anthropics/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#71717a] hover:text-white transition-colors"
            >
              {t.footer.officialSkillsRepo}
            </a>
            <a
              href="https://docs.anthropic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#71717a] hover:text-white transition-colors"
            >
              {t.footer.claudeDocs}
            </a>
            <a
              href="/llms.txt"
              className="text-sm text-[#71717a] hover:text-white transition-colors"
            >
              {t.footer.llmsIndex}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#71717a]">
            <div className="flex items-center gap-3">
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc, '/')}
                  hrefLang={loc === 'zh' ? 'zh-Hans' : loc}
                  className={loc === locale ? 'text-white font-medium' : 'hover:text-white transition-colors'}
                >
                  {LOCALE_LABELS[loc]}
                </Link>
              ))}
            </div>
            <span className="hidden sm:inline text-[#3f3f46]">·</span>
            <p>{t.footer.notAffiliated}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
