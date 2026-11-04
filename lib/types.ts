// Keep in sync with data/categories.ts and scripts/lib/categorize.ts
export type CategoryId =
  | 'writing'
  | 'design'
  | 'image'
  | 'video'
  | 'social'
  | 'office'
  | 'learning'
  | 'life';

export type Platform = 'claude-code' | 'claude-ai' | 'api';

export const PLATFORM_INFO: Record<Platform, { name: string; description: string }> = {
  'claude-code': {
    name: 'Claude Code',
    description: 'CLI tool for coding assistance',
  },
  'claude-ai': {
    name: 'claude.ai',
    description: 'Web-based Claude interface',
  },
  'api': {
    name: 'API',
    description: 'Anthropic API integration',
  },
};

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
  color: string;
}

/** Long-form, human-written explanation of a skill (data/intros/<id>.json). */
export interface SkillIntro {
  tagline: string;          // one plain-language sentence for cards and meta descriptions
  overview: string[];       // 2-3 paragraphs: what it is, the problem it solves, what you get
  capabilities: string[];   // what it can do
  useCases: string[];       // concrete situations where it helps
  howItWorks: string[];     // the steps the agent follows when the skill runs
  requirements: string[];   // tools, accounts or API keys needed (empty if none)
  examplePrompts: string[]; // things a user can type to trigger it
  tags: string[];
}

/** Where the skill lives on GitHub, used to build install commands. */
export interface SkillInstall {
  source: string;   // owner/repo
  branch: string;
  path: string;     // folder inside the repo ('' = repo root)
  dirName: string;  // folder name to install as
  plugin?: { marketplace: string; plugin: string }; // Claude Code plugin that ships it
}

export interface Skill {
  id: string;
  name: string;
  description: string;      // the author's own one-line description (SKILL.md frontmatter)
  category: CategoryId;
  tags: string[];
  author: string;
  repo: string;             // repository URL
  githubUrl: string;        // skill folder URL
  skillMdUrl: string;       // SKILL.md URL
  stars: number;            // GitHub stars of the source repository
  license?: string;
  official?: boolean;
  repoDescription: string;
  fileCount: number;
  install: SkillInstall;
  intro: SkillIntro;
}
