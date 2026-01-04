/**
 * Fetch skills from multiple GitHub repositories
 * Run: npx tsx scripts/fetch-all-skills.ts
 *
 * This script fetches all files from skill folders across multiple repos
 * and generates a comprehensive skills database.
 */

import * as fs from 'fs';
import * as path from 'path';

const GITHUB_API = 'https://api.github.com';
const GITHUB_RAW = 'https://raw.githubusercontent.com';

interface SkillFile {
  name: string;
  path: string;      // relative path within skill folder
  content: string;
  type: 'md' | 'txt' | 'py' | 'js' | 'json' | 'other';
}

interface FetchedSkill {
  id: string;
  source: string;           // repo name
  files: SkillFile[];
  description?: string;
  license?: string;
  name?: string;            // from frontmatter
}

interface RepoConfig {
  owner: string;
  repo: string;
  skillsPath: string;       // path to skills folder
  branch: string;
  excludeFolders?: string[];
  singleSkill?: boolean;    // true if repo contains a single skill at root/skillsPath
  skillId?: string;         // custom skill ID for single-skill repos
}

// All source repos to fetch from
const SKILL_REPOS: RepoConfig[] = [
  // Official Anthropic skills
  {
    owner: 'anthropics',
    repo: 'skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  // ComposioHQ community skills
  {
    owner: 'ComposioHQ',
    repo: 'awesome-claude-skills',
    skillsPath: '',
    branch: 'master',
    excludeFolders: ['.claude-plugin', '.github', 'template-skill', 'skill-share'],
  },
  // obra/superpowers - many development skills
  {
    owner: 'obra',
    repo: 'superpowers',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  // zxkane AWS skills
  {
    owner: 'zxkane',
    repo: 'aws-skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  // fvadicamo dev-agent-skills (Git/GitHub workflow)
  {
    owner: 'fvadicamo',
    repo: 'dev-agent-skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  // sanjay3290 AI skills (PostgreSQL)
  {
    owner: 'sanjay3290',
    repo: 'ai-skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  // Single-skill repos (skill at root level)
  {
    owner: 'lackeyjb',
    repo: 'playwright-skill',
    skillsPath: '',
    branch: 'main',
    excludeFolders: ['.github'],
    singleSkill: true,
    skillId: 'playwright',
  },
  {
    owner: 'PleasePrompto',
    repo: 'notebooklm-skill',
    skillsPath: '',
    branch: 'main',
    excludeFolders: ['.github'],
    singleSkill: true,
    skillId: 'notebooklm',
  },
  {
    owner: 'conorluddy',
    repo: 'ios-simulator-skill',
    skillsPath: '',
    branch: 'main',
    excludeFolders: ['.github'],
    singleSkill: true,
    skillId: 'ios-simulator',
  },
  {
    owner: 'jthack',
    repo: 'ffuf_claude_skill',
    skillsPath: '',
    branch: 'main',
    excludeFolders: ['.github'],
    singleSkill: true,
    skillId: 'ffuf',
  },
  {
    owner: 'scarletkc',
    repo: 'vexor',
    skillsPath: 'skill',
    branch: 'main',
    excludeFolders: [],
    singleSkill: true,
    skillId: 'vexor',
  },
  {
    owner: 'wrsmith108',
    repo: 'linear-claude-skill',
    skillsPath: '',
    branch: 'main',
    excludeFolders: ['.github', 'src', 'scripts'],
    singleSkill: true,
    skillId: 'linear',
  },
  {
    owner: 'omkamal',
    repo: 'pypict-claude-skill',
    skillsPath: '',
    branch: 'main',
    excludeFolders: ['.github'],
    singleSkill: true,
    skillId: 'pypict',
  },
];

// Rate limit handling
let requestCount = 0;
const MAX_REQUESTS_PER_MINUTE = 60;

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  requestCount++;

  // Rate limiting
  if (requestCount % MAX_REQUESTS_PER_MINUTE === 0) {
    console.log('  Rate limit pause (60s)...');
    await sleep(60000);
  }

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'BestSkills-Fetcher',
          ...(process.env.GITHUB_TOKEN ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } : {}),
        },
      });

      if (response.ok) return response;

      if (response.status === 403) {
        const resetHeader = response.headers.get('X-RateLimit-Reset');
        const waitTime = resetHeader ? (parseInt(resetHeader) * 1000 - Date.now()) : (i + 1) * 30000;
        console.warn(`  Rate limited, waiting ${Math.ceil(waitTime / 1000)}s...`);
        await sleep(Math.max(waitTime, 10000));
        continue;
      }

      if (response.status === 404) {
        throw new Error(`Not found: ${url}`);
      }

      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    } catch (error) {
      if (i === retries - 1) throw error;
      await sleep(2000);
    }
  }
  throw new Error('Failed after retries');
}

