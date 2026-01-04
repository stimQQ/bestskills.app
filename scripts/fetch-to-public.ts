/**
 * Fetch skills and save to public directory as static files
 * Run: npx tsx scripts/fetch-to-public.ts
 *
 * This stores skills as static JSON files that can be loaded on-demand,
 * keeping the bundle size small while supporting hundreds of skills.
 */

import * as fs from 'fs';
import * as path from 'path';

const GITHUB_API = 'https://api.github.com';
const GITHUB_RAW = 'https://raw.githubusercontent.com';

interface SkillFile {
  name: string;
  path: string;
  content: string;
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

interface SkillData {
  metadata: SkillMetadata;
  files: SkillFile[];
}

interface RepoConfig {
  owner: string;
  repo: string;
  skillsPath: string;
  branch: string;
  excludeFolders?: string[];
  singleSkill?: boolean;
  skillId?: string;
}

// All source repos
const SKILL_REPOS: RepoConfig[] = [
  {
    owner: 'anthropics',
    repo: 'skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  {
    owner: 'ComposioHQ',
    repo: 'awesome-claude-skills',
    skillsPath: '',
    branch: 'master',
    excludeFolders: ['.claude-plugin', '.github', 'template-skill', 'skill-share'],
  },
  {
    owner: 'obra',
    repo: 'superpowers',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  {
    owner: 'zxkane',
    repo: 'aws-skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  {
    owner: 'fvadicamo',
    repo: 'dev-agent-skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  {
    owner: 'sanjay3290',
    repo: 'ai-skills',
    skillsPath: 'skills',
    branch: 'main',
    excludeFolders: [],
  },
  // Single-skill repos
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

let requestCount = 0;

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  requestCount++;

  // Rate limiting - be more conservative
  if (requestCount % 30 === 0) {
    console.log('  Pausing for rate limit...');
    await sleep(10000);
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
        const remaining = response.headers.get('X-RateLimit-Remaining');
        console.warn(`  Rate limit hit. Remaining: ${remaining}`);

        if (resetHeader) {
          const waitTime = Math.max((parseInt(resetHeader) * 1000 - Date.now()), 60000);
          console.warn(`  Waiting ${Math.ceil(waitTime / 1000)}s...`);
          await sleep(waitTime);
        } else {
          await sleep(60000);
        }
        continue;
      }

      if (response.status === 404) {
        return response; // Return 404 responses to handle gracefully
      }

      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    } catch (error) {
      if (i === retries - 1) throw error;
      await sleep(2000);
    }
  }
  throw new Error('Failed after retries');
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
  basePath: string = '',
  excludeFolders: string[] = []
): Promise<SkillFile[]> {
  const files: SkillFile[] = [];

  try {
    const apiUrl = `${GITHUB_API}/repos/${owner}/${repo}/contents/${dirPath}?ref=${branch}`;
    const response = await fetchWithRetry(apiUrl);

    if (!response.ok) {
      return files;
    }

    const contents = await response.json() as Array<{ name: string; type: string; path: string }>;

    for (const item of contents) {
      // Skip excluded folders
      if (excludeFolders.includes(item.name)) continue;
      if (item.name.startsWith('.')) continue;

      const relativePath = basePath ? `${basePath}/${item.name}` : item.name;

      if (item.type === 'file') {
        // Skip binary files
        const skipExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.ico', '.svg', '.woff', '.woff2', '.ttf', '.eot', '.zip', '.tar', '.gz'];
        if (skipExtensions.some(ext => item.name.toLowerCase().endsWith(ext))) {
          continue;
        }

        const content = await fetchFileContent(owner, repo, branch, item.path);
        if (content && content.length < 100000) {
          files.push({
            name: item.name,
            path: relativePath,
            content,
          });
        }
      } else if (item.type === 'dir') {
        const subFiles = await fetchDirectoryContents(owner, repo, branch, item.path, relativePath, excludeFolders);
        files.push(...subFiles);
      }
    }
  } catch (error) {
    console.warn(`    Error fetching: ${dirPath}`, (error as Error).message);
  }

  return files;
}

