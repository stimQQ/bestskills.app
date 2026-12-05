/**
 * Generate static SEO & GEO files into public/:
 *   - public/sitemap.xml (sitemap index)
 *   - public/sitemap-{en,zh,ja,ko}.xml (per-locale sitemaps with hreflang alternates)
 *   - public/llms.txt (concise AI-readable directory guide)
 *   - public/llms-full.txt (complete 1,000-skill structured index for AI search engines)
 *
 * Run: pnpm generate-seo
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { categories } from '../data/categories';
import { DEFAULT_LOCALE, HREFLANG, LOCALES, type Locale, localePath } from '../lib/i18n';

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITE_URL = 'https://bestskills.app';
const GITHUB_REPO = 'https://github.com/stimQQ/bestskills.app';

interface CatalogEntry {
  id: string;
  name: string;
  description: string;
  source: string;
  path: string;
  branch: string;
  stars: number;
  repoDescription: string;
  license?: string;
  pushedAt: string | null;
  category: string;
}

interface CatalogFile {
  updatedAt: string;
  minStars: number;
  totalRepos: number;
  skills: CatalogEntry[];
}

interface SkillIntro {
  tagline: string;
  overview: string[];
  requirements: string[];
  tags: string[];
}

function xmlEscape(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function fullUrl(locale: Locale, routePath: string): string {
  const lp = localePath(locale, routePath);
  if (lp === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${lp.endsWith('/') ? lp : `${lp}/`}`;
}

function buildUrlEntry(routePath: string, locale: Locale, lastmod: string, changefreq: string, priority: string): string {
  const loc = fullUrl(locale, routePath);
  const alternates = LOCALES.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${xmlEscape(fullUrl(l, routePath))}" />`,
  );
  alternates.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(fullUrl(DEFAULT_LOCALE, routePath))}" />`,
  );
  return [
    '  <url>',
    `    <loc>${xmlEscape(loc)}</loc>`,
    ...alternates,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
}

function loadIntro(id: string): SkillIntro | null {
  const p = path.join(ROOT, 'data', 'intros', `${id}.json`);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, 'utf-8')) as SkillIntro;
}

function shellSource(skill: CatalogEntry): string {
  return skill.path ? `https://github.com/${skill.source}/tree/${skill.branch}/${skill.path}` : skill.source;
}

function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'skills-catalog.json'), 'utf-8')) as CatalogFile;
  const lastmod = (catalog.updatedAt || new Date().toISOString()).slice(0, 10);
  const skills = [...catalog.skills].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));

  // 1. Per-locale sitemaps
  for (const locale of LOCALES) {
    const entries: string[] = [
      buildUrlEntry('/', locale, lastmod, 'weekly', '1.0'),
      buildUrlEntry('/getting-started', locale, lastmod, 'monthly', '0.8'),
      ...categories.map((cat) => buildUrlEntry(`/category/${cat.id}`, locale, lastmod, 'weekly', '0.9')),
      ...skills.map((s) =>
        buildUrlEntry(`/skill/${s.id}`, locale, (s.pushedAt ?? catalog.updatedAt).slice(0, 10), 'monthly', '0.7'),
      ),
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...entries,
      '</urlset>',
      '',
    ].join('\n');

    fs.writeFileSync(path.join(PUBLIC_DIR, `sitemap-${locale}.xml`), xml, 'utf-8');
  }

  // 2. Sitemap index
  const indexXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...LOCALES.map(
      (locale) =>
        `  <sitemap>\n    <loc>${SITE_URL}/sitemap-${locale}.xml</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`,
    ),
    '</sitemapindex>',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), indexXml, 'utf-8');

  // 3. llms.txt (concise guide)
  const countByCat = new Map<string, number>();
  for (const s of skills) countByCat.set(s.category, (countByCat.get(s.category) ?? 0) + 1);

  const llmsLines: string[] = [
    '# BestSkills',
    '',
    '> Curated directory of 1,000 AI agent skills for writers, designers, video makers, researchers, students and office workers — hand-reviewed from 726 open-source GitHub repositories with plain-language guides and one-line install commands for Claude Code, Codex, Cursor, OpenCode and claude.ai.',
    '',
    `Last updated: ${lastmod}`,
    `Website: ${SITE_URL}/`,
    `Source repository: ${GITHUB_REPO}`,
    `Full catalog index: ${SITE_URL}/llms-full.txt`,
    '',
    '## Curation Methodology',
    '- Starts from public GitHub repositories with 100+ stars (3,937 most-starred skill repositories holding 42,660 distinct skills).',
    '- Deduplicates mirrors, forks, tool ports and repackaged copies to preserve original authors.',
    '- Excludes software engineering, DevOps, company-internal and app-bound skills; keeps standalone skills for everyday creative and knowledge work.',
    '- Audits each selected skill file individually and writes a plain-language introduction covering capabilities, use cases, workflow, requirements and example prompts.',
    '',
    '## Language Editions',
    `- English (default): ${SITE_URL}/`,
    `- Simplified Chinese (简体中文): ${SITE_URL}/zh/`,
    `- Japanese (日本語): ${SITE_URL}/ja/`,
    `- Korean (한국어): ${SITE_URL}/ko/`,
    '',
    '## Categories',
    ...categories.map(
      (c) =>
        `- [${c.name}](${SITE_URL}/category/${c.id}/) (${countByCat.get(c.id) ?? 0} skills): ${c.description}`,
    ),
    '',
    '## How to Install Any Skill',
    '- Recommended CLI (Node.js 22.20+, works with Claude Code, Codex, Cursor, OpenCode): `npx skills add <github-skill-url>`',
    `- Full Getting Started guide: ${SITE_URL}/getting-started/`,
    '',
    '## Top 30 Most-Starred Skills',
    ...skills.slice(0, 30).map((s) => {
      const intro = loadIntro(s.id);
      return `- [${s.name}](${SITE_URL}/skill/${s.id}/) (${s.category}, ${s.stars.toLocaleString('en-US')} stars): ${intro?.tagline ?? s.description}`;
    }),
    '',
    '## Optional',
    `- [Complete 1,000-skill catalog index](${SITE_URL}/llms-full.txt)`,
    `- [XML Sitemap Index](${SITE_URL}/sitemap.xml)`,
    '',
  ];
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsLines.join('\n'), 'utf-8');

  // 4. llms-full.txt (complete 1,000-skill structured index)
  const fullLines: string[] = [
    '# BestSkills — Complete Catalog of 1,000 Curated AI Agent Skills',
    '',
    `> Updated ${lastmod}. ${skills.length} standalone everyday-user AI agent skills from ${catalog.totalRepos} GitHub repositories (${catalog.minStars}+ stars). Available in English (${SITE_URL}/), Chinese (${SITE_URL}/zh/), Japanese (${SITE_URL}/ja/), and Korean (${SITE_URL}/ko/).`,
    '',
  ];

  for (const cat of categories) {
    const catSkills = skills.filter((s) => s.category === cat.id);
    fullLines.push(`## ${cat.name} (${catSkills.length} skills)`);
    fullLines.push(`URL: ${SITE_URL}/category/${cat.id}/`);
    fullLines.push('');
    for (const s of catSkills) {
      const intro = loadIntro(s.id);
      const tagline = intro?.tagline ?? s.description;
      const reqs = intro?.requirements?.length ? ` | Needs: ${intro.requirements.join('; ')}` : '';
      fullLines.push(
        `- **${s.name}** (${s.stars} stars) — ${tagline} | Page: ${SITE_URL}/skill/${s.id}/ | Install: \`npx skills add ${shellSource(s)}\`${reqs}`,
      );
    }
    fullLines.push('');
  }

  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), fullLines.join('\n'), 'utf-8');

  console.log(
    `Generated sitemap.xml + 4 locale sitemaps (${LOCALES.length * (skills.length + categories.length + 2)} URLs), llms.txt, and llms-full.txt`,
  );
}

main();
