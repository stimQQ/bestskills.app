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

// Most-starred skills in the same category
export async function getRelatedSkills(skill: Skill, limit = 3, locale: Locale = DEFAULT_LOCALE): Promise<Skill[]> {
  return loadAllSkills(locale)
    .filter((s) => s.id !== skill.id && s.category === skill.category)
    .slice(0, limit);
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
