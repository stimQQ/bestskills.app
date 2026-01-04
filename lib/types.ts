export type CategoryId =
  | 'documents'
  | 'presentations'
  | 'data'
  | 'coding'
  | 'design'
  | 'automation'
  | 'communication'
  | 'research';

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
}
