/**
 * Fallback keyword categorization for everyday-user skills. The audience review
 * (data/skill-review.json) normally assigns the category; this is used only when
 * a reviewed skill has none.
 *
 * Keep the ids in sync with data/categories.ts and lib/types.ts.
 */

export interface SkillSignals {
  name: string;
  description: string;
  path: string;
  repo: string;
  repoDescription: string;
  topics: string[];
}

type Rule = [pattern: RegExp, weight: number];

// Order matters only for ties: earlier categories win.
const RULES: Record<string, Rule[]> = {
  video: [[/\b(videos?|short videos?|shorts|reels|tiktok|douyin|youtube|vlogs?|scripts? for video|editing footage|subtitles?|captions?|podcasts?|music|songs?|audio|voice ?overs?|narration|animation)\b|短视频|视频|抖音|剪辑|配音|字幕|播客/, 3]],
  design: [[/\b(design|posters?|covers?|thumbnails?|logos?|banners?|flyers?|infographics?|brand(ing)?|layouts?|typography|color palettes?|illustrations?|diagrams?|ui|ux|websites?|landing pages?)\b|封面|海报|设计|排版/, 3]],
  image: [[/\b(images?|photos?|pictures?|image generation|text-to-image|midjourney|stable diffusion|dall-?e|gpt image|nano banana|portraits?|avatars?|photo editing|retouch|comics?|manga|art|drawings?)\b|图片|绘画|插画|漫画|生图/, 3]],
  writing: [[/\b(writ(e|ing|er)|articles?|blogs?|essays?|copywriting|copy|stor(y|ies)|novels?|fiction|poe(m|try)|editing|proofread(ing)?|grammar|humaniz(e|er)|ai-generated|tone|translat(e|ion|or)|headlines?)\b|写作|文章|文案|润色|翻译|小说/, 3]],
  social: [[/\b(social media|xiaohongshu|rednote|twitter|tweets?|threads|linkedin|instagram|facebook|newsletters?|wechat|marketing|seo|ads?|advertising|campaigns?|growth|audience|followers|content calendar|launch)\b|小红书|公众号|营销|推广/, 3]],
  office: [[/\b(pptx?|powerpoint|slides?|slide decks?|presentations?|docx|word documents?|excel|xlsx|spreadsheets?|pdfs?|reports?|meeting notes|minutes|emails?|forms?|invoices?)\b|演示|表格|文档/, 3]],
  learning: [[/\b(research|papers?|academic|literature|citations?|study|studying|learn(ing)?|tutor(ing)?|courses?|exams?|flashcards?|notes?|summar(y|ize|ies)|books?|reading|knowledge|explain)\b|学习|论文|研究|笔记/, 3]],
  life: [[/\b(resumes?|cv|jobs?|job search|interviews?|careers?|finance|budget(ing)?|invest(ing|ment)?|stocks?|travel|trips?|recipes?|cooking|health|fitness|diet|habits?|productivity|planning|calendar|personal|life|relationships?)\b|简历|求职|理财|旅行|健康|生活/, 3]],
};

export const CATEGORY_IDS = Object.keys(RULES);

function score(text: string, rules: Rule[]): number {
  let total = 0;
  for (const [pattern, weight] of rules) {
    const matches = text.match(new RegExp(pattern.source, 'g'));
    if (matches) total += weight * Math.min(matches.length, 3);
  }
  return total;
}

export function categorizeSkill(signals: SkillSignals): string {
  const own = `${signals.name} ${signals.path.replace(/[/_-]+/g, ' ')}`.toLowerCase();
  const description = signals.description.toLowerCase();
  const context = `${signals.repoDescription} ${signals.topics.join(' ')}`.toLowerCase();

  let best = 'writing';
  let bestScore = 0;
  for (const [category, rules] of Object.entries(RULES)) {
    const total = score(own, rules) * 3 + score(description, rules) * 2 + score(context, rules) * 0.5;
    if (total > bestScore) {
      best = category;
      bestScore = total;
    }
  }
  return best;
}
