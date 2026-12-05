import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { SkillInstall } from '@/lib/types';
import { CopyButton } from './CopyButton';

function shellQuote(value: string): string {
  return /^[\w@%+=:,./~-]+$/.test(value) ? value : `'${value.replace(/'/g, `'\\''`)}'`;
}

function CommandBlock({
  label,
  command,
  copyLabel,
  copiedLabel,
}: {
  label: string;
  command: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  return (
    <div className="rounded-lg bg-[#0a0a0a] border border-[#27272a] overflow-hidden">
      <div className="flex items-center justify-between gap-3 bg-[#18181b] border-b border-[#27272a] px-4 py-2">
        <span className="text-xs text-[#71717a]">{label}</span>
        <CopyButton text={command} label={copyLabel} copiedLabel={copiedLabel} />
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

export function InstallCommands({
  install,
  firstPrompt,
  locale = DEFAULT_LOCALE,
}: {
  install: SkillInstall;
  firstPrompt?: string;
  locale?: Locale;
}) {
  const t = getMessages(locale).install;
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
        title={t.cliTitle}
        note={
          <>
            {t.cliNoteBefore} <code className="text-[#e4e4e7]">-g</code> {t.cliNoteAfter}
          </>
        }
      >
        <CommandBlock label="npm" command={`npx skills add ${skillsSource}`} copyLabel={t.copy} copiedLabel={t.copied} />
        <CommandBlock
          label="pnpm"
          command={`pnpm dlx skills add ${skillsSource}`}
          copyLabel={t.copy}
          copiedLabel={t.copied}
        />
      </Method>

      {plugin && (
        <Method title={t.pluginTitle} note={t.pluginNote}>
          <CommandBlock
            label="Claude Code"
            command={`/plugin marketplace add ${source}\n/plugin install ${plugin.plugin}@${plugin.marketplace}`}
            copyLabel={t.copy}
            copiedLabel={t.copied}
          />
        </Method>
      )}

      <Method
        title={t.manualTitle}
        note={
          <>
            {t.manualNoteBefore} <code className="text-[#e4e4e7]">{dirName}</code> {t.manualNoteAfter}
          </>
        }
      >
        <CommandBlock label={t.terminal} command={manual} copyLabel={t.copy} copiedLabel={t.copied} />
      </Method>

      {firstPrompt && (
        <p className="text-sm text-[#a1a1aa]">
          {t.thenAsk}{' '}
          <span className="text-[#e4e4e7]">&ldquo;{firstPrompt}&rdquo;</span>
        </p>
      )}
    </div>
  );
}