function parseFrontmatter(content: string): { name?: string; description?: string; license?: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  const frontmatter = match[1];
  const result: { name?: string; description?: string; license?: string } = {};

  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
  if (nameMatch) result.name = nameMatch[1].trim();

  const descMatch = frontmatter.match(/description:\s*["']?([^"'\n]+)["']?/);
  if (descMatch) result.description = descMatch[1].trim();

  const licenseMatch = frontmatter.match(/license:\s*(.+)$/m);
  if (licenseMatch) result.license = licenseMatch[1].trim();

  return result;
}

function categorizeSkill(id: string, description?: string): string {
  const text = `${id} ${description || ''}`.toLowerCase();

  if (text.includes('pdf') || text.includes('docx') || text.includes('document') || text.includes('doc-')) return 'documents';
  if (text.includes('pptx') || text.includes('presentation') || text.includes('slide')) return 'presentations';
  if (text.includes('xlsx') || text.includes('excel') || text.includes('spreadsheet') || text.includes('csv')) return 'data';
  if (text.includes('design') || text.includes('frontend') || text.includes('canvas') || text.includes('art') ||
      text.includes('theme') || text.includes('brand') || text.includes('ui') || text.includes('artifact') || text.includes('image')) return 'design';
  if (text.includes('mcp') || text.includes('code') || text.includes('skill-creator') || text.includes('webapp') ||
      text.includes('testing') || text.includes('developer') || text.includes('changelog') || text.includes('git') ||
      text.includes('debug') || text.includes('aws') || text.includes('postgres') || text.includes('playwright') ||
      text.includes('linear') || text.includes('ios') || text.includes('simulator')) return 'coding';
  if (text.includes('slack') || text.includes('email') || text.includes('comms') || text.includes('communication') ||
      text.includes('meeting') || text.includes('internal-comms')) return 'communication';
  if (text.includes('automation') || text.includes('file-organizer') || text.includes('invoice') ||
      text.includes('organizer') || text.includes('raffle') || text.includes('video')) return 'automation';
  if (text.includes('research') || text.includes('competitive') || text.includes('lead') ||
      text.includes('content') || text.includes('domain') || text.includes('brainstorm')) return 'research';

  return 'coding';
}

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
  if (text.includes('git')) tags.push('git');
  if (text.includes('aws')) tags.push('aws');
  if (text.includes('testing') || text.includes('test')) tags.push('testing');

  return tags.length > 0 ? tags : ['skill'];
}

