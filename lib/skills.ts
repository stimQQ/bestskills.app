import { categories } from '@/data/categories';
import { Skill, Category, CategoryId, SkillFile } from '@/lib/types';
import * as fs from 'fs';
import * as path from 'path';

// Skills index type from public/skills/index.json
interface SkillIndex {
  updatedAt: string;
  totalSkills: number;
  skills: SkillMetadata[];
}

interface SkillMetadata {
  id: string;
  name: string;
  description: string;
  source: string;
  license?: string;
  category: string;
  tags: string[];
  fileCount: number;
}

// Cache for loaded skills
let skillsCache: Skill[] | null = null;
let skillsByIdCache: Map<string, Skill> | null = null;

// Load skills index from public directory
function loadSkillsIndex(): SkillMetadata[] {
  try {
    const indexPath = path.join(process.cwd(), 'public', 'skills', 'index.json');
    if (fs.existsSync(indexPath)) {
      const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8')) as SkillIndex;
      return indexData.skills;
    }
  } catch (error) {
    console.warn('Failed to load skills index:', error);
  }
  return [];
}

// Convert metadata to Skill type (without files - loaded on demand)
function metadataToSkill(metadata: SkillMetadata): Skill {
  const [owner] = metadata.source.split('/');
  const isOfficial = owner === 'anthropics';

  return {
    id: metadata.id,
    name: metadata.name,
    description: metadata.description,
    category: metadata.category as CategoryId,
    tags: metadata.tags,
    author: isOfficial ? 'Anthropic' : owner,
    repo: `https://github.com/${metadata.source}`,
    featured: isOfficial,
    official: isOfficial,
    license: metadata.license,
    useCase: metadata.description,
    howToUse: `Invoke with /${metadata.id} or mention "${metadata.name}" in your prompt`,
    skillMd: '', // Will be loaded on demand
    files: [], // Will be loaded on demand
    platforms: ['claude-code', 'claude-ai', 'api'],
  };
}

// Load all skills (metadata only, files loaded on demand)
function loadAllSkills(): Skill[] {
  if (skillsCache) return skillsCache;

  const metadataList = loadSkillsIndex();
  skillsCache = metadataList.map(metadataToSkill);
  return skillsCache;
}

// Load skill files from public directory
function loadSkillFiles(skillId: string): SkillFile[] {
  const files: SkillFile[] = [];

  try {
    const skillDir = path.join(process.cwd(), 'public', 'skills', skillId);
    const filesListPath = path.join(skillDir, 'files.json');

    if (fs.existsSync(filesListPath)) {
      const filesList = JSON.parse(fs.readFileSync(filesListPath, 'utf-8')) as Array<{ name: string; path: string }>;

      for (const fileInfo of filesList) {
        const filePath = path.join(skillDir, 'files', fileInfo.path);
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf-8');
          files.push({
            name: fileInfo.name,
            content,
          });
        }
      }
    }
  } catch (error) {
    console.warn(`Failed to load files for skill ${skillId}:`, error);
  }

  return files;
}

// Get skill with files loaded
function getSkillWithFiles(skill: Skill): Skill {
  if (skill.files && skill.files.length > 0) {
    return skill;
  }

  const files = loadSkillFiles(skill.id);

  // Extract summary from SKILL.md
  const skillMdFile = files.find(f => f.name === 'SKILL.md');
  let skillMd = '';
  if (skillMdFile) {
    const contentWithoutFrontmatter = skillMdFile.content.replace(/^---[\s\S]*?---\n*/, '');
    const firstParagraph = contentWithoutFrontmatter.split('\n\n')[0]?.trim() || '';
    skillMd = firstParagraph.slice(0, 200) + (firstParagraph.length > 200 ? '...' : '');
  }

  return {
    ...skill,
    files,
    skillMd,
  };
}

export async function getAllSkills(): Promise<Skill[]> {
  return loadAllSkills();
}

export async function getSkillById(id: string): Promise<Skill | null> {
  const skills = loadAllSkills();
  const skill = skills.find((s) => s.id === id);
  if (!skill) return null;

  // Load files for detail page
  return getSkillWithFiles(skill);
}

export async function getSkillsByCategory(categoryId: CategoryId): Promise<Skill[]> {
  const skills = loadAllSkills();
  return skills.filter((skill) => skill.category === categoryId);
}

export async function getFeaturedSkills(): Promise<Skill[]> {
  const skills = loadAllSkills();
  return skills.filter((skill) => skill.featured);
}

export async function getAllCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryById(id: string): Promise<Category | null> {
  return categories.find((category) => category.id === id) || null;
}

export async function getRelatedSkills(skill: Skill, limit = 3): Promise<Skill[]> {
  const skills = loadAllSkills();
  return skills
    .filter((s) => s.id !== skill.id && s.category === skill.category)
    .slice(0, limit);
}

export async function getSkillCount(): Promise<number> {
  const skills = loadAllSkills();
  return skills.length;
}

export async function getCategoryCount(): Promise<number> {
  return categories.length;
}

export function getSkillCountByCategory(categoryId: CategoryId): number {
  const skills = loadAllSkills();
  return skills.filter((skill) => skill.category === categoryId).length;
}

// Get all skill IDs for static generation
export function getAllSkillIds(): string[] {
  const skills = loadAllSkills();
  return skills.map(s => s.id);
}
