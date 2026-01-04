import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[#27272a]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-white">
              BestSkills
            </Link>
            <a
              href="https://github.com/anthropics/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#71717a] hover:text-white transition-colors"
            >
              Official Skills Repo
            </a>
            <a
              href="https://docs.anthropic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#71717a] hover:text-white transition-colors"
            >
              Claude Docs
            </a>
          </div>
          <p className="text-sm text-[#71717a]">
            Not affiliated with Anthropic
          </p>
        </div>
      </div>
    </footer>
  );
}