function getFileType(filename: string): SkillFile['type'] {
  const ext = filename.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'md': return 'md';
    case 'txt': return 'txt';
    case 'py': return 'py';
    case 'js': case 'ts': return 'js';
    case 'json': return 'json';
    default: return 'other';
  }
}

async function fetchFileContent(owner: string, repo: string, branch: string, filePath: string): Promise<string | null> {
  try {
    const rawUrl = `${GITHUB_RAW}/${owner}/${repo}/${branch}/${filePath}`;
    const response = await fetch(rawUrl);
    if (response.ok) {
      return await response.text();
    }
  } catch (error) {
    console.warn(`    Failed to fetch: ${filePath}`);
  }
  return null;
}

async function fetchDirectoryContents(
  owner: string,
  repo: string,
  branch: string,
  dirPath: string,
  basePath: string = ''
): Promise<SkillFile[]> {
  const files: SkillFile[] = [];

  try {
    const apiUrl = `${GITHUB_API}/repos/${owner}/${repo}/contents/${dirPath}?ref=${branch}`;
    const response = await fetchWithRetry(apiUrl);
    const contents = await response.json() as Array<{ name: string; type: string; path: string }>;

    for (const item of contents) {
      const relativePath = basePath ? `${basePath}/${item.name}` : item.name;

      if (item.type === 'file') {
        // Skip binary files and large files
        const skipExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.ico', '.svg', '.woff', '.woff2', '.ttf', '.eot'];
        if (skipExtensions.some(ext => item.name.toLowerCase().endsWith(ext))) {
          continue;
        }

        const content = await fetchFileContent(owner, repo, branch, item.path);
        if (content && content.length < 100000) { // Skip files > 100KB
          files.push({
            name: item.name,
            path: relativePath,
            content,
            type: getFileType(item.name),
          });
        }
      } else if (item.type === 'dir') {
        // Recursively fetch subdirectory
        const subFiles = await fetchDirectoryContents(owner, repo, branch, item.path, relativePath);
        files.push(...subFiles);
      }
    }
  } catch (error) {
    console.warn(`    Error fetching directory: ${dirPath}`, (error as Error).message);
  }

  return files;
}

async function fetchSkillFromRepo(
  config: RepoConfig,
  skillId: string
): Promise<FetchedSkill | null> {
  const skillPath = config.skillsPath ? `${config.skillsPath}/${skillId}` : skillId;

  console.log(`  Fetching: ${skillId}`);

  try {
    const files = await fetchDirectoryContents(
      config.owner,
      config.repo,
      config.branch,
      skillPath
    );

    if (files.length === 0) {
      console.log(`    No files found`);
      return null;
    }

    // Extract metadata from SKILL.md
    const skillMd = files.find(f => f.name === 'SKILL.md');
    const metadata = skillMd ? parseFrontmatter(skillMd.content) : {};

    // Sort files: SKILL.md first, then other .md files, then rest
    files.sort((a, b) => {
      if (a.name === 'SKILL.md') return -1;
      if (b.name === 'SKILL.md') return 1;
      if (a.type === 'md' && b.type !== 'md') return -1;
      if (a.type !== 'md' && b.type === 'md') return 1;
      return a.name.localeCompare(b.name);
    });

    const mdFiles = files.filter(f => f.type === 'md');
    console.log(`    Found ${files.length} files (${mdFiles.length} .md)`);

    return {
      id: skillId,
      source: `${config.owner}/${config.repo}`,
      files,
      ...metadata,
    };
  } catch (error) {
    console.warn(`    Error: ${(error as Error).message}`);
    return null;
  }
}

