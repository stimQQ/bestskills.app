import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Getting Started - BestSkills',
  description: 'Learn how to install and use Agent Skills with Claude Code, claude.ai, and the API.',
};

export default function GettingStartedPage() {
  return (
    <div className="min-h-screen tech-bg">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Getting Started with Skills
          </h1>
          <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">
            Agent Skills are modular capabilities that extend Claude&apos;s functionality.
            Learn how to install and use them across different platforms.
          </p>
        </div>
      </section>

      {/* What are Skills */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-white mb-6">What are Skills?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              icon="📦"
              title="Modular Capabilities"
              description="Skills package instructions, metadata, and resources that Claude uses automatically when relevant."
            />
            <FeatureCard
              icon="🔄"
              title="Reusable"
              description="Create once, use automatically. Skills eliminate the need to repeatedly provide the same guidance."
            />
            <FeatureCard
              icon="🧩"
              title="Composable"
              description="Combine multiple Skills to build complex workflows and specialized capabilities."
            />
          </div>
        </div>
      </section>

      {/* Supported Platforms */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-white mb-6">Supported Platforms</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <PlatformCard
              name="Claude Code"
              description="CLI tool for coding assistance. Install Skills locally in your filesystem."
              features={['Local filesystem installation', 'Project-specific skills', 'Auto-discovery']}
              link="https://claude.ai/code"
            />
            <PlatformCard
              name="claude.ai"
              description="Web-based Claude interface. Upload Skills as ZIP files in Settings."
              features={['ZIP file upload', 'Pro/Max/Team/Enterprise', 'Personal skill library']}
              link="https://claude.ai"
            />
            <PlatformCard
              name="API"
              description="Integrate Skills programmatically via the Anthropic API."
              features={['Skills API', 'Container parameter', 'Custom + pre-built']}
              link="https://docs.anthropic.com"
            />
          </div>
        </div>
      </section>

      {/* Installation Guides */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-white mb-8">Installation Guides</h2>

          {/* Claude Code */}
          <div className="mb-10">
            <h3 className="text-xl font-medium text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-green-500/10 text-green-400 flex items-center justify-center text-sm">1</span>
              Claude Code
            </h3>
            <div className="rounded-xl bg-[#18181b] border border-[#27272a] p-6">
              <div className="space-y-4">
                <Step number="1" title="Download the skill">
                  Download the ZIP file from the skill page.
                </Step>
                <Step number="2" title="Extract to skills folder">
                  <div className="mt-2 space-y-2">
                    <CodeBlock label="Global (all projects)" code="~/.claude/skills/{skill-name}/" />
                    <CodeBlock label="Project-specific" code=".claude/skills/{skill-name}/" />
                  </div>
                </Step>
                <Step number="3" title="Use the skill">
                  <div className="mt-2">
                    <CodeBlock code="/{skill-name}" />
                    <p className="text-sm text-[#71717a] mt-2">
                      Or mention it in your prompt and Claude will use it automatically.
                    </p>
                  </div>
                </Step>
              </div>
            </div>
          </div>

          {/* claude.ai */}
          <div className="mb-10">
            <h3 className="text-xl font-medium text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center text-sm">2</span>
              claude.ai
            </h3>
            <div className="rounded-xl bg-[#18181b] border border-[#27272a] p-6">
              <div className="space-y-4">
                <Step number="1" title="Download the skill ZIP">
                  Download the ZIP file (do not extract).
                </Step>
                <Step number="2" title="Open Settings">
                  <div className="mt-2">
                    <CodeBlock code="Settings → Features → Skills" />
                    <p className="text-sm text-[#71717a] mt-2">
                      Requires Pro, Max, Team, or Enterprise plan.
                    </p>
                  </div>
                </Step>
                <Step number="3" title="Upload the ZIP file">
                  Click upload and select the downloaded ZIP file.
                </Step>
                <Step number="4" title="Use in conversations">
                  Mention the skill in your prompt and Claude will apply it.
                </Step>
              </div>
            </div>
          </div>

          {/* API */}
          <div>
            <h3 className="text-xl font-medium text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center text-sm">3</span>
              API
            </h3>
            <div className="rounded-xl bg-[#18181b] border border-[#27272a] p-6">
              <div className="space-y-4">
                <Step number="1" title="Enable beta features">
                  <div className="mt-2 space-y-2">
                    <CodeBlock label="Code Execution" code="code-execution-2025-08-25" />
                    <CodeBlock label="Skills API" code="skills-2025-10-02" />
                  </div>
                </Step>
                <Step number="2" title="Add skill to container">
                  <pre className="mt-2 p-4 rounded-lg bg-[#0a0a0a] border border-[#27272a] text-sm text-[#e4e4e7] font-mono overflow-x-auto">
{`container={
    "skills": [{
        "type": "anthropic",
        "skill_id": "pdf",
        "version": "latest"
    }]
}`}
                  </pre>
                </Step>
                <Step number="3" title="Handle the response">
                  <p className="text-sm text-[#a1a1aa]">
                    See the{' '}
                    <a
                      href="https://docs.anthropic.com/en/build-with-claude/skills-guide"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      Skills API documentation
                    </a>{' '}
                    for complete details.
                  </p>
                </Step>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-built Skills */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-white mb-6">Pre-built Skills</h2>
          <p className="text-[#a1a1aa] mb-6">
            Anthropic provides these pre-built skills for common document tasks:
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <PrebuiltSkillCard name="PDF" id="pdf" description="Generate PDF documents and reports" />
            <PrebuiltSkillCard name="PowerPoint" id="pptx" description="Create and edit presentations" />
            <PrebuiltSkillCard name="Excel" id="xlsx" description="Create spreadsheets and analyze data" />
            <PrebuiltSkillCard name="Word" id="docx" description="Create and edit documents" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">Ready to get started?</h2>
          <p className="text-[#a1a1aa] mb-8">
            Browse our collection of curated Skills and find the perfect ones for your workflow.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-black bg-white hover:bg-gray-100 rounded-lg transition-colors"
          >
            Browse Skills
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="p-6 rounded-xl bg-[#18181b] border border-[#27272a]">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-base font-medium text-white mb-2">{title}</h3>
      <p className="text-sm text-[#a1a1aa]">{description}</p>
    </div>
  );
}

function PlatformCard({
  name,
  description,
  features,
  link,
}: {
  name: string;
  description: string;
  features: string[];
  link: string;
}) {
  return (
    <div className="p-6 rounded-xl bg-[#18181b] border border-[#27272a]">
      <h3 className="text-lg font-medium text-white mb-2">{name}</h3>
      <p className="text-sm text-[#a1a1aa] mb-4">{description}</p>
      <ul className="space-y-2 mb-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-[#71717a]">
            <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-blue-400 hover:underline"
      >
        Learn more →
      </a>
    </div>
  );
}

function Step({ number, title, children }: { number: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
        <span className="text-xs font-medium text-white">{number}</span>
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-medium text-white">{title}</h4>
        {children && <div className="text-sm text-[#a1a1aa]">{children}</div>}
      </div>
    </div>
  );
}

function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="p-3 rounded-lg bg-[#0a0a0a] border border-[#27272a]">
      {label && <p className="text-xs text-[#71717a] mb-1">{label}</p>}
      <code className="text-sm text-[#e4e4e7] font-mono">{code}</code>
    </div>
  );
}

// Anthropic's own document skills (built into claude.ai) live in the anthropics/skills repo.
function PrebuiltSkillCard({ name, id, description }: { name: string; id: string; description: string }) {
  return (
    <a
      href={`https://github.com/anthropics/skills/tree/main/skills/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-xl bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] transition-colors"
    >
      <h4 className="text-base font-medium text-white mb-1">{name}</h4>
      <p className="text-sm text-[#71717a]">{description}</p>
    </a>
  );
}
