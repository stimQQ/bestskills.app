import Link from 'next/link';
import { type Locale, localePath } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildGettingStartedJsonLd, jsonLdScript } from '@/lib/seo';

function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="mt-2 p-3 rounded-lg bg-[#0a0a0a] border border-[#27272a]">
      {label && <p className="text-xs text-[#71717a] mb-1">{label}</p>}
      <pre className="text-sm text-[#e4e4e7] font-mono whitespace-pre-wrap break-all">{code}</pre>
    </div>
  );
}

export function GettingStartedView({ locale }: { locale: Locale }) {
  const g = getMessages(locale).gettingStarted;
  const jsonLd = buildGettingStartedJsonLd(locale);

  return (
    <div className="min-h-screen tech-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{g.h1}</h1>
          <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto leading-relaxed">{g.subtitle}</p>
        </div>
      </section>

      {/* What are Skills */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-white mb-6">{g.whatAreTitle}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {g.features.map((f) => (
              <div key={f.title} className="p-6 rounded-xl bg-[#18181b] border border-[#27272a]">
                <div className="text-3xl mb-3" aria-hidden="true">{f.icon}</div>
                <h3 className="text-base font-medium text-white mb-2">{f.title}</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Agents */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-white mb-6">{g.platformsTitle}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {g.platforms.map((p) => (
              <div key={p.name} className="p-6 rounded-xl bg-[#18181b] border border-[#27272a] flex flex-col">
                <h3 className="text-lg font-medium text-white mb-2">{p.name}</h3>
                <p className="text-sm text-[#a1a1aa] mb-4 leading-relaxed">{p.description}</p>
                <ul className="space-y-2 mb-4">
                  {p.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-[#71717a]">
                      <svg className="w-4 h-4 text-green-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto text-sm text-blue-400 hover:underline"
                >
                  {p.learnMore}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Guides */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#27272a]">
        <div className="mx-auto max-w-4xl space-y-10">
          <h2 className="text-2xl font-semibold text-white">{g.guidesTitle}</h2>

          {/* Method 1: CLI */}
          <div>
            <h3 className="text-xl font-medium text-white mb-4">{g.cliGuideTitle}</h3>
            <div className="rounded-xl bg-[#18181b] border border-[#27272a] p-6 space-y-5">
              {g.cliSteps.map((step, i) => (
                <div key={step.title} className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
                    <span className="text-xs font-medium text-white">{i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-white">{step.title}</h4>
                    <p className="mt-1 text-sm text-[#a1a1aa] leading-relaxed">{step.body}</p>
                    {step.code && <CodeBlock code={step.code} label={step.label} />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Method 2: Plugin */}
          <div>
            <h3 className="text-xl font-medium text-white mb-4">{g.pluginGuideTitle}</h3>
            <div className="rounded-xl bg-[#18181b] border border-[#27272a] p-6 space-y-5">
              {g.pluginSteps.map((step, i) => (
                <div key={step.title} className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
                    <span className="text-xs font-medium text-white">{i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-white">{step.title}</h4>
                    <p className="mt-1 text-sm text-[#a1a1aa] leading-relaxed">{step.body}</p>
                    {step.code && <CodeBlock code={step.code} label="Claude Code" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Method 3: Manual */}
          <div>
            <h3 className="text-xl font-medium text-white mb-4">{g.manualGuideTitle}</h3>
            <div className="rounded-xl bg-[#18181b] border border-[#27272a] p-6 space-y-5">
              {g.manualSteps.map((step, i) => (
                <div key={step.title} className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#27272a] border border-[#3f3f46] flex items-center justify-center">
                    <span className="text-xs font-medium text-white">{i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-white">{step.title}</h4>
                    <p className="mt-1 text-sm text-[#a1a1aa] leading-relaxed">{step.body}</p>
                    {step.code && <CodeBlock code={step.code} label={step.label} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">{g.ctaTitle}</h2>
          <p className="text-[#a1a1aa] mb-8">{g.ctaSubtitle}</p>
          <Link
            href={localePath(locale, '/')}
            className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-black bg-white hover:bg-gray-100 rounded-lg transition-colors"
          >
            {g.ctaButton}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
