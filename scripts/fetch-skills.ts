/**
 * Script to fetch full SKILL.md content from official repositories
 * Run with: npx ts-node scripts/fetch-skills.ts
 */

const OFFICIAL_SKILLS = [
  'pdf',
  'docx',
  'doc-coauthoring',
  'pptx',
  'theme-factory',
  'xlsx',
  'mcp-builder',
  'web-artifacts-builder',
  'webapp-testing',
  'skill-creator',
  'frontend-design',
  'algorithmic-art',
  'canvas-design',
  'brand-guidelines',
  'internal-comms',
  'slack-gif-creator',
];

const BASE_URL = 'https://raw.githubusercontent.com/anthropics/skills/main/skills';

async function fetchSkillContent(skillId: string): Promise<{
  skillMd: string;
  references: Array<{ name: string; url: string }>;
}> {
  const skillUrl = `${BASE_URL}/${skillId}/SKILL.md`;

  try {
    const response = await fetch(skillUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${skillId}: ${response.status}`);
    }
    const content = await response.text();

    // Check for reference files mentioned in the content
    const references: Array<{ name: string; url: string }> = [];
    const refMatches = content.match(/(?:see|read|follow)\s+(\w+\.md)/gi);
    if (refMatches) {
      const uniqueRefs = [...new Set(refMatches.map(m => m.match(/(\w+\.md)/i)?.[1]).filter(Boolean))];
      for (const ref of uniqueRefs) {
        if (ref && ref !== 'SKILL.md') {
          references.push({
            name: ref.replace('.md', ''),
            url: `${BASE_URL}/${skillId}/${ref}`,
          });
        }
      }
    }

    return { skillMd: content, references };
  } catch (error) {
    console.error(`Error fetching ${skillId}:`, error);
    return { skillMd: '', references: [] };
  }
}

async function main() {
  console.log('Fetching official skill contents...\n');

  for (const skillId of OFFICIAL_SKILLS) {
    console.log(`Fetching: ${skillId}`);
    const { skillMd, references } = await fetchSkillContent(skillId);

    if (skillMd) {
      console.log(`  ✓ ${skillMd.length} chars, ${references.length} references`);

      // Output JSON format for easy copy-paste
      console.log(`  References: ${references.map(r => r.name).join(', ') || 'none'}`);
    } else {
      console.log(`  ✗ Failed`);
    }
  }
}

main();
