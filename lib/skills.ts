import { categories } from '@/data/categories';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { Skill, Category, CategoryId, SkillIntro } from '@/lib/types';
import * as fs from 'fs';
import * as path from 'path';

// data/skills-catalog.json is written by `pnpm fetch-skills select`;
// data/intros/<id>.json holds the English intro and data/intros-<locale>/<id>.json holds translations.
interface CatalogFile {
  updatedAt: string;
  minStars: number;
  totalRepos: number;
  skills: CatalogEntry[];
}

interface CatalogEntry {
  id: string;
  name: string;
  description: string;
  source: string; // owner/repo
  path: string; // folder inside the repo ('' = repo root)
  branch: string;
  stars: number;
  repoDescription: string;
  license?: string;
  pushedAt: string | null;
  plugin?: { marketplace: string; plugin: string };
  fileCount: number;
  category: string;
}

/** Lightweight skill shape passed to client components (lists, search). */
export interface SkillSummary {
  id: string;
  name: string;
  description: string;
  author: string;
  stars: number;
  official: boolean;
  tags: string[];
}

const DATA_DIR = path.join(process.cwd(), 'data');

let catalogCache: CatalogFile | null = null;
const skillsCacheByLocale = new Map<Locale, Skill[]>();

function loadCatalog(): CatalogFile {
  if (catalogCache) return catalogCache;
  const file = path.join(DATA_DIR, 'skills-catalog.json');
  catalogCache = fs.existsSync(file)
    ? (JSON.parse(fs.readFileSync(file, 'utf-8')) as CatalogFile)
    : { updatedAt: '', minStars: 0, totalRepos: 0, skills: [] };
  return catalogCache;
}

function loadIntro(id: string, locale: Locale = DEFAULT_LOCALE): SkillIntro | null {
  if (locale !== DEFAULT_LOCALE) {
    const localizedFile = path.join(DATA_DIR, `intros-${locale}`, `${id}.json`);
    if (fs.existsSync(localizedFile)) {
      return JSON.parse(fs.readFileSync(localizedFile, 'utf-8')) as SkillIntro;
    }
  }
  const fallbackFile = path.join(DATA_DIR, 'intros', `${id}.json`);
  if (!fs.existsSync(fallbackFile)) return null;
  return JSON.parse(fs.readFileSync(fallbackFile, 'utf-8')) as SkillIntro;
}

function githubPathUrl(entry: CatalogEntry, kind: 'tree' | 'blob', subPath: string): string {
  const fullPath = [entry.path, subPath].filter(Boolean).join('/');
  const encoded = fullPath.split('/').map(encodeURIComponent).join('/');
  return `https://github.com/${entry.source}/${kind}/${encodeURIComponent(entry.branch)}${encoded ? `/${encoded}` : ''}`;
}

function toSkill(entry: CatalogEntry, intro: SkillIntro): Skill {
  const [owner, repoName] = entry.source.split('/');
  const isOfficial = owner === 'anthropics';

  return {
    id: entry.id,
    name: entry.name,
    description: entry.description,
    category: entry.category as CategoryId,
    tags: intro.tags,
    author: isOfficial ? 'Anthropic' : owner,
    repo: `https://github.com/${entry.source}`,
    githubUrl: entry.path ? githubPathUrl(entry, 'tree', '') : `https://github.com/${entry.source}`,
    skillMdUrl: githubPathUrl(entry, 'blob', 'SKILL.md'),
    stars: entry.stars,
    license: entry.license,
    official: isOfficial,
    repoDescription: entry.repoDescription,
    fileCount: entry.fileCount,
    install: {
      source: entry.source,
      branch: entry.branch,
      path: entry.path,
      dirName: entry.path ? entry.path.split('/').pop()! : repoName,
      plugin: entry.plugin,
    },
    intro,
  };
}

// Skills that have an introduction, most-starred first.
function loadAllSkills(locale: Locale = DEFAULT_LOCALE): Skill[] {
  const cached = skillsCacheByLocale.get(locale);
  if (cached) return cached;

  const skills: Skill[] = [];
  for (const entry of loadCatalog().skills) {
    const intro = loadIntro(entry.id, locale);
    if (!intro) {
      console.warn(`[skills] ${entry.id} has no intro in data/intros/ and is not listed`);
      continue;
    }
    skills.push(toSkill(entry, intro));
  }
  const sorted = skills.sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  skillsCacheByLocale.set(locale, sorted);
  return sorted;
}

