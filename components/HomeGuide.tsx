import { DEFAULT_LOCALE, formatLocaleDate, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';

/**
 * Long-form homepage copy below the category tabs: what BestSkills is, the problems with
 * finding skills on GitHub, how the list is picked, who it is not for, and an FAQ.
 *
 * Numbers here must stay verifiable:
 * - 7 million: GitHub code search total_count for `filename:SKILL.md` (checked 2026-11-06: 7,045,120).
 * - 3,937 / 42,660: repos and distinct skills in .cache/skills-pipeline/pool.json (pnpm fetch-skills pool --repos=4500, 2026-12-05).
 */

function GuideCard({
  id,
  title,
  lead,
  children,
  narrow,
}: {
  id: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <section id={id} className="px-4 sm:px-6 lg:px-8 py-6">
      <div className="mx-auto max-w-6xl rounded-2xl bg-[#18181b] px-6 py-10 sm:px-12 sm:py-12">
        <h2 className="text-center text-2xl sm:text-3xl font-semibold text-white text-balance">{title}</h2>
        {lead && <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-[#a1a1aa] text-balance">{lead}</p>}
        <div className={`mt-10 ${narrow ? 'mx-auto max-w-3xl' : ''}`}>{children}</div>
      </div>
    </section>
  );
}

function Item({ title, body, number }: { title: string; body: string; number?: number }) {
  return (
    <div>
      {number !== undefined && (
        <span className="mb-4 inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#27272a] text-sm font-medium text-white">
          {number}
        </span>
      )}
      <h3 className="text-lg font-medium text-white">{title}</h3>
      <p className="mt-2 text-[#a1a1aa] leading-relaxed">{body}</p>
    </div>
  );
}

export function HomeGuide({ updatedAt, locale = DEFAULT_LOCALE }: { updatedAt: string; locale?: Locale }) {
  const g = getMessages(locale).guide;
  const updated = formatLocaleDate(updatedAt, locale);

  return (
    <div className="py-10">
      <section id="what-is" className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#18181b] px-6 py-10 sm:px-12 sm:py-12">
          <h2 className="text-center text-2xl sm:text-3xl font-semibold text-white">{g.whatIsTitle}</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-[#a1a1aa] leading-relaxed">{g.whatIsBody}</p>
        </div>
      </section>

      <GuideCard id="why" title={g.whyTitle} lead={g.whyLead}>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {g.painPoints.map((item) => (
            <Item key={item.title} title={item.title} body={item.body} />
          ))}
        </div>
      </GuideCard>

      <GuideCard id="how-we-pick" title={g.howWePickTitle} lead={g.howWePickLead}>
        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {g.pickingSteps.map((step, i) => (
            <li key={step.title}>
              <Item number={i + 1} title={step.title} body={step.body} />
            </li>
          ))}
        </ol>
        {updated && <p className="mt-10 text-center text-sm text-[#71717a]">{g.lastUpdated(updated)}</p>}
      </GuideCard>

      <GuideCard id="not-for" title={g.notForTitle}>
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {g.notFor.map((item) => (
            <li key={item.title}>
              <Item title={item.title} body={item.body} />
            </li>
          ))}
        </ul>
      </GuideCard>

      <GuideCard id="faq" title={g.faqTitle} narrow>
        <div className="divide-y divide-[#27272a]">
          {g.faq.map((item) => (
            <div key={item.question} className="py-6 first:pt-0 last:pb-0">
              <h3 className="text-lg font-medium text-white">{item.question}</h3>
              <p className="mt-2 text-[#a1a1aa] leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </GuideCard>
    </div>
  );
}
