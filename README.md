# BestSkills

**1,000 curated AI agent skills for writers, designers, video makers, researchers, students and office workers.**

🌐 Live directory: **[https://bestskills.app](https://bestskills.app)** — available in [English](https://bestskills.app/), [简体中文](https://bestskills.app/zh/), [日本語](https://bestskills.app/ja/), and [한국어](https://bestskills.app/ko/).

🤖 AI-readable index: [`llms.txt`](https://bestskills.app/llms.txt) · [`llms-full.txt`](https://bestskills.app/llms-full.txt)

---

## What is BestSkills?

An AI agent skill is a small package of instructions (and sometimes templates or scripts) that teaches an agent such as **Claude Code**, **Codex**, **Cursor**, **OpenCode**, or **claude.ai** how to do one creative or everyday job well—designing an article cover, removing AI-sounding phrasing from a draft, adding subtitles to a video, or building a slide deck.

GitHub hosts more than 7 million files named `SKILL.md`, mixing popular originals with mirrors, forks, experiments and developer-only tools. BestSkills narrows them down to **1,000 standalone skills from 726 independent GitHub repositories**, each audited individually and documented in plain language with a one-line install command.

## Categories

| Category | Skills | Examples |
| --- | ---: | --- |
| ✍️ [Writing & Editing](https://bestskills.app/category/writing/) | 118 | Articles, copywriting, storytelling, de-AI editing, translation |
| 🎨 [Design & Covers](https://bestskills.app/category/design/) | 103 | Posters, covers, thumbnails, slide visuals, diagrams, branding |
| 🖼️ [AI Images & Photos](https://bestskills.app/category/image/) | 75 | Image prompts, illustration, comics, avatars, photo editing |
| 🎬 [Video & Audio](https://bestskills.app/category/video/) | 164 | Short videos, scripts, editing, subtitles, podcasts, music |
| 📣 [Social Media & Marketing](https://bestskills.app/category/social/) | 124 | Social posts, newsletters, SEO/GEO content, growth |
| 📝 [Office & Documents](https://bestskills.app/category/office/) | 127 | PowerPoint, Word, Excel, PDF, reports, everyday office work |
| 📚 [Research & Learning](https://bestskills.app/category/learning/) | 198 | Deep research, academic papers, studying, tutoring, notes |
| 🌱 [Productivity & Life](https://bestskills.app/category/life/) | 91 | Resumes, interviews, personal finance, travel, health, planning |

## How the Catalog Is Picked

1. **Star threshold** — Start from public GitHub repositories with 100+ stars (3,937 most-starred skill repositories holding 42,660 distinct skills).
2. **Originality** — Deduplicate by content hash and metadata; keep original authors and drop mirrors, forks and repackaged copies.
3. **Everyday-user focus** — Exclude coding, DevOps, company-internal and product-companion skills; keep standalone skills for creators and knowledge workers.
4. **Individual audit** — Inspect each skill's `SKILL.md` for suite dependencies, app lock-in, undisclosed paid APIs or policy issues, then write structured plain-language guides in 4 languages.

Skill files are **not** copied into this repository—every page links directly to the author's GitHub repository and provides `npx skills add` install commands.

## Local Development

```bash
pnpm install
pnpm dev
```

### Useful Scripts

```bash
pnpm validate-intros          # Validate English skill introductions (add --lang=all for en/zh/ja/ko)
pnpm generate-seo             # Regenerate public/sitemap*.xml, llms.txt, and llms-full.txt
pnpm build                    # Build static export (4,000+ localized pages)
```

## Disclaimer

BestSkills is an independent curated directory and is not affiliated with Anthropic. Each listed skill belongs to its original GitHub author under its respective license.