function parseFrontmatter(content: string): { description?: string; license?: string; name?: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  const frontmatter = match[1];
  const result: { description?: string; license?: string; name?: string } = {};

  // Parse name
  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
  if (nameMatch) {
    result.name = nameMatch[1].trim();
  }

  // Parse description
  const descMatch = frontmatter.match(/description:\s*["']?([^"'\n]+)["']?/);
  if (descMatch) {
    result.description = descMatch[1].trim();
  }

  // Parse license
  const licenseMatch = frontmatter.match(/license:\s*(.+)$/m);
  if (licenseMatch) {
    result.license = licenseMatch[1].trim();
  }

  return result;
}

async function getSkillsList(config: RepoConfig): Promise<string[]> {
  const skills: string[] = [];

  try {
    const apiUrl = `${GITHUB_API}/repos/${config.owner}/${config.repo}/contents/${config.skillsPath}?ref=${config.branch}`;
    const response = await fetchWithRetry(apiUrl);
    const contents = await response.json() as Array<{ name: string; type: string }>;

    for (const item of contents) {
      if (item.type === 'dir') {
        // Check if it should be excluded
        if (config.excludeFolders?.includes(item.name)) continue;
        // Check if it looks like a skill folder (has SKILL.md or is a skill name)
        if (item.name.startsWith('.')) continue;
        skills.push(item.name);
      }
    }
  } catch (error) {
    console.warn(`Error listing skills from ${config.owner}/${config.repo}:`, (error as Error).message);
  }

  return skills;
}

async function fetchSingleSkillRepo(config: RepoConfig): Promise<FetchedSkill | null> {
  const skillId = config.skillId || config.repo.replace(/-skill$/, '');
  const skillPath = config.skillsPath || '';

  console.log(`  Fetching single skill: ${skillId}`);

  try {
    const files = await fetchDirectoryContents(
      config.owner,
      config.repo,
      config.branch,
      skillPath
    );

    // Filter out excluded folders and non-skill files
    const filteredFiles = files.filter(f => {
      const pathParts = f.path.split('/');
      return !pathParts.some(part => config.excludeFolders?.includes(part));
    });

    if (filteredFiles.length === 0) {
      console.log(`    No files found`);
      return null;
    }

    // Extract metadata from SKILL.md
    const skillMd = filteredFiles.find(f => f.name === 'SKILL.md');
    const metadata = skillMd ? parseFrontmatter(skillMd.content) : {};

    // Sort files
    filteredFiles.sort((a, b) => {
      if (a.name === 'SKILL.md') return -1;
      if (b.name === 'SKILL.md') return 1;
      if (a.type === 'md' && b.type !== 'md') return -1;
      if (a.type !== 'md' && b.type === 'md') return 1;
      return a.name.localeCompare(b.name);
    });

    const mdFiles = filteredFiles.filter(f => f.type === 'md');
    console.log(`    Found ${filteredFiles.length} files (${mdFiles.length} .md)`);

    return {
      id: skillId,
      source: `${config.owner}/${config.repo}`,
      files: filteredFiles,
      ...metadata,
    };
  } catch (error) {
    console.warn(`    Error: ${(error as Error).message}`);
    return null;
  }
}

