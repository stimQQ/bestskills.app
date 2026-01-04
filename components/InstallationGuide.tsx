'use client';

import { ZipDownloadButton } from './ZipDownloadButton';
import { DownloadButton } from './DownloadButton';

interface SkillFile {
  name: string;
  content: string;
}

interface InstallationGuideProps {
  skillId: string;
  files: SkillFile[];
  singleFile?: boolean;
  singleFileContent?: string;
}

export function InstallationGuide({ skillId, files, singleFile, singleFileContent }: InstallationGuideProps) {
  return (
    <div className="rounded-xl bg-[#18181b] border border-[#27272a] overflow-hidden">
      <div className="p-6">
        <h2 className="text-lg font-medium text-white mb-6">Installation</h2>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
              <span className="text-sm font-medium text-white">1</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-white mb-2">Download the skill files</h3>
              <p className="text-sm text-[#a1a1aa] mb-3">
                Download all skill files to use with Claude Code.
              </p>
              {singleFile && singleFileContent ? (
                <DownloadButton content={singleFileContent} filename={`${skillId}-SKILL.md`} />
              ) : (
                <ZipDownloadButton files={files} skillId={skillId} />
              )}
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
              <span className="text-sm font-medium text-white">2</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-white mb-2">Extract to your skills folder</h3>
              <p className="text-sm text-[#a1a1aa] mb-3">
                Extract the files to one of these locations:
              </p>
              <div className="space-y-2">
                <div className="p-3 rounded-lg bg-[#0a0a0a] border border-[#27272a]">
                  <p className="text-xs text-[#71717a] mb-1">Global (all projects)</p>
                  <code className="text-sm text-[#e4e4e7] font-mono">~/.claude/skills/{skillId}/</code>
                </div>
                <div className="p-3 rounded-lg bg-[#0a0a0a] border border-[#27272a]">
                  <p className="text-xs text-[#71717a] mb-1">Project-specific</p>
                  <code className="text-sm text-[#e4e4e7] font-mono">.claude/skills/{skillId}/</code>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
              <span className="text-sm font-medium text-white">3</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-white mb-2">Use the skill</h3>
              <p className="text-sm text-[#a1a1aa] mb-3">
                Invoke the skill in Claude Code:
              </p>
              <div className="p-3 rounded-lg bg-[#0a0a0a] border border-[#27272a]">
                <code className="text-sm text-[#e4e4e7] font-mono">/{skillId}</code>
              </div>
              <p className="text-sm text-[#71717a] mt-2">
                Or simply mention it in your prompt and Claude will use the skill automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
