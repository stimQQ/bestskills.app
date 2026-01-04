/**
 * Merge fetched skills into skills.ts
 * Run: npx ts-node scripts/merge-skills.ts
 *
 * This script reads the generated-skills.json and updates the skills.ts file
 * with the multi-file content for official Anthropic skills.
 */

import * as fs from 'fs';
import * as path from 'path';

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

function escapeForTemplate(str: string): string {
  // Escape backticks and ${} for template literals
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function generateFilesArray(files: SkillFile[]): string {
  const fileStrings = files.map(file => {
    const escapedContent = escapeForTemplate(file.content);
    return `      {
        name: '${file.name}',
        content: \`${escapedContent}\`,
      }`;
  });

  return `[\n${fileStrings.join(',\n')}\n    ]`;
}

function generateSkillMdSummary(files: SkillFile[]): string {
  const skillMd = files.find(f => f.name === 'SKILL.md');
  if (!skillMd) return '';

  // Extract first heading and first paragraph as summary
  const content = skillMd.content;

  // Remove frontmatter
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '');

  // Get first heading
  const headingMatch = withoutFrontmatter.match(/^#\s+(.+)$/m);
  const heading = headingMatch ? headingMatch[1] : '';

  // Get description from frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  let description = '';
  if (frontmatterMatch) {
    const descMatch = frontmatterMatch[1].match(/description:\s*["']?([\s\S]*?)["']?\s*(?=\n\w+:|$)/);
    if (descMatch) {
      description = descMatch[1].trim().replace(/^["']|["']$/g, '').replace(/\n\s*/g, ' ');
    }
  }

  // Build summary
  let summary = `# ${heading}\n\n`;
  if (description) {
    summary += `${description.substring(0, 200)}${description.length > 200 ? '...' : ''}\n\n`;
  }

  // List additional files
  const otherFiles = files.filter(f => f.name !== 'SKILL.md');
  if (otherFiles.length > 0) {
    summary += `## Additional Files\n`;
    for (const file of otherFiles) {
      const name = file.name.replace('.md', '');
      summary += `- **${file.name}**: ${name} reference\n`;
    }
  }

  return summary;
}

async function main() {
  const generatedPath = path.join(__dirname, '..', 'data', 'generated-skills.json');

  // Check if generated file exists
  if (!fs.existsSync(generatedPath)) {
    console.error('Error: generated-skills.json not found. Run fetch-skills.ts first.');
    process.exit(1);
  }

  const fetchedSkills: FetchedSkill[] = JSON.parse(fs.readFileSync(generatedPath, 'utf-8'));

  console.log(`Loaded ${fetchedSkills.length} skills from generated-skills.json\n`);

  // Read current skills.ts
  const skillsPath = path.join(__dirname, '..', 'data', 'skills.ts');
  let skillsContent = fs.readFileSync(skillsPath, 'utf-8');

  let updatedCount = 0;

  for (const skill of fetchedSkills) {
    if (skill.files.length === 0) {
      console.log(`  ⊘ ${skill.id}: No files, skipping`);
      continue;
    }

    // Check if skill exists in skills.ts
    const skillPattern = new RegExp(`id:\\s*['"]${skill.id}['"]`);
    if (!skillPattern.test(skillsContent)) {
      console.log(`  ⊘ ${skill.id}: Not found in skills.ts, skipping`);
      continue;
    }

    // Check if skill already has files array
    const hasFilesPattern = new RegExp(
      `id:\\s*['"]${skill.id}['"][\\s\\S]*?files:\\s*\\[`,
      'm'
    );

    if (hasFilesPattern.test(skillsContent)) {
      console.log(`  ✓ ${skill.id}: Already has files array (${skill.files.length} files available)`);
      continue;
    }

    // Find the skill block and add files array
    // This is a simplified approach - for production, use AST parsing
    const skillBlockStart = skillsContent.search(new RegExp(`\\{[\\s\\S]*?id:\\s*['"]${skill.id}['"]`));
    if (skillBlockStart === -1) {
      console.log(`  ✗ ${skill.id}: Could not locate skill block`);
      continue;
    }

    // Find the skillMd field
    const skillMdPattern = new RegExp(
      `(id:\\s*['"]${skill.id}['"][\\s\\S]*?skillMd:\\s*\`)([\\s\\S]*?)(\`,\\s*\\})`
    );

    const match = skillsContent.match(skillMdPattern);
    if (match) {
      // Generate new content
      const newSkillMd = escapeForTemplate(generateSkillMdSummary(skill.files));
      const filesArray = generateFilesArray(skill.files);

      // Replace skillMd and add files
      const replacement = `${match[1]}${newSkillMd}\`,
    files: ${filesArray},
  }`;

      skillsContent = skillsContent.replace(match[0], replacement);
      updatedCount++;
      console.log(`  ✓ ${skill.id}: Updated with ${skill.files.length} files`);
    } else {
      console.log(`  ✗ ${skill.id}: Could not match skillMd pattern`);
    }
  }

  // Write updated skills.ts
  fs.writeFileSync(skillsPath, skillsContent);

  console.log(`\n✓ Updated ${updatedCount} skills in data/skills.ts`);
}

main().catch(console.error);
