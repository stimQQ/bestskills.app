# Audience review: which skills are for everyday users?

BestSkills lists agent skills for **ordinary people** — writers, designers, content creators,
students, office workers — not for software developers and not for companies' internal or
product-specific workflows. You decide, for each candidate skill, whether it belongs.

## Input

A TSV file with one candidate per line:
`key <TAB> name <TAB> stars <TAB> description <TAB> repo_description`

`key` is `owner/repo:path/to/skill-folder` and must be copied exactly. `description` is the
skill author's own one-line description (often written as instructions to an AI agent).
Descriptions may be in Chinese or other languages; judge them the same way.

## Output

Write a single JSON object to the output path you were given, with **every** key from the
input file:

```json
{
  "owner/repo:skills/foo": { "audience": "general", "category": "design" },
  "owner/repo:skills/bar": { "audience": "developer" },
  "owner/repo:skills/baz": { "audience": "skip", "note": "placeholder text" }
}
```

- `audience` is one of `general`, `developer`, `skip`.
- `category` is required for `general` and omitted otherwise.
- `note` is optional, a few words, only when the decision is not obvious.

## `general` — an everyday user would install this for their own work or life

The person using it does not need to write or read code, and the result is content or a
document they care about: an article, a cover, a short video, a slide deck, a study plan,
a resume. The skill may run scripts behind the scenes; that is fine as long as the user
just asks in plain language and gets a non-code result.

Examples: writing and editing articles, removing "AI-sounding" phrasing, translating,
designing covers / posters / thumbnails / infographics, generating images, writing short-video
scripts or editing videos, making podcasts, drafting social posts for X / LinkedIn /
Xiaohongshu / WeChat, marketing copy and SEO content for a blog, PowerPoint / Word / Excel /
PDF work, academic reading and paper writing, studying and note-taking, job search and
resumes, personal finance, travel planning, health habits.

## `developer` — for people who build software, or for a specific company's product

- Writing, reviewing, testing, debugging, refactoring or deploying code; web/app UI built as
  code (React, Tailwind, "frontend design"); APIs, SDKs, databases, DevOps, cloud, security,
  data engineering, ML engineering, scientific computing libraries.
- Running or tuning coding agents themselves: planning/TDD workflows, subagents, memory,
  hooks, Claude Code / Codex configuration, creating or managing skills, MCP servers.
- Skills whose main purpose is operating one company's developer product or API
  (e.g. "use the Firecrawl API", "Chrome DevTools debugging"), and skills for a company's
  internal process or an enterprise team's tooling (release checklists, internal reviews,
  translation files of an app, CRM admin).
- Trading bots, quantitative finance tooling, hardware/robotics.

## `skip`

Placeholders, tests, empty or broken descriptions, jokes, adult content, or anything meant to
deceive or harm (fake reviews, spam, academic cheating, evading platform rules).

## Categories for `general`

| id | use for |
| --- | --- |
| `writing` | articles, blogs, essays, fiction, copy editing, humanizing AI text, translation, headlines |
| `design` | covers, posters, thumbnails, banners, infographics, diagrams, slide visuals, logos, brand style |
| `image` | AI image generation and prompts, illustration, comics, photo editing, avatars |
| `video` | short videos, video scripts, editing, subtitles, voice-over, podcasts, music, audio |
| `social` | social media posts and threads, newsletters, marketing campaigns, SEO content, growth |
| `office` | PowerPoint, Word, Excel, PDF, reports, meeting notes, email drafting |
| `learning` | research, academic papers and citations, studying, tutoring, reading notes, summaries |
| `life` | job search, resumes, interviews, personal finance, travel, health, habits, personal planning |

Pick the category a user would browse to find it. When torn between two, choose the one
that describes the main output (a skill that writes a newsletter is `social`; one that edits
any prose is `writing`; a skill that makes slide decks is `office` unless it is mainly about
visual design of a cover or poster).

## How to work

Read the whole file, decide each line on its merits, and write the JSON with a script or a
single Write call. Do not stop early: every input key must appear in the output. When in
doubt between `general` and `developer`, ask "would a non-programmer content creator or
office worker want this?" — if not clearly yes, choose `developer`.
