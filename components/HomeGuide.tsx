/**
 * Long-form homepage copy below the category tabs: what BestSkills is, the problems with
 * finding skills on GitHub, how the list is picked, who it is not for, and an FAQ.
 *
 * Numbers here must stay verifiable:
 * - 7 million: GitHub code search total_count for `filename:SKILL.md` (checked 2026-11-06: 7,045,120).
 * - 3,937 / 42,660: repos and distinct skills in .cache/skills-pipeline/pool.json (pnpm fetch-skills pool --repos=4500, 2026-12-05).
 */

export const HOME_FAQ: Array<{ question: string; answer: string }> = [
  {
    question: 'What is an AI agent skill?',
    answer:
      'An AI agent skill is a folder of instructions, sometimes with scripts and templates, that teaches an agent how to do one specific task. The agent loads it on its own when your request matches, so you ask in plain language instead of pasting a long prompt every time.',
  },
  {
    question: 'How do I install a skill from BestSkills?',
    answer:
      "Copy the command on the skill's page and run it in a terminal. It uses the open-source skills CLI, which needs Node.js, and copies the skill into the folder your AI agent reads from. When the author offers a Claude Code plugin, the page shows that command too, along with manual steps.",
  },
  {
    question: 'Do I need to know how to code to use these skills?',
    answer:
      "No. After the one-time install you talk to your agent normally, for example \"make a cover for this article\". Some skills run scripts in the background and need programs such as Python or ffmpeg; each skill's page lists them under What you need.",
  },
  {
    question: 'Are the skills free?',
    answer:
      "Every skill listed here is published on GitHub and free to download. Some call paid services, such as an image-generation or text-to-speech API, and you pay that provider directly. Each skill's page lists those requirements before you install.",
  },
  {
    question: 'Which AI tools can use these skills?',
    answer:
      'AI agents that support the skills format, including Claude Code, Codex and Cursor. A skill is not a standalone app: it adds know-how to an agent you already use.',
  },
  {
    question: 'How is BestSkills different from searching GitHub?',
    answer:
      'GitHub shows every upload; BestSkills shows a short list. We keep only skills from repositories with 100 or more stars, remove copies, leave out developer tools and explain each skill in plain English before you install it.',
  },
];

const PAIN_POINTS = [
  {
    title: 'Millions of uploads, no filter',
    body: 'GitHub code search returns more than 7 million files named SKILL.md, the file every skill is built around. Anyone can publish one, so the same popular skill shows up again and again next to tests, half-finished experiments and personal notes.',
  },
  {
    title: 'Hard to tell real from fake, good from bad',
    body: "Copies get re-uploaded under new names, repackaged for other tools or bundled by the hundred into mirror repositories. Descriptions are written as instructions for the AI, not for you, and a repository's star count says little about the one skill inside it you need.",
  },
  {
    title: 'Installing takes real effort',
    body: 'A skill usually sits several folders deep inside a bigger repository. You have to find the right folder, copy it to the place your AI tool reads from, and often only then learn that it needs Python, ffmpeg or an API key.',
  },
  {
    title: 'Trial and error eats your time',
    body: "Without a plain description, the only way to judge a skill is to install it, try it and start over when it doesn't fit. Every failed try is time taken from the work you wanted to do.",
  },
];

const PICKING_STEPS = [
  {
    title: 'Start where people vote with stars',
    body: 'We only look at skills in GitHub repositories with 100 or more stars. That still leaves tens of thousands: the 3,937 most-starred skill repositories alone hold 42,660 distinct skills.',
  },
  {
    title: 'Keep the original, drop the copies',
    body: 'When the same skill appears in several places, we keep the original and remove forks, ports for other tools and repackaged bundles.',
  },
  {
    title: 'Only skills for creators',
    body: "Coding, DevOps and company-internal skills are left out. What stays helps with writing, design, images, video, social media, office documents, learning and everyday life.",
  },
  {
    title: 'Read and explain every one',
    body: "Each skill gets a plain-English page: what it does, when to use it, what you need before installing and prompts to try, plus the install command.",
  },
];

const NOT_FOR = [
  {
    title: 'Developers looking for coding skills',
    body: 'Skills for writing, testing or deploying code are left out on purpose. GitHub search and developer-focused skill directories cover them better.',
  },
  {
    title: "People who don't use an AI agent",
    body: 'A skill runs inside an agent such as Claude Code, Codex or Cursor. Without one, there is nothing to install it into.',
  },
  {
    title: 'Anyone who needs official support',
    body: "Skills are written by independent authors. BestSkills explains them but doesn't maintain them, so questions and bug reports go to the author's GitHub page.",
  },
];

function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** One section of the guide: a single card with a centered title and optional lead. */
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

export function HomeGuide({ updatedAt }: { updatedAt: string }) {
  const updated = formatDate(updatedAt);

  return (
    <div className="py-10">
      <section id="what-is" className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#18181b] px-6 py-10 sm:px-12 sm:py-12">
          <h2 className="text-center text-2xl sm:text-3xl font-semibold text-white">What is BestSkills?</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-[#a1a1aa] leading-relaxed">
            BestSkills is a curated directory of 1,000 AI agent skills for writers, designers, video makers and other
            creators. A skill is a small package of instructions, and sometimes scripts, that teaches an AI agent such
            as Claude Code, Codex or Cursor to do one job well: design an article cover, strip AI-sounding phrases from
            a draft, add subtitles to a video or build a slide deck. Every skill here comes with a plain-English
            explanation and a one-line install command.
          </p>
        </div>
      </section>

      <GuideCard
        id="why"
        title="Why is it hard to find a good skill on GitHub?"
        lead="Skills are easy to publish and hard to judge, so the useful ones are buried under everything else."
      >
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {PAIN_POINTS.map((item) => (
            <Item key={item.title} title={item.title} body={item.body} />
          ))}
        </div>
      </GuideCard>

      <GuideCard
        id="how-we-pick"
        title="How we picked 1,000 skills from tens of thousands"
        lead="Stars, originality and audience narrow millions of uploads down to a list of proven skills worth installing."
      >
        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PICKING_STEPS.map((step, i) => (
            <li key={step.title}>
              <Item number={i + 1} title={step.title} body={step.body} />
            </li>
          ))}
        </ol>
        {updated && <p className="mt-10 text-center text-sm text-[#71717a]">List last updated {updated}.</p>}
      </GuideCard>

      <GuideCard id="not-for" title="Who BestSkills is not for">
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {NOT_FOR.map((item) => (
            <li key={item.title}>
              <Item title={item.title} body={item.body} />
            </li>
          ))}
        </ul>
      </GuideCard>

      <GuideCard id="faq" title="Frequently asked questions" narrow>
        <div className="divide-y divide-[#27272a]">
          {HOME_FAQ.map((item) => (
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
