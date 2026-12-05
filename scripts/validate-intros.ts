/**
 * Check data/intros/<id>.json (and optionally translated intros-{zh,ja,ko}) for every skill in data/skills-catalog.json.
 * Run: pnpm validate-intros [--lang=en|zh|ja|ko|all] [id ...]
 */

import * as fs from 'node:fs';
import * as path from 'node:path';

const ROOT = path.join(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'skills-catalog.json'), 'utf-8')) as {
  skills: Array<{ id: string }>;
};

const argv = process.argv.slice(2);
const langArg = argv.find((a) => a.startsWith('--lang='))?.split('=')[1] ?? 'en';
const only = argv.filter((a) => !a.startsWith('--'));
const ids = only.length ? only : catalog.skills.map((s) => s.id);

const langs = langArg === 'all' ? ['en', 'zh', 'ja', 'ko'] : [langArg];

const HYPE = /\b(revolutionary|supercharge|unlock|game-?changer|seamless(ly)?|effortless(ly)?|cutting-edge)\b/i;
const SCRIPT_RE: Record<string, RegExp> = {
  zh: /[\u4e00-\u9fff]/,
  ja: /[\u3040-\u30ff\u4e00-\u9fff]/,
  ko: /[\uac00-\ud7af]/,
};

function checkList(errors: string[], name: string, value: unknown, min: number, max: number, maxWords?: number) {
  if (!Array.isArray(value) || value.some((v) => typeof v !== 'string' || !v.trim())) {
    errors.push(`${name} must be an array of non-empty strings`);
    return;
  }
  if (value.length < min || value.length > max) errors.push(`${name} has ${value.length} items (expected ${min}-${max})`);
  if (maxWords) {
    for (const item of value) {
      const words = item.split(/\s+/).length;
      if (words > maxWords) errors.push(`${name} item has ${words} words (max ${maxWords}): "${item.slice(0, 60)}..."`);
    }
  }
}

let totalFailed = 0;

for (const lang of langs) {
  const dir = lang === 'en' ? path.join(ROOT, 'data', 'intros') : path.join(ROOT, 'data', `intros-${lang}`);
  let failed = 0;

  for (const id of ids) {
    const file = path.join(dir, `${id}.json`);
    const errors: string[] = [];

    if (!fs.existsSync(file)) {
      errors.push('missing');
    } else {
      let intro: Record<string, unknown> = {};
      try {
        intro = JSON.parse(fs.readFileSync(file, 'utf-8'));
      } catch (error) {
        errors.push(`invalid JSON: ${(error as Error).message}`);
      }

      const allowed = ['tagline', 'overview', 'capabilities', 'useCases', 'howItWorks', 'requirements', 'examplePrompts', 'tags'];
      for (const key of Object.keys(intro)) if (!allowed.includes(key)) errors.push(`unexpected field "${key}"`);

      const tagline = intro.tagline;
      if (typeof tagline !== 'string' || !tagline.trim()) errors.push('tagline must be a non-empty string');
      else if (lang === 'en') {
        if (tagline.length < 60 || tagline.length > 170) errors.push(`tagline is ${tagline.length} chars (expected 80-150)`);
        if (/^this skill/i.test(tagline)) errors.push('tagline starts with "This skill"');
      } else if (SCRIPT_RE[lang] && !SCRIPT_RE[lang].test(tagline)) {
        errors.push(`tagline missing ${lang} script`);
      }

      checkList(errors, 'overview', intro.overview, 2, 3);
      if (lang === 'en' && Array.isArray(intro.overview)) {
        for (const p of intro.overview as string[]) {
          const words = p.split(/\s+/).length;
          if (words < 30 || words > 140) errors.push(`overview paragraph has ${words} words (expected 50-110)`);
        }
      }
      checkList(errors, 'capabilities', intro.capabilities, 4, 7, lang === 'en' ? 30 : undefined);
      checkList(errors, 'useCases', intro.useCases, 3, 5);
      checkList(errors, 'howItWorks', intro.howItWorks, 3, 6);
      checkList(errors, 'requirements', intro.requirements, 0, 8);
      checkList(errors, 'examplePrompts', intro.examplePrompts, 3, 4);
      checkList(errors, 'tags', intro.tags, 3, 5);

      const text = JSON.stringify(intro);
      if (lang === 'en' && HYPE.test(text)) errors.push(`hype word: "${text.match(HYPE)![0]}"`);
      if (/SKILL\.md|frontmatter/i.test(text)) errors.push('mentions SKILL.md/frontmatter');
      if (/\*\*|^#+ |\]\(/m.test(text)) errors.push('contains markdown');
    }

    if (errors.length) {
      failed++;
      console.log(`✗ [${lang}] ${id}\n  - ${errors.join('\n  - ')}`);
    }
  }

  totalFailed += failed;
  console.log(`[${lang}] ${ids.length - failed}/${ids.length} intros OK`);
}

process.exit(totalFailed ? 1 : 0);
