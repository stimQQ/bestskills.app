import { categories } from '@/data/categories';
import { Skill, Category, CategoryId, SkillFile } from '@/lib/types';
import { aggregatedSkills, skillIds } from '@/data/aggregated-skills';

// Auto-categorization based on skill ID and description
function categorizeSkill(id: string, description?: string): CategoryId {
  const text = `${id} ${description || ''}`.toLowerCase();

  // Document related
  if (text.includes('pdf') || text.includes('docx') || text.includes('document') || text.includes('doc-')) {
    return 'documents';
  }

  // Presentations
  if (text.includes('pptx') || text.includes('presentation') || text.includes('slide')) {
    return 'presentations';
  }

  // Data
  if (text.includes('xlsx') || text.includes('excel') || text.includes('spreadsheet') ||
      text.includes('csv') || text.includes('data') || text.includes('analysis')) {
    return 'data';
  }

  // Design
  if (text.includes('design') || text.includes('frontend') || text.includes('canvas') ||
      text.includes('art') || text.includes('theme') || text.includes('brand') ||
      text.includes('ui') || text.includes('ux') || text.includes('artifact') ||
      text.includes('web-artifact') || text.includes('image')) {
    return 'design';
  }

  // Coding
  if (text.includes('mcp') || text.includes('code') || text.includes('skill-creator') ||
      text.includes('webapp') || text.includes('testing') || text.includes('developer') ||
      text.includes('changelog')) {
    return 'coding';
  }

  // Communication
  if (text.includes('slack') || text.includes('email') || text.includes('comms') ||
      text.includes('communication') || text.includes('meeting') || text.includes('internal-comms')) {
    return 'communication';
  }

  // Automation
  if (text.includes('automation') || text.includes('file-organizer') || text.includes('invoice') ||
      text.includes('organizer') || text.includes('raffle') || text.includes('video-downloader')) {
    return 'automation';
  }

  // Research
  if (text.includes('research') || text.includes('competitive') || text.includes('lead') ||
      text.includes('content') || text.includes('domain') || text.includes('brainstorm')) {
    return 'research';
  }

  // Default to coding
  return 'coding';
}

// Extract tags from skill ID and description
function extractTags(id: string, description?: string): string[] {
  const tags: string[] = [];
  const text = `${id} ${description || ''}`.toLowerCase();

  if (text.includes('pdf')) tags.push('pdf');
  if (text.includes('docx') || text.includes('document')) tags.push('document');
  if (text.includes('pptx') || text.includes('presentation')) tags.push('presentation');
  if (text.includes('xlsx') || text.includes('excel')) tags.push('excel');
  if (text.includes('design')) tags.push('design');
  if (text.includes('frontend')) tags.push('frontend');
  if (text.includes('mcp')) tags.push('mcp');
  if (text.includes('automation')) tags.push('automation');
  if (text.includes('slack')) tags.push('slack');
  if (text.includes('gif')) tags.push('gif');
  if (text.includes('art')) tags.push('art');
  if (text.includes('generative')) tags.push('generative');
  if (text.includes('testing')) tags.push('testing');
  if (text.includes('video')) tags.push('video');
  if (text.includes('image')) tags.push('image');
  if (text.includes('research')) tags.push('research');
  if (text.includes('analysis')) tags.push('analysis');

  return tags.length > 0 ? tags : ['skill'];
}

// Format ID to display name
function formatName(name?: string, id?: string): string {
  const source = name || id || '';
  return source
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Convert aggregated skill to Skill type
function convertToSkill(id: string, data: typeof aggregatedSkills[string]): Skill {
  const category = categorizeSkill(id, data.description);
  const tags = extractTags(id, data.description);

  // Get author from source
  const [owner] = data.source.split('/');
  const isOfficial = owner === 'anthropics';

  // Get SKILL.md content for preview
  const skillMdFile = data.files.find(f => f.name === 'SKILL.md');
  const skillMdContent = skillMdFile?.content || '';

  // Extract first paragraph for summary (after frontmatter)
  const contentWithoutFrontmatter = skillMdContent.replace(/^---[\s\S]*?---\n*/, '');
  const firstParagraph = contentWithoutFrontmatter.split('\n\n')[0]?.trim() || '';
  const summary = firstParagraph.slice(0, 200) + (firstParagraph.length > 200 ? '...' : '');

  // Convert files to SkillFile format
  const files: SkillFile[] = data.files.map(f => ({
    name: f.name,
    content: f.content,
  }));

  return {
    id,
    name: formatName(data.name, id),
    description: data.description || `${formatName(data.name, id)} skill for Claude`,
    category,
    tags,
    author: isOfficial ? 'Anthropic' : owner,
    repo: `https://github.com/${data.source}`,
    featured: isOfficial,
    official: isOfficial,
    license: data.license,
    useCase: data.description || `Use ${formatName(data.name, id)} to enhance your workflow`,
    howToUse: `Invoke with /${id} or mention "${formatName(data.name, id)}" in your prompt`,
    skillMd: summary,
    files,
    platforms: ['claude-code', 'claude-ai', 'api'],
  };
}

// Build skills array from aggregated data
const skills: Skill[] = skillIds.map(id => convertToSkill(id, aggregatedSkills[id]));

export async function getAllSkills(): Promise<Skill[]> {
  return skills;
}

export async function getSkillById(id: string): Promise<Skill | null> {
  return skills.find((skill) => skill.id === id) || null;
}

export async function getSkillsByCategory(categoryId: CategoryId): Promise<Skill[]> {
  return skills.filter((skill) => skill.category === categoryId);
}

export async function getFeaturedSkills(): Promise<Skill[]> {
  return skills.filter((skill) => skill.featured);
}

export async function getAllCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryById(id: string): Promise<Category | null> {
  return categories.find((category) => category.id === id) || null;
}

export async function getRelatedSkills(skill: Skill, limit = 3): Promise<Skill[]> {
  return skills
    .filter((s) => s.id !== skill.id && s.category === skill.category)
    .slice(0, limit);
}

export async function getSkillCount(): Promise<number> {
  return skills.length;
}

export async function getCategoryCount(): Promise<number> {
  return categories.length;
}

export function getSkillCountByCategory(categoryId: CategoryId): number {
  return skills.filter((skill) => skill.category === categoryId).length;
}
