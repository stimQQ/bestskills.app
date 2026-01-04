'use client';

import { useState } from 'react';
import { ZipDownloadButton } from './ZipDownloadButton';
import { DownloadButton } from './DownloadButton';
import { CopyButton } from './CopyButton';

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

type PlatformTab = 'claude-code' | 'claude-ai' | 'api';

export function InstallationGuide({ skillId, files, singleFile, singleFileContent }: InstallationGuideProps) {
  const [activeTab, setActiveTab] = useState<PlatformTab>('claude-code');

  const tabs: { id: PlatformTab; name: string }[] = [
    { id: 'claude-code', name: 'Claude Code' },
    { id: 'claude-ai', name: 'claude.ai' },
    { id: 'api', name: 'API' },
  ];

  return (
    <div className="rounded-xl bg-[#18181b] border border-[#27272a] overflow-hidden">
      {/* Header with Tabs */}
      <div className="border-b border-[#27272a]">
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-lg font-medium text-white">Installation</h2>
        </div>
        <div className="flex px-6 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#0a0a0a] text-white border-t border-x border-[#27272a]'
                  : 'text-[#71717a] hover:text-[#a1a1aa]'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 bg-[#0a0a0a]/50">
        {activeTab === 'claude-code' && (
          <ClaudeCodeInstructions
            skillId={skillId}
            files={files}
            singleFile={singleFile}
            singleFileContent={singleFileContent}
          />
        )}
        {activeTab === 'claude-ai' && (
          <ClaudeAIInstructions
            skillId={skillId}
            files={files}
            singleFile={singleFile}
            singleFileContent={singleFileContent}
          />
        )}
        {activeTab === 'api' && (
          <APIInstructions skillId={skillId} />
        )}
      </div>
    </div>
  );
}

function ClaudeCodeInstructions({
  skillId,
  files,
  singleFile,
  singleFileContent,
}: {
  skillId: string;
  files: { name: string; content: string }[];
  singleFile?: boolean;
  singleFileContent?: string;
}) {
  const globalPath = `~/.claude/skills/${skillId}/`;
  const projectPath = `.claude/skills/${skillId}/`;

  return (
    <div className="space-y-6">
      {/* Step 1 */}
      <div className="flex gap-4">
        <StepNumber number={1} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Download the skill files</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Download the ZIP file containing all skill files.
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
        <StepNumber number={2} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Extract to your skills folder</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Unzip and move the files to one of these locations:
          </p>
          <div className="space-y-2">
            <PathBlock label="Global (all projects)" path={globalPath} />
            <PathBlock label="Project-specific" path={projectPath} />
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="flex gap-4">
        <StepNumber number={3} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Use the skill</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Invoke the skill in Claude Code:
          </p>
          <PathBlock path={`/${skillId}`} />
          <p className="text-sm text-[#71717a] mt-2">
            Or mention the skill in your prompt and Claude will use it automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

function ClaudeAIInstructions({
  skillId,
  files,
  singleFile,
  singleFileContent,
}: {
  skillId: string;
  files: { name: string; content: string }[];
  singleFile?: boolean;
  singleFileContent?: string;
}) {
  return (
    <div className="space-y-6">
      {/* Step 1 */}
      <div className="flex gap-4">
        <StepNumber number={1} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Download the skill ZIP</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Download the ZIP file (do not extract it).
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
        <StepNumber number={2} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Open claude.ai Settings</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Go to <a href="https://claude.ai" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">claude.ai</a> and navigate to:
          </p>
          <PathBlock path="Settings → Features → Skills" />
          <p className="text-sm text-[#71717a] mt-2">
            Requires Pro, Max, Team, or Enterprise plan.
          </p>
        </div>
      </div>

      {/* Step 3 */}
      <div className="flex gap-4">
        <StepNumber number={3} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Upload the ZIP file</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Click the upload button and select the downloaded ZIP file. The skill will be available in your conversations.
          </p>
        </div>
      </div>

      {/* Step 4 */}
      <div className="flex gap-4">
        <StepNumber number={4} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Use the skill</h3>
          <p className="text-sm text-[#a1a1aa]">
            Mention the skill in your prompt (e.g., "use the {skillId} skill to...") and Claude will automatically apply it.
          </p>
        </div>
      </div>
    </div>
  );
}

function APIInstructions({ skillId }: { skillId: string }) {
  const codeExample = `import anthropic

client = anthropic.Anthropic()

response = client.beta.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=4096,
    betas=["code-execution-2025-08-25", "skills-2025-10-02"],
    container={
        "skills": [{
            "type": "anthropic",
            "skill_id": "${skillId}",
            "version": "latest"
        }]
    },
    messages=[{"role": "user", "content": "Your prompt here"}],
    tools=[{"type": "code_execution_20250825", "name": "code_execution"}]
)`;

  return (
    <div className="space-y-6">
      {/* Step 1 */}
      <div className="flex gap-4">
        <StepNumber number={1} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Enable required beta features</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Add the following beta headers to your API requests:
          </p>
          <div className="space-y-2">
            <PathBlock path="code-execution-2025-08-25" label="Code Execution" />
            <PathBlock path="skills-2025-10-02" label="Skills API" />
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="flex gap-4">
        <StepNumber number={2} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Add skill to container</h3>
          <p className="text-sm text-[#a1a1aa] mb-3">
            Specify the skill in the container parameter:
          </p>
          <div className="relative">
            <pre className="p-4 rounded-lg bg-[#0a0a0a] border border-[#27272a] text-sm text-[#e4e4e7] font-mono overflow-x-auto">
              {codeExample}
            </pre>
            <div className="absolute top-2 right-2">
              <CopyButton text={codeExample} />
            </div>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="flex gap-4">
        <StepNumber number={3} />
        <div className="flex-1">
          <h3 className="text-base font-medium text-white mb-2">Handle the response</h3>
          <p className="text-sm text-[#a1a1aa]">
            Process the response and download any generated files using the Files API.
            See the <a href="https://docs.anthropic.com/en/build-with-claude/skills-guide" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Skills API documentation</a> for complete details.
          </p>
        </div>
      </div>
    </div>
  );
}

function StepNumber({ number }: { number: number }) {
  return (
    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
      <span className="text-sm font-medium text-white">{number}</span>
    </div>
  );
}

function PathBlock({ path, label }: { path: string; label?: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-[#0a0a0a] border border-[#27272a]">
      <div>
        {label && <p className="text-xs text-[#71717a] mb-1">{label}</p>}
        <code className="text-sm text-[#e4e4e7] font-mono">{path}</code>
      </div>
      <CopyButton text={path} />
    </div>
  );
}
