/**
 * Fetch skills from Anthropic GitHub repository
 * Run: npx ts-node scripts/fetch-skills.ts
 *
 * This script fetches all .md files from official Anthropic skills
 * and generates a JSON file that can be used to update skill content.
 */

import * as fs from 'fs';
import * as path from 'path';

const GITHUB_API = 'https://api.github.com';
const GITHUB_RAW = 'https://raw.githubusercontent.com';
const REPO_OWNER = 'anthropics';
const REPO_NAME = 'skills';
const SKILLS_PATH = 'skills';

interface SkillFile {
  name: string;
  content: string;
}

interface FetchedSkill {
  id: string;
  files: SkillFile[];
  description?: string;
  license?: string;
}

// Skills we want to fetch (all Anthropic official skills)
const OFFICIAL_SKILL_IDS = [
  'algorithmic-art',
  'brand-guidelines',
  'canvas-design',
  'doc-coauthoring',
  'docx',
  'frontend-design',
  'internal-comms',
  'mcp-builder',
  'pdf',
  'pptx',
  'skill-creator',
  'slack-gif-creator',
  'theme-factory',
  'web-artifacts-builder',
  'webapp-testing',
  'xlsx',
];

async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'BestSkills-Fetcher',
        },
      });
      if (response.ok) return response;
      if (response.status === 403) {
        console.warn(`Rate limited, waiting ${(i + 1) * 10}s...`);
        await new Promise(r => setTimeout(r, (i + 1) * 10000));
        continue;
      }
      if (response.status === 404) {
        throw new Error(`Not found: ${url}`);
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  throw new Error('Failed after retries');
}

async function fetchSkillFiles(skillId: string): Promise<SkillFile[]> {
  const files: SkillFile[] = [];

  try {
    // Get directory contents
    const dirUrl = `${GITHUB_API}/repos/${REPO_OWNER}/${REPO_NAME}/contents/${SKILLS_PATH}/${skillId}`;
    const dirResponse = await fetchWithRetry(dirUrl);
    const dirContents = await dirResponse.json() as Array<{ name: string; type: string }>;

    // Filter for .md files only
    const mdFiles = dirContents.filter(
      (item) => item.type === 'file' && item.name.endsWith('.md')
    );

    // Fetch each .md file content
    for (const file of mdFiles) {
      const rawUrl = `${GITHUB_RAW}/${REPO_OWNER}/${REPO_NAME}/main/${SKILLS_PATH}/${skillId}/${file.name}`;
      try {
        const contentResponse = await fetch(rawUrl);
        if (contentResponse.ok) {
          const content = await contentResponse.text();
          files.push({
            name: file.name,
            content,
          });
          console.log(`  ✓ ${file.name} (${content.length} chars)`);
        }
      } catch (error) {
        console.warn(`  ✗ Failed to fetch ${file.name}`);
      }
    }

    // Sort files: SKILL.md first, then alphabetically
    files.sort((a, b) => {
      if (a.name === 'SKILL.md') return -1;
      if (b.name === 'SKILL.md') return 1;
      return a.name.localeCompare(b.name);
    });

  } catch (error) {
    console.warn(`  ✗ Failed to fetch skill: ${skillId}`, (error as Error).message);
  }

  return files;
}

function parseFrontmatter(content: string): { description?: string; license?: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  const frontmatter = match[1];
  const result: { description?: string; license?: string } = {};

  // Parse description (may be quoted or unquoted, may span multiple lines)
  const descMatch = frontmatter.match(/description:\s*["']?([\s\S]*?)["']?\s*(?=\n\w+:|$)/m);
  if (descMatch) {
    result.description = descMatch[1].trim().replace(/^["']|["']$/g, '').replace(/\n\s*/g, ' ');
  }

  const licenseMatch = frontmatter.match(/license:\s*(.+)$/m);
  if (licenseMatch) {
    result.license = licenseMatch[1].trim();
  }

  return result;
}

async function fetchAllSkills(): Promise<FetchedSkill[]> {
  const skills: FetchedSkill[] = [];

  console.log('Fetching skills from Anthropic GitHub repository...\n');

  for (const skillId of OFFICIAL_SKILL_IDS) {
    console.log(`Fetching: ${skillId}`);
    const files = await fetchSkillFiles(skillId);

    if (files.length > 0) {
      const skillMdFile = files.find(f => f.name === 'SKILL.md');
      const metadata = skillMdFile ? parseFrontmatter(skillMdFile.content) : {};

      skills.push({
        id: skillId,
        files,
        ...metadata,
      });
    }

    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 300));
  }

  return skills;
}

function escapeForTemplate(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function generateTypeScriptContent(skills: FetchedSkill[]): string {
  const skillEntries = skills.map(skill => {
    const filesStr = skill.files.map(file => `    {
      name: '${file.name}',
      content: \`${escapeForTemplate(file.content)}\`,
    }`).join(',\n');

    return `  '${skill.id}': {
    files: [
${filesStr}
    ],
    description: ${skill.description ? `\`${escapeForTemplate(skill.description)}\`` : 'undefined'},
    license: ${skill.license ? `'${skill.license}'` : 'undefined'},
  }`;
  });

  return `/**
 * Auto-generated file - DO NOT EDIT
 * Generated by: npm run fetch-skills
 * Last updated: ${new Date().toISOString()}
 */

interface SkillFile {
  name: string;
  content: string;
}

interface GeneratedSkillContent {
  files: SkillFile[];
  description?: string;
  license?: string;
}

export const generatedSkillContent: Record<string, GeneratedSkillContent> = {
${skillEntries.join(',\n')}
};
`;
}

async function main() {
  try {
    const skills = await fetchAllSkills();

    // Write JSON file (for reference)
    const jsonPath = path.join(__dirname, '..', 'data', 'generated-skills.json');
    fs.writeFileSync(jsonPath, JSON.stringify(skills, null, 2));

    // Write TypeScript file (for import)
    const tsPath = path.join(__dirname, '..', 'data', 'generated-skill-content.ts');
    fs.writeFileSync(tsPath, generateTypeScriptContent(skills));

    console.log(`\n✓ Generated ${skills.length} skills:`);
    console.log(`  - data/generated-skills.json (reference)`);
    console.log(`  - data/generated-skill-content.ts (import)`);

    // Print summary
    console.log('\nSkills fetched:');
    let totalFiles = 0;
    for (const skill of skills) {
      console.log(`  - ${skill.id}: ${skill.files.length} file(s) [${skill.files.map(f => f.name).join(', ')}]`);
      totalFiles += skill.files.length;
    }
    console.log(`\nTotal: ${skills.length} skills, ${totalFiles} files`);

  } catch (error) {
    console.error('Error fetching skills:', error);
    process.exit(1);
  }
}

main();
