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
  useCase: string;
  howToUse: string;
  skillMd: string;
}
