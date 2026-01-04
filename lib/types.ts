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

export interface SkillReference {
  name: string;
  description: string;
  content: string;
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
  fullSkillMd?: string;      // 完整 SKILL.md 内容
  references?: SkillReference[]; // 额外参考文档 (forms.md, reference.md 等)
}
