export type CategoryId =
  | 'documents'
  | 'presentations'
  | 'data'
  | 'coding'
  | 'design'
  | 'automation'
  | 'communication'
  | 'research';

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

export interface SkillFile {
  name: string;        // 文件名: "SKILL.md", "forms.md", "reference.md"
  content: string;     // 文件内容
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  tags: string[];
  author: string;
  repo: string;
  featured?: boolean;
  official?: boolean;
  license?: string;
  useCase: string;
  howToUse: string;
  skillMd: string;           // 简短摘要 (用于卡片预览)
  files?: SkillFile[];       // 多文件支持: SKILL.md, forms.md, reference.md 等
  platforms?: Platform[];    // 支持的平台: claude-code, claude-ai, api
}
