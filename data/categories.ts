import { Category } from '@/lib/types';

// Keep ids in sync with lib/types.ts and scripts/lib/categorize.ts
export const categories: Category[] = [
  {
    id: 'writing',
    name: 'Writing & Editing',
    description: 'Articles, copywriting, storytelling, editing and translation',
    icon: '✍️',
    color: 'yellow',
  },
  {
    id: 'design',
    name: 'Design & Covers',
    description: 'Posters, covers, thumbnails, slides visuals, diagrams and branding',
    icon: '🎨',
    color: 'pink',
  },
  {
    id: 'image',
    name: 'AI Images & Photos',
    description: 'Image generation prompts, illustration, comics and photo editing',
    icon: '🖼️',
    color: 'violet',
  },
  {
    id: 'video',
    name: 'Video & Audio',
    description: 'Short videos, scripts, editing, subtitles, podcasts and music',
    icon: '🎬',
    color: 'orange',
  },
  {
    id: 'social',
    name: 'Social Media & Marketing',
    description: 'Posts for social platforms, newsletters, SEO and growth',
    icon: '📣',
    color: 'red',
  },
  {
    id: 'office',
    name: 'Office & Documents',
    description: 'PowerPoint, Word, Excel, PDF and everyday office work',
    icon: '📝',
    color: 'blue',
  },
  {
    id: 'learning',
    name: 'Research & Learning',
    description: 'Research, academic writing, studying, notes and summaries',
    icon: '📚',
    color: 'indigo',
  },
  {
    id: 'life',
    name: 'Productivity & Life',
    description: 'Job search, personal finance, planning, travel and health',
    icon: '🌱',
    color: 'green',
  },
];