async function fetchAllSkills(): Promise<FetchedSkill[]> {
  const allSkills: FetchedSkill[] = [];
  const seenIds = new Set<string>();

  console.log('Fetching skills from multiple repositories...\n');

  for (const config of SKILL_REPOS) {
    console.log(`\n=== ${config.owner}/${config.repo} ===`);

    // Handle single-skill repos differently
    if (config.singleSkill) {
      const skillId = config.skillId || config.repo;
      if (seenIds.has(skillId)) {
        console.log(`  Skipping ${skillId} (duplicate)`);
        continue;
      }

      const skill = await fetchSingleSkillRepo(config);
      if (skill && skill.files.length > 0) {
        allSkills.push(skill);
        seenIds.add(skill.id);
      }
      await sleep(500);
      continue;
    }

    // Multi-skill repos
    const skillIds = await getSkillsList(config);
    console.log(`Found ${skillIds.length} potential skills\n`);

    for (const skillId of skillIds) {
      // Skip duplicates (prefer earlier sources)
      if (seenIds.has(skillId)) {
        console.log(`  Skipping ${skillId} (duplicate)`);
        continue;
      }

      const skill = await fetchSkillFromRepo(config, skillId);
      if (skill && skill.files.length > 0) {
        allSkills.push(skill);
        seenIds.add(skillId);
      }

      // Small delay between skills
      await sleep(500);
    }
  }

  return allSkills;
}

function escapeForTemplate(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function generateTypeScriptContent(skills: FetchedSkill[]): string {
  const skillEntries = skills.map(skill => {
    // Only include .md files in the generated content for display
    const mdFiles = skill.files.filter(f => f.type === 'md');

    const filesStr = mdFiles.map(file => `    {
      name: '${file.name}',
      path: '${file.path}',
      content: \`${escapeForTemplate(file.content)}\`,
    }`).join(',\n');

    return `  '${skill.id}': {
    source: '${skill.source}',
    name: ${skill.name ? `'${escapeForTemplate(skill.name)}'` : 'undefined'},
    description: ${skill.description ? `\`${escapeForTemplate(skill.description)}\`` : 'undefined'},
    license: ${skill.license ? `'${skill.license}'` : 'undefined'},
    files: [
${filesStr}
    ],
  }`;
  });

  return `/**
 * Auto-generated file - DO NOT EDIT
 * Generated by: npm run fetch-all-skills
 * Last updated: ${new Date().toISOString()}
 * Total skills: ${skills.length}
 */

interface SkillFile {
  name: string;
  path: string;
  content: string;
}

interface GeneratedSkillData {
  source: string;
  name?: string;
  description?: string;
  license?: string;
  files: SkillFile[];
}

export const aggregatedSkills: Record<string, GeneratedSkillData> = {
${skillEntries.join(',\n')}
};

export const skillIds = ${JSON.stringify(skills.map(s => s.id), null, 2)};
`;
}

async function main() {
  try {
    const skills = await fetchAllSkills();

    // Ensure data directory exists
    const dataDir = path.join(__dirname, '..', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Write JSON file (complete data for reference)
    const jsonPath = path.join(dataDir, 'aggregated-skills.json');
    fs.writeFileSync(jsonPath, JSON.stringify(skills, null, 2));

    // Write TypeScript file (for import, .md files only)
    const tsPath = path.join(dataDir, 'aggregated-skills.ts');
    fs.writeFileSync(tsPath, generateTypeScriptContent(skills));

    console.log(`\n${'='.repeat(50)}`);
    console.log(`✓ Generated ${skills.length} skills:`);
    console.log(`  - data/aggregated-skills.json (complete)`);
    console.log(`  - data/aggregated-skills.ts (for import)`);

    // Print summary by source
    const bySource = skills.reduce((acc, s) => {
      acc[s.source] = (acc[s.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    console.log('\nBy source:');
    for (const [source, count] of Object.entries(bySource)) {
      console.log(`  - ${source}: ${count} skills`);
    }

    // Print total files
    const totalFiles = skills.reduce((acc, s) => acc + s.files.length, 0);
    console.log(`\nTotal: ${skills.length} skills, ${totalFiles} files`);

  } catch (error) {
    console.error('Error fetching skills:', error);
    process.exit(1);
  }
}

main();