function formatName(name?: string, id?: string): string {
  const source = name || id || '';
  return source.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

async function getSkillsList(config: RepoConfig): Promise<string[]> {
  const skills: string[] = [];

  try {
    const apiUrl = `${GITHUB_API}/repos/${config.owner}/${config.repo}/contents/${config.skillsPath}?ref=${config.branch}`;
    const response = await fetchWithRetry(apiUrl);

    if (!response.ok) {
      console.warn(`  Could not list: ${config.owner}/${config.repo}`);
      return skills;
    }

    const contents = await response.json() as Array<{ name: string; type: string }>;

    for (const item of contents) {
      if (item.type === 'dir') {
        if (config.excludeFolders?.includes(item.name)) continue;
        if (item.name.startsWith('.')) continue;
        skills.push(item.name);
      }
    }
  } catch (error) {
    console.warn(`Error listing skills from ${config.owner}/${config.repo}:`, (error as Error).message);
  }

  return skills;
}

async function fetchAndSaveSkill(
  config: RepoConfig,
  skillId: string,
  outputDir: string
): Promise<SkillMetadata | null> {
  const skillPath = config.skillsPath ? `${config.skillsPath}/${skillId}` : (config.singleSkill ? config.skillsPath : skillId);

  console.log(`  Fetching: ${skillId}`);

  try {
    const files = await fetchDirectoryContents(
      config.owner,
      config.repo,
      config.branch,
      skillPath,
      '',
      config.excludeFolders || []
    );

    if (files.length === 0) {
      console.log(`    No files found`);
      return null;
    }

    // Extract metadata from SKILL.md
    const skillMd = files.find(f => f.name === 'SKILL.md');
    const frontmatter = skillMd ? parseFrontmatter(skillMd.content) : {};

    const name = formatName(frontmatter.name, skillId);
    const description = frontmatter.description || `${name} skill for Claude`;
    const category = categorizeSkill(skillId, description);
    const tags = extractTags(skillId, description);

    // Create skill directory
    const skillDir = path.join(outputDir, skillId);
    if (!fs.existsSync(skillDir)) {
      fs.mkdirSync(skillDir, { recursive: true });
    }

    // Save metadata
    const metadata: SkillMetadata = {
      id: skillId,
      name,
      description,
      source: `${config.owner}/${config.repo}`,
      license: frontmatter.license,
      category,
      tags,
      fileCount: files.length,
    };

    fs.writeFileSync(
      path.join(skillDir, 'metadata.json'),
      JSON.stringify(metadata, null, 2)
    );

    // Save files
    const filesDir = path.join(skillDir, 'files');
    if (!fs.existsSync(filesDir)) {
      fs.mkdirSync(filesDir, { recursive: true });
    }

    for (const file of files) {
      // Create subdirectories if needed
      const filePath = path.join(filesDir, file.path);
      const fileDir = path.dirname(filePath);
      if (!fs.existsSync(fileDir)) {
        fs.mkdirSync(fileDir, { recursive: true });
      }
      fs.writeFileSync(filePath, file.content);
    }

    // Also save a files.json for easy loading
    const filesList = files.map(f => ({ name: f.name, path: f.path }));
    fs.writeFileSync(
      path.join(skillDir, 'files.json'),
      JSON.stringify(filesList, null, 2)
    );

    console.log(`    Saved ${files.length} files`);
    return metadata;

  } catch (error) {
    console.warn(`    Error: ${(error as Error).message}`);
    return null;
  }
}

async function main() {
  const outputDir = path.join(__dirname, '..', 'public', 'skills');

  // Clean and create output directory
  if (fs.existsSync(outputDir)) {
    fs.rmSync(outputDir, { recursive: true });
  }
  fs.mkdirSync(outputDir, { recursive: true });

  const allMetadata: SkillMetadata[] = [];
  const seenIds = new Set<string>();

  console.log('Fetching skills to public directory...\n');
  console.log(`Output: ${outputDir}\n`);

  if (!process.env.GITHUB_TOKEN) {
    console.warn('⚠️  No GITHUB_TOKEN set. Rate limits will be very restrictive.');
    console.warn('   Set GITHUB_TOKEN environment variable for faster fetching.\n');
  }

  for (const config of SKILL_REPOS) {
    console.log(`\n=== ${config.owner}/${config.repo} ===`);

    if (config.singleSkill) {
      const skillId = config.skillId || config.repo;
      if (seenIds.has(skillId)) {
        console.log(`  Skipping ${skillId} (duplicate)`);
        continue;
      }

      const metadata = await fetchAndSaveSkill(config, skillId, outputDir);
      if (metadata) {
        allMetadata.push(metadata);
        seenIds.add(skillId);
      }
      await sleep(1000);
      continue;
    }

    const skillIds = await getSkillsList(config);
    console.log(`Found ${skillIds.length} skills\n`);

    for (const skillId of skillIds) {
      if (seenIds.has(skillId)) {
        console.log(`  Skipping ${skillId} (duplicate)`);
        continue;
      }

      const metadata = await fetchAndSaveSkill(config, skillId, outputDir);
      if (metadata) {
        allMetadata.push(metadata);
        seenIds.add(skillId);
      }

      await sleep(1000);
    }
  }

  // Save index file
  const index = {
    updatedAt: new Date().toISOString(),
    totalSkills: allMetadata.length,
    skills: allMetadata,
  };

  fs.writeFileSync(
    path.join(outputDir, 'index.json'),
    JSON.stringify(index, null, 2)
  );

  console.log(`\n${'='.repeat(50)}`);
  console.log(`✓ Saved ${allMetadata.length} skills to public/skills/`);
  console.log(`  - index.json (skill index)`);
  console.log(`  - {skill-id}/metadata.json`);
  console.log(`  - {skill-id}/files.json`);
  console.log(`  - {skill-id}/files/*`);

  // Summary by source
  const bySource = allMetadata.reduce((acc, s) => {
    acc[s.source] = (acc[s.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  console.log('\nBy source:');
  for (const [source, count] of Object.entries(bySource)) {
    console.log(`  - ${source}: ${count} skills`);
  }
}

main().catch(console.error);
