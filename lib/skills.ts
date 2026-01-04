import { skills } from '@/data/skills';
import { categories } from '@/data/categories';
import { Skill, Category, CategoryId } from '@/lib/types';

export async function getAllSkills(): Promise<Skill[]> {
  return skills;
}

export async function getSkillById(id: string): Promise<Skill | null> {
  return skills.find((skill) => skill.id === id) || null;
}

export async function getSkillsByCategory(categoryId: CategoryId): Promise<Skill[]> {
  return skills.filter((skill) => skill.category === categoryId);
}

export async function getFeaturedSkills(): Promise<Skill[]> {
  return skills.filter((skill) => skill.featured);
}

export async function getAllCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryById(id: string): Promise<Category | null> {
  return categories.find((category) => category.id === id) || null;
}

export async function getRelatedSkills(skill: Skill, limit = 3): Promise<Skill[]> {
  return skills
    .filter((s) => s.id !== skill.id && s.category === skill.category)
    .slice(0, limit);
}

export async function getSkillCount(): Promise<number> {
  return skills.length;
}

export async function getCategoryCount(): Promise<number> {
  return categories.length;
}

export function getSkillCountByCategory(categoryId: CategoryId): number {
  return skills.filter((skill) => skill.category === categoryId).length;
}