export function toSummary(skill: Skill): SkillSummary {
  return {
    id: skill.id,
    name: skill.name,
    description: skill.intro.tagline,
    author: skill.author,
    stars: skill.stars,
    official: Boolean(skill.official),
    tags: skill.tags.slice(0, 2),
  };
}

export async function getAllSkills(locale: Locale = DEFAULT_LOCALE): Promise<Skill[]> {
  return loadAllSkills(locale);
}

export async function getSkillById(id: string, locale: Locale = DEFAULT_LOCALE): Promise<Skill | null> {
  return loadAllSkills(locale).find((s) => s.id === id) ?? null;
}

export async function getSkillsByCategory(categoryId: CategoryId, locale: Locale = DEFAULT_LOCALE): Promise<Skill[]> {
  return loadAllSkills(locale).filter((skill) => skill.category === categoryId);
}

export async function getAllCategories(locale: Locale = DEFAULT_LOCALE): Promise<Category[]> {
  const localized = getMessages(locale).categories;
  return categories.map((cat) => ({
    ...cat,
    name: localized[cat.id].name,
    description: localized[cat.id].description,
  }));
}

export async function getCategoryById(id: string, locale: Locale = DEFAULT_LOCALE): Promise<Category | null> {
  const all = await getAllCategories(locale);
  return all.find((category) => category.id === id) || null;
}

// Related skills in the same category: combines semantic tag overlap with cyclic neighbors
// so every spoke receives incoming internal links across the full catalog (0 orphan pages).
export async function getRelatedSkills(skill: Skill, limit = 6, locale: Locale = DEFAULT_LOCALE): Promise<Skill[]> {
  const sameCategory = loadAllSkills(locale).filter((s) => s.category === skill.category);
  if (sameCategory.length <= 1) return [];

  // Use canonical English tags so cross-linking is deterministic and identical across all locales.
  const enById = new Map(loadAllSkills(DEFAULT_LOCALE).map((s) => [s.id, s]));
  const baseTags = new Set((enById.get(skill.id)?.tags ?? skill.tags).map((t) => t.toLowerCase()));
  const selfIdx = sameCategory.findIndex((s) => s.id === skill.id);

  const picked: Skill[] = [];
  const pickedIds = new Set<string>([skill.id]);

  // 1. Up to 3 skills with strongest tag overlap (tie-broken by stars)
  const tagMatches = sameCategory
    .filter((s) => s.id !== skill.id)
    .map((s) => {
      const tags = (enById.get(s.id)?.tags ?? s.tags).map((t) => t.toLowerCase());
      const overlap = tags.filter((t) => baseTags.has(t)).length;
      return { skill: s, overlap };
    })
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || b.skill.stars - a.skill.stars);

  for (const m of tagMatches.slice(0, Math.min(3, limit))) {
    picked.push(m.skill);
    pickedIds.add(m.skill.id);
  }

  // 2. Fill remaining slots with cyclic neighbors in star-ranked order so every spoke gets peer links
  const n = sameCategory.length;
  const start = selfIdx >= 0 ? selfIdx : 0;
  for (let offset = 1; picked.length < limit && offset < n; offset++) {
    for (const idx of [(start + offset) % n, (start - offset + n) % n]) {
      const candidate = sameCategory[idx];
      if (!pickedIds.has(candidate.id)) {
        picked.push(candidate);
        pickedIds.add(candidate.id);
        if (picked.length >= limit) break;
      }
    }
  }

  return picked;
}

export async function getSkillCount(locale: Locale = DEFAULT_LOCALE): Promise<number> {
  return loadAllSkills(locale).length;
}

export async function getCategoryCount(): Promise<number> {
  return categories.length;
}

export function getSkillCountByCategory(categoryId: CategoryId, locale: Locale = DEFAULT_LOCALE): number {
  return loadAllSkills(locale).filter((skill) => skill.category === categoryId).length;
}

/** Catalog stats for headings: repo count, star threshold and last refresh. */
export function getCatalogStats() {
  const skills = loadAllSkills(DEFAULT_LOCALE);
  const catalog = loadCatalog();
  return {
    totalSkills: skills.length,
    totalRepos: new Set(skills.map((s) => s.install.source)).size,
    minStars: catalog.minStars,
    updatedAt: catalog.updatedAt,
  };
}

// Get all skill IDs for static generation
export function getAllSkillIds(): string[] {
  return loadAllSkills(DEFAULT_LOCALE).map((s) => s.id);
}
