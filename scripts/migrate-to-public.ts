/**
 * Migrate existing aggregated-skills.json to public directory structure
 * Run: npx tsx scripts/migrate-to-public.ts
 */

import * as fs from 'fs';
import * as path from 'path';

interface AggregatedSkillFile {
  name: string;
  path: string;
  content: string;
  type: string;
}

interface AggregatedSkill {
  id: string;
  source: string;
  files: AggregatedSkillFile[];
  description?: string;
  license?: string;
  name?: string;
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
  if (text.includes('art')) tags.push('art');
  if (text.includes('automation')) tags.push('automation');
  if (text.includes('slack')) tags.push('slack');

  return tags.length > 0 ? tags : ['skill'];
}

function formatName(name?: string, id?: string): string {
  const source = name || id || '';
  return source.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

async function main() {
  const dataDir = path.join(__dirname, '..', 'data');
  const outputDir = path.join(__dirname, '..', 'public', 'skills');

  // Read existing aggregated skills
  const aggregatedPath = path.join(dataDir, 'aggregated-skills.json');
  if (!fs.existsSync(aggregatedPath)) {
    console.error('Error: aggregated-skills.json not found. Run npm run fetch-all-skills first.');
    process.exit(1);
  }

  const aggregatedSkills: AggregatedSkill[] = JSON.parse(fs.readFileSync(aggregatedPath, 'utf-8'));
  console.log(`Found ${aggregatedSkills.length} skills in aggregated-skills.json`);

  // Clean and create output directory
  if (fs.existsSync(outputDir)) {
    fs.rmSync(outputDir, { recursive: true });
  }
  fs.mkdirSync(outputDir, { recursive: true });

  const allMetadata: SkillMetadata[] = [];

  for (const skill of aggregatedSkills) {
    console.log(`Processing: ${skill.id}`);

    const name = formatName(skill.name, skill.id);
    const description = skill.description || `${name} skill for Claude`;
    const category = categorizeSkill(skill.id, description);
    const tags = extractTags(skill.id, description);

    // Create skill directory
    const skillDir = path.join(outputDir, skill.id);
    fs.mkdirSync(skillDir, { recursive: true });

    // Create metadata
    const metadata: SkillMetadata = {
      id: skill.id,
      name,
      description,
      source: skill.source,
      license: skill.license,
      category,
      tags,
      fileCount: skill.files.length,
    };

    // Save metadata
    fs.writeFileSync(
      path.join(skillDir, 'metadata.json'),
      JSON.stringify(metadata, null, 2)
    );

    // Save files
    const filesDir = path.join(skillDir, 'files');
    fs.mkdirSync(filesDir, { recursive: true });

    const filesList: Array<{ name: string; path: string }> = [];

    for (const file of skill.files) {
      // Create subdirectories if needed
      const filePath = path.join(filesDir, file.path);
      const fileDir = path.dirname(filePath);
      if (!fs.existsSync(fileDir)) {
        fs.mkdirSync(fileDir, { recursive: true });
      }
      fs.writeFileSync(filePath, file.content);
      filesList.push({ name: file.name, path: file.path });
    }

    // Save files list
    fs.writeFileSync(
      path.join(skillDir, 'files.json'),
      JSON.stringify(filesList, null, 2)
    );

    allMetadata.push(metadata);
  }

  // Save index
  const index = {
    updatedAt: new Date().toISOString(),
    totalSkills: allMetadata.length,
    skills: allMetadata,
  };

  fs.writeFileSync(
    path.join(outputDir, 'index.json'),
    JSON.stringify(index, null, 2)
  );

  console.log(`\n✓ Migrated ${allMetadata.length} skills to public/skills/`);

  // Summary by category
  const byCategory = allMetadata.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  console.log('\nBy category:');
  for (const [cat, count] of Object.entries(byCategory).sort((a, b) => b[1] - a[1])) {
    console.log(`  - ${cat}: ${count}`);
  }
}

main().catch(console.error);
