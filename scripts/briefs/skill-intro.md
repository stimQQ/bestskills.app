# Writing a skill introduction

Each skill page on BestSkills explains, in plain English, what one agent skill does, so that
a non-technical reader (a writer, designer, creator, student or office worker) can decide
whether to install it. The author's one-line description is not enough; your job is to read
the skill and explain it properly.

## Inputs for each skill

- `.cache/skills-pipeline/skillmd/<id>.md` — the skill's SKILL.md (read all of it).
- The catalog entry in `data/skills-catalog.json` (name, repo, path, branch, stars).
- Optionally, other files in the skill folder or the repo README, fetched with
  `curl -sL https://raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>/<file>`.
  Look at them when SKILL.md refers to scripts, references or setup steps you need to
  understand (dependencies, API keys, what a script produces).

## Output

Write `data/intros/<id>.json` (UTF-8, 2-space indent) with exactly these fields:

```json
{
  "tagline": "One sentence that says what you get, 80-150 characters.",
  "overview": ["paragraph 1", "paragraph 2", "paragraph 3 (optional)"],
  "capabilities": ["...", "..."],
  "useCases": ["...", "..."],
  "howItWorks": ["...", "..."],
  "requirements": ["..."],
  "examplePrompts": ["...", "..."],
  "tags": ["...", "..."]
}
```

- **tagline** — 80-150 characters. Lead with the outcome ("Turns long articles into
  ready-to-post X threads in your own voice."). Never start with "This skill" or the skill name.
- **overview** — 2 or 3 paragraphs, 50-110 words each.
  1. What it is and who it is for.
  2. What it actually does differently from just asking the AI — the method, rules, templates
     or tools the skill brings.
  3. (optional) What you end up with, and honest limits.
- **capabilities** — 4-7 concrete things it can do, each under 25 words.
- **useCases** — 3-5 real situations, written from the user's side ("You have a 40-page
  report and need a 10-slide summary for Monday's meeting.").
- **howItWorks** — 3-6 steps describing what the agent does once the skill is triggered,
  in terms a non-programmer understands. Mention scripts, tools or services it uses.
- **requirements** — everything the user must have beyond an AI agent that supports skills:
  installed programs (Python, ffmpeg, Node.js...), accounts, paid services, API keys, an
  operating system. Write `[]` when nothing extra is needed. Be specific
  ("A Google Gemini API key for image generation", not "API keys").
- **examplePrompts** — 3-4 things a user would naturally type to trigger the skill,
  in English.
- **tags** — 3-5 short lowercase keywords (e.g. "slides", "xiaohongshu", "thumbnails").

## Style

- Plain, specific, friendly English for non-technical readers. Explain jargon when you must
  use it (e.g. "SVG, a vector image format").
- Be accurate. Every claim must be supported by the skill's files. Do not invent features,
  supported platforms, quality claims or numbers. If the skill is in Chinese or targets
  Chinese platforms (Xiaohongshu, WeChat, Douyin), say so plainly.
- No hype ("revolutionary", "supercharge", "unlock", "game-changer"), no emojis, no markdown
  inside strings, no references to "the SKILL.md file" or "the frontmatter".
- Don't copy long passages from the skill; explain in your own words.
- Each skill stands alone: don't refer to other skills on the site.

## Check before finishing

Run `node -e "JSON.parse(require('fs').readFileSync('data/intros/<id>.json','utf8'))"` for
each file you wrote (or `pnpm validate-intros` if available) and fix any problem.
