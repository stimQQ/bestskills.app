import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[#262626] bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-xl font-bold gradient-text">
              BestSkills
            </Link>
            <p className="mt-2 text-sm text-gray-400 max-w-md">
              Hand-picked collection of high-quality agent skills for AI coding assistants.
              Find the best SKILL.md files for Claude Code, Codex, and Cursor.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/anthropics/skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Official Skills Repo
                </a>
              </li>
              <li>
                <a
                  href="https://agentskills.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Agent Skills Spec
                </a>
              </li>
              <li>
                <a
                  href="https://docs.anthropic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Claude Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Supported Platforms */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Supported Platforms</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-400">Claude Code</li>
              <li className="text-sm text-gray-400">OpenAI Codex</li>
              <li className="text-sm text-gray-400">Cursor</li>
              <li className="text-sm text-gray-400">VS Code</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#262626]">
          <p className="text-sm text-gray-500 text-center">
            &copy; {new Date().getFullYear()} BestSkills. Not affiliated with Anthropic.
          </p>
        </div>
      </div>
    </footer>
  );
}
