import { CopyButton } from './CopyButton';
import { SkillInstall } from '@/lib/types';

function shellQuote(value: string): string {
  return /^[\w@%+=:,./~-]+$/.test(value) ? value : `'${value.replace(/'/g, `'\\''`)}'`;
}

function CommandBlock({ label, command }: { label?: string; command: string }) {
  return (
    <div className="rounded-lg bg-[#0a0a0a] border border-[#27272a] overflow-hidden">
      <div className="flex items-center justify-between gap-3 bg-[#18181b] border-b border-[#27272a] px-4 py-2">
        <span className="text-xs text-[#71717a]">{label ?? 'Terminal'}</span>
        <CopyButton text={command} />
      </div>
      <pre className="p-4 text-sm text-[#e4e4e7] font-mono whitespace-pre-wrap break-all leading-relaxed">{command}</pre>
    </div>
  );
}

function Method({ title, note, children }: { title: string; note: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-[#111113] border border-[#27272a] p-5">
      <h3 className="text-base font-medium text-white">{title}</h3>
      <p className="mt-1 mb-4 text-sm text-[#a1a1aa]">{note}</p>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function InstallCommands({ install, firstPrompt }: { install: SkillInstall; firstPrompt?: string }) {
  const { source, branch, path, dirName, plugin } = install;
  const repoName = source.split('/')[1];
  const skillsSource = path ? shellQuote(`https://github.com/${source}/tree/${branch}/${path}`) : source;

  const manual = path
    ? [
        `git clone --depth 1 https://github.com/${source}.git`,
        'mkdir -p ~/.claude/skills',
        `cp -r ${shellQuote(`${repoName}/${path}`)} ~/.claude/skills/${shellQuote(dirName)}`,
      ].join('\n')
    : `git clone --depth 1 https://github.com/${source}.git ~/.claude/skills/${shellQuote(dirName)}`;

  return (
    <div className="space-y-4">
      <Method
        title="Install with the skills CLI (recommended)"
        note={
          <>
            Works with Claude Code, Codex, Cursor, OpenCode and other agents, and asks which ones to install to.
            Needs Node.js 22.20+. Add <code className="text-[#e4e4e7]">-g</code> to make it available in every project.
          </>
        }
      >
        <CommandBlock label="npm" command={`npx skills add ${skillsSource}`} />
        <CommandBlock label="pnpm" command={`pnpm dlx skills add ${skillsSource}`} />
      </Method>

      {plugin && (
        <Method
          title="Install as a Claude Code plugin"
          note="Run these inside Claude Code. The plugin may bundle related skills from the same author."
        >
          <CommandBlock
            label="Claude Code"
            command={`/plugin marketplace add ${source}\n/plugin install ${plugin.plugin}@${plugin.marketplace}`}
          />
        </Method>
      )}

      <Method
        title="Install manually"
        note={
          <>
            Copies the skill folder into Claude Code&apos;s personal skills directory. For claude.ai, zip the{' '}
            <code className="text-[#e4e4e7]">{dirName}</code> folder and upload it in the Skills section of
            Settings.
          </>
        }
      >
        <CommandBlock command={manual} />
      </Method>

      {firstPrompt && (
        <p className="text-sm text-[#a1a1aa]">
          Then just ask in plain language, for example:{' '}
          <span className="text-[#e4e4e7]">&ldquo;{firstPrompt}&rdquo;</span>
        </p>
      )}
    </div>
  );
}
