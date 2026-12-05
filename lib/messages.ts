import type { Locale } from './i18n';
import type { CategoryId } from './types';

export interface SiteMessages {
  meta: {
    siteTitle: string;
    siteDescription: string;
    siteKeywords: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    categories: string;
    skills: string;
    gettingStarted: string;
    docs: string;
    github: string;
    languageLabel: string;
    menuLabel: string;
  };
  footer: {
    githubRepo: string;
    officialSkillsRepo: string;
    claudeDocs: string;
    llmsIndex: string;
    notAffiliated: string;
  };
  categories: Record<CategoryId, { name: string; description: string }>;
  home: {
    h1: string;
    mostPopularTab: string;
    tablistLabel: string;
    browseAll: (categoryName: string) => string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    howItWorksSteps: Array<{ title: string; body: string }>;
    readFullGuide: string;
  };
  guide: {
    whatIsTitle: string;
    whatIsBody: string;
    whyTitle: string;
    whyLead: string;
    painPoints: Array<{ title: string; body: string }>;
    howWePickTitle: string;
    howWePickLead: string;
    pickingSteps: Array<{ title: string; body: string }>;
    lastUpdated: (formattedDate: string) => string;
    notForTitle: string;
    notFor: Array<{ title: string; body: string }>;
    faqTitle: string;
    faq: Array<{ question: string; answer: string }>;
  };
  categoryPage: {
    home: string;
    notFoundTitle: string;
    metaTitle: (categoryName: string) => string;
    metaDescription: (categoryName: string, categoryDescription: string, count: number) => string;
    countSubtitle: (count: number, minStars: number) => string;
    empty: string;
    otherCategories: string;
  };
  skillList: {
    searchPlaceholder: (count: number) => string;
    countLabel: (count: number) => string;
    sortLabel: string;
    sortStars: string;
    sortName: string;
    noMatch: (query: string) => string;
    showMore: (remaining: number) => string;
  };
  skillPage: {
    home: string;
    notFoundTitle: string;
    metaTitle: (skillName: string) => string;
    official: string;
    byAuthor: (author: string) => string;
    whatItIs: string;
    whatItCanDo: string;
    whenToUse: string;
    howItWorks: string;
    tryAsking: string;
    howToInstall: string;
    whatYouNeed: string;
    nothingExtra: string;
    source: string;
    repository: string;
    stars: string;
    license: string;
    seeRepository: string;
    files: string;
    readSkillMd: string;
    moreInCategory: (categoryName: string) => string;
  };
  install: {
    terminal: string;
    copy: string;
    copied: string;
    cliTitle: string;
    cliNoteBefore: string;
    cliNoteAfter: string;
    pluginTitle: string;
    pluginNote: string;
    manualTitle: string;
    manualNoteBefore: string;
    manualNoteAfter: string;
    thenAsk: string;
  };
  gettingStarted: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    subtitle: string;
    whatAreTitle: string;
    features: Array<{ icon: string; title: string; description: string }>;
    platformsTitle: string;
    platforms: Array<{ name: string; description: string; features: string[]; link: string; learnMore: string }>;
    guidesTitle: string;
    cliGuideTitle: string;
    cliSteps: Array<{ title: string; body: string; code?: string; label?: string }>;
    pluginGuideTitle: string;
    pluginSteps: Array<{ title: string; body: string; code?: string }>;
    manualGuideTitle: string;
    manualSteps: Array<{ title: string; body: string; code?: string; label?: string }>;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
}

const en: SiteMessages = {
  meta: {
    siteTitle: 'BestSkills - 1,000 Curated AI Agent Skills for Creators',
    siteDescription:
      '1,000 hand-reviewed AI agent skills for writing, design, covers, short video, social media, research and office work, picked from popular GitHub repos. Plain-language guides and one-line install commands for Claude Code, Codex and Cursor.',
    siteKeywords:
      'ai agent skills, claude skills, codex skills, cursor skills, skills for creators, writing skills, design skills, short video ai, ppt ai skill, SKILL.md',
    ogTitle: 'BestSkills - 1,000 Curated AI Agent Skills for Creators',
    ogDescription:
      '1,000 hand-reviewed AI agent skills for writing, design, video, social media, learning and office work, explained in plain language.',
  },
  nav: {
    categories: 'Categories',
    skills: 'Skills',
    gettingStarted: 'Getting Started',
    docs: 'Docs',
    github: 'GitHub',
    languageLabel: 'Language',
    menuLabel: 'Toggle menu',
  },
  footer: {
    githubRepo: 'GitHub',
    officialSkillsRepo: 'Anthropic Skills',
    claudeDocs: 'Claude Docs',
    llmsIndex: 'llms.txt',
    notAffiliated: 'Independent directory · Not affiliated with Anthropic',
  },
  categories: {
    writing: {
      name: 'Writing & Editing',
      description: 'Articles, copywriting, storytelling, editing and translation',
    },
    design: {
      name: 'Design & Covers',
      description: 'Posters, covers, thumbnails, slides visuals, diagrams and branding',
    },
    image: {
      name: 'AI Images & Photos',
      description: 'Image generation prompts, illustration, comics and photo editing',
    },
    video: {
      name: 'Video & Audio',
      description: 'Short videos, scripts, editing, subtitles, podcasts and music',
    },
    social: {
      name: 'Social Media & Marketing',
      description: 'Posts for social platforms, newsletters, SEO and growth',
    },
    office: {
      name: 'Office & Documents',
      description: 'PowerPoint, Word, Excel, PDF and everyday office work',
    },
    learning: {
      name: 'Research & Learning',
      description: 'Research, academic writing, studying, notes and summaries',
    },
    life: {
      name: 'Productivity & Life',
      description: 'Job search, personal finance, planning, travel and health',
    },
  },
  home: {
    h1: '1,000 Curated Skills for Creators',
    mostPopularTab: 'Most Popular',
    tablistLabel: 'Skill categories',
    browseAll: (name) => `Browse all ${name} skills →`,
    howItWorksTitle: 'How it Works',
    howItWorksSubtitle: 'Get started with Agent Skills in 4 simple steps',
    howItWorksSteps: [
      { title: 'Browse', body: 'Find a skill by category, ranked by GitHub stars' },
      { title: 'Read', body: 'See what it does, when to use it and what you need' },
      { title: 'Install', body: "Copy one command to install it from the author's GitHub" },
      { title: 'Use', body: 'Ask your AI agent in plain language and it applies the skill' },
    ],
    readFullGuide: 'Read the full guide',
  },
  guide: {
    whatIsTitle: 'What is BestSkills?',
    whatIsBody:
      'BestSkills is a curated directory of 1,000 AI agent skills for writers, designers, video makers and other creators. A skill is a small package of instructions, and sometimes scripts, that teaches an AI agent such as Claude Code, Codex or Cursor to do one job well: design an article cover, strip AI-sounding phrases from a draft, add subtitles to a video or build a slide deck. Every skill here comes with a plain-English explanation and a one-line install command.',
    whyTitle: 'Why is it hard to find a good skill on GitHub?',
    whyLead: 'Skills are easy to publish and hard to judge, so the useful ones are buried under everything else.',
    painPoints: [
      {
        title: 'Millions of uploads, no filter',
        body: 'GitHub code search returns more than 7 million files named SKILL.md, the file every skill is built around. Anyone can publish one, so the same popular skill shows up again and again next to tests, half-finished experiments and personal notes.',
      },
      {
        title: 'Hard to tell real from fake, good from bad',
        body: "Copies get re-uploaded under new names, repackaged for other tools or bundled by the hundred into mirror repositories. Descriptions are written as instructions for the AI, not for you, and a repository's star count says little about the one skill inside it you need.",
      },
      {
        title: 'Installing takes real effort',
        body: 'A skill usually sits several folders deep inside a bigger repository. You have to find the right folder, copy it to the place your AI tool reads from, and often only then learn that it needs Python, ffmpeg or an API key.',
      },
      {
        title: 'Trial and error eats your time',
        body: "Without a plain description, the only way to judge a skill is to install it, try it and start over when it doesn't fit. Every failed try is time taken from the work you wanted to do.",
      },
    ],
    howWePickTitle: 'How we picked 1,000 skills from tens of thousands',
    howWePickLead:
      'Stars, originality and audience narrow millions of uploads down to a list of proven skills worth installing.',
    pickingSteps: [
      {
        title: 'Start where people vote with stars',
        body: 'We only look at skills in GitHub repositories with 100 or more stars. That still leaves tens of thousands: the 3,937 most-starred skill repositories alone hold 42,660 distinct skills.',
      },
      {
        title: 'Keep the original, drop the copies',
        body: 'When the same skill appears in several places, we keep the original and remove forks, ports for other tools and repackaged bundles.',
      },
      {
        title: 'Only skills for creators',
        body: 'Coding, DevOps and company-internal skills are left out. What stays helps with writing, design, images, video, social media, office documents, learning and everyday life.',
      },
      {
        title: 'Read and explain every one',
        body: 'Each skill gets a clear, plain-language page: what it does, when to use it, what you need before installing and prompts to try, plus the install command.',
      },
    ],
    lastUpdated: (d) => `List last updated ${d}.`,
    notForTitle: 'Who BestSkills is not for',
    notFor: [
      {
        title: 'Developers looking for coding skills',
        body: 'Skills for writing, testing or deploying code are left out on purpose. GitHub search and developer-focused skill directories cover them better.',
      },
      {
        title: "People who don't use an AI agent",
        body: 'A skill runs inside an agent such as Claude Code, Codex or Cursor. Without one, there is nothing to install it into.',
      },
      {
        title: 'Anyone who needs official support',
        body: "Skills are written by independent authors. BestSkills explains them but doesn't maintain them, so questions and bug reports go to the author's GitHub page.",
      },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        question: 'What is an AI agent skill?',
        answer:
          'An AI agent skill is a folder of instructions, sometimes with scripts and templates, that teaches an agent how to do one specific task. The agent loads it on its own when your request matches, so you ask in plain language instead of pasting a long prompt every time.',
      },
      {
        question: 'How do I install a skill from BestSkills?',
        answer:
          "Copy the command on the skill's page and run it in a terminal. It uses the open-source skills CLI, which needs Node.js, and copies the skill into the folder your AI agent reads from. When the author offers a Claude Code plugin, the page shows that command too, along with manual steps.",
      },
      {
        question: 'Do I need to know how to code to use these skills?',
        answer:
          'No. After the one-time install you talk to your agent normally, for example "make a cover for this article". Some skills run scripts in the background and need programs such as Python or ffmpeg; each skill\'s page lists them under What you need.',
      },
      {
        question: 'Are the skills free?',
        answer:
          "Every skill listed here is published on GitHub and free to download. Some call paid services, such as an image-generation or text-to-speech API, and you pay that provider directly. Each skill's page lists those requirements before you install.",
      },
      {
        question: 'Which AI tools can use these skills?',
        answer:
          'AI agents that support the skills format, including Claude Code, Codex, Cursor and OpenCode. A skill is not a standalone app: it adds know-how to an agent you already use.',
      },
      {
        question: 'How is BestSkills different from searching GitHub?',
        answer:
          'GitHub shows every upload; BestSkills shows a curated shortlist. We keep only standalone skills from popular repositories, remove copies, leave out developer tools and explain each skill clearly before you install it.',
      },
    ],
  },
  categoryPage: {
    home: 'Home',
    notFoundTitle: 'Category Not Found - BestSkills',
    metaTitle: (name) => `${name} AI Agent Skills - BestSkills`,
    metaDescription: (name, desc, count) =>
      `Browse ${count} curated ${name.toLowerCase()} AI agent skills: ${desc.toLowerCase()}. Hand-reviewed from popular GitHub repositories, ranked by stars.`,
    countSubtitle: (count, minStars) =>
      `${count} skills from GitHub repos with ${minStars}+ stars, ranked by stars`,
    empty: 'No skills in this category yet.',
    otherCategories: 'Other Categories',
  },
  skillList: {
    searchPlaceholder: (count) => `Search ${count} skills...`,
    countLabel: (count) => `${count} skill${count !== 1 ? 's' : ''}`,
    sortLabel: 'Sort skills',
    sortStars: 'Most stars',
    sortName: 'Name (A–Z)',
    noMatch: (q) => `No skills match "${q}".`,
    showMore: (left) => `Show more (${left} left)`,
  },
  skillPage: {
    home: 'Home',
    notFoundTitle: 'Skill Not Found - BestSkills',
    metaTitle: (name) =>
      /skill/i.test(name)
        ? `${name} — AI Agent Guide & Install | BestSkills`
        : `${name} AI Agent Skill — Guide & Install | BestSkills`,
    official: 'Official',
    byAuthor: (a) => `by ${a}`,
    whatItIs: 'What it is',
    whatItCanDo: 'What it can do',
    whenToUse: 'When to use it',
    howItWorks: 'How it works',
    tryAsking: 'Try asking',
    howToInstall: 'How to install',
    whatYouNeed: 'What you need',
    nothingExtra: 'Nothing beyond an AI agent that supports skills.',
    source: 'Source',
    repository: 'Repository',
    stars: 'Stars',
    license: 'License',
    seeRepository: 'See repository',
    files: 'Files',
    readSkillMd: 'Read SKILL.md on GitHub',
    moreInCategory: (name) => `More ${name} skills`,
  },
  install: {
    terminal: 'Terminal',
    copy: 'Copy',
    copied: 'Copied',
    cliTitle: 'Install with the skills CLI (recommended)',
    cliNoteBefore:
      'Works with Claude Code, Codex, Cursor, OpenCode and other agents, and asks which ones to install to. Needs Node.js 22.20+. Add',
    cliNoteAfter: 'to make it available in every project.',
    pluginTitle: 'Install as a Claude Code plugin',
    pluginNote: 'Run these inside Claude Code. The plugin may bundle related skills from the same author.',
    manualTitle: 'Install manually',
    manualNoteBefore: "Copies the skill folder into Claude Code's personal skills directory. For claude.ai, zip the",
    manualNoteAfter: 'folder and upload it in the Skills section of Settings.',
    thenAsk: 'Then just ask in plain language, for example:',
  },
  gettingStarted: {
    metaTitle: 'Getting Started - How to Install AI Agent Skills | BestSkills',
    metaDescription:
      'Step-by-step guide to installing and using AI Agent Skills in Claude Code, Codex, Cursor, OpenCode and claude.ai with one command.',
    h1: 'Getting Started with Agent Skills',
    subtitle:
      'Agent Skills teach AI assistants like Claude Code, Codex and Cursor how to handle specialized creative tasks. Install any skill in one line and trigger it in plain language.',
    whatAreTitle: 'What are Agent Skills?',
    features: [
      {
        icon: '📦',
        title: 'Modular Capabilities',
        description:
          'Each skill packages instructions, templates and optional helper scripts that your agent loads automatically when your prompt matches.',
      },
      {
        icon: '🔄',
        title: 'Reusable Know-How',
        description:
          'Install once and reuse across sessions without pasting long prompts or repeating formatting rules every time.',
      },
      {
        icon: '🧩',
        title: 'Works Across Agents',
        description:
          'The open skills folder format works in Claude Code, Codex, Cursor, OpenCode and claude.ai.',
      },
    ],
    platformsTitle: 'Supported Agents',
    platforms: [
      {
        name: 'Claude Code',
        description: "Anthropic's terminal agent. Supports one-line skills CLI install, plugins and local folders.",
        features: ['npx skills add support', 'Native /plugin install', 'Global (~/.claude/skills) or per-project'],
        link: 'https://docs.anthropic.com/en/docs/claude-code/overview',
        learnMore: 'Learn more →',
      },
      {
        name: 'Codex, Cursor & OpenCode',
        description: 'Popular AI coding and workflow agents that read the same open SKILL.md folder convention.',
        features: ['Shared open skills format', 'Interactive skills CLI installer', 'Automatic prompt matching'],
        link: 'https://github.com/vercel-labs/skills',
        learnMore: 'Learn more →',
      },
      {
        name: 'claude.ai',
        description: 'Web-based Claude interface. Upload any skill folder as a ZIP file inside Settings.',
        features: ['ZIP file upload in Settings', 'Pro / Max / Team / Enterprise', 'Personal skill library'],
        link: 'https://claude.ai',
        learnMore: 'Learn more →',
      },
    ],
    guidesTitle: 'Installation Guides',
    cliGuideTitle: '1. Install with the skills CLI (Recommended)',
    cliSteps: [
      {
        title: 'Pick a skill on BestSkills',
        body: 'Open any skill page and check the "What you need" card in the sidebar for optional tools like Python, FFmpeg or API keys.',
      },
      {
        title: 'Run the one-line install command',
        body: 'Paste the command from the skill page into your terminal (requires Node.js 22.20+). The CLI lets you choose which agent(s) to install to.',
        label: 'Terminal',
        code: 'npx skills add https://github.com/<owner>/<repo>/tree/<branch>/<skill-path>',
      },
      {
        title: 'Ask in plain language',
        body: 'Start a normal chat in Claude Code, Codex or Cursor and describe your task—for example, try one of the prompts listed on the skill page.',
      },
    ],
    pluginGuideTitle: '2. Install as a Claude Code plugin (When available)',
    pluginSteps: [
      {
        title: 'Add the author marketplace inside Claude Code',
        body: 'Some repositories publish a Claude Code plugin manifest. Run the commands shown on the skill page directly inside Claude Code:',
        code: '/plugin marketplace add <owner>/<repo>\n/plugin install <plugin-name>@<marketplace>',
      },
    ],
    manualGuideTitle: '3. Install manually or upload to claude.ai',
    manualSteps: [
      {
        title: 'Copy the skill folder locally',
        body: 'Clone the repository and copy the skill folder into your personal or project skills directory:',
        label: 'Global (all projects) / Project-specific',
        code: '~/.claude/skills/<skill-name>/\n.claude/skills/<skill-name>/',
      },
      {
        title: 'Or upload a ZIP to claude.ai',
        body: 'Compress the skill folder into a .zip archive and upload it under Settings → Features → Skills on claude.ai.',
      },
    ],
    ctaTitle: 'Ready to get started?',
    ctaSubtitle: 'Explore 1,000 hand-reviewed skills across writing, design, images, video, social media, office work, learning and life.',
    ctaButton: 'Browse 1,000 Skills',
  },
};

const zh: SiteMessages = {
  meta: {
    siteTitle: 'BestSkills - 面向创作者的 1,000 个精选 AI Agent 技能',
    siteDescription:
      '从高星 GitHub 仓库人工精选 1,000 个面向普通创作者的 AI Agent 技能，涵盖写作、封面设计、AI 绘画、短视频、社媒营销、办公文档、学术研究与个人效率。提供通俗中文说明与一行安装命令，支持 Claude Code、Codex 和 Cursor。',
    siteKeywords:
      'AI 技能, AI Agent Skills, Claude Skills, Codex Skills, Cursor Skills, 创作者 AI 工具, 写作技能, 封面设计, 短视频脚本, 小红书 AI, PPT 技能, SKILL.md',
    ogTitle: 'BestSkills - 1,000 个面向创作者的精选 AI Agent 技能',
    ogDescription:
      '覆盖写作、设计、图像、视频、社媒、办公、学习与生活的 1,000 个精选 AI 技能，通俗说明 + 一键安装命令。',
  },
  nav: {
    categories: '分类',
    skills: '技能列表',
    gettingStarted: '使用指南',
    docs: '官方文档',
    github: 'GitHub',
    languageLabel: '切换语言',
    menuLabel: '展开菜单',
  },
  footer: {
    githubRepo: 'GitHub 仓库',
    officialSkillsRepo: 'Anthropic 官方技能库',
    claudeDocs: 'Claude 文档',
    llmsIndex: 'llms.txt',
    notAffiliated: '独立精选目录 · 与 Anthropic 无隶属关系',
  },
  categories: {
    writing: {
      name: '写作与润色',
      description: '文章撰写、文案创作、故事小说、去 AI 味润色与翻译',
    },
    design: {
      name: '设计与封面',
      description: '海报、文章封面、视频缩略图、信息图、架构图与品牌视觉',
    },
    image: {
      name: 'AI 绘图与修图',
      description: '生图提示词、插画绘本、漫画分镜、头像与图片编辑',
    },
    video: {
      name: '视频与音频',
      description: '短视频制作、脚本分镜、剪辑字幕、播客配音与音乐',
    },
    social: {
      name: '社媒与营销',
      description: '小红书、公众号、X/LinkedIn 帖文、Newsletter、SEO 与增长',
    },
    office: {
      name: '办公与文档',
      description: 'PPT 演示文稿、Word、Excel、PDF 处理与日常办公',
    },
    learning: {
      name: '研究与学习',
      description: '深度调研、学术论文写作、文献阅读、辅导笔记与总结',
    },
    life: {
      name: '效率与生活',
      description: '求职简历、面试准备、个人理财、旅行规划、健康与习惯',
    },
  },
  home: {
    h1: '面向创作者的 1,000 个精选技能',
    mostPopularTab: '最受欢迎',
    tablistLabel: '技能分类',
    browseAll: (name) => `浏览全部「${name}」技能 →`,
    howItWorksTitle: '如何使用',
    howItWorksSubtitle: '只需 4 步，把精选 Agent 技能装进你的 AI 助手',
    howItWorksSteps: [
      { title: '按类浏览', body: '按创作场景挑选技能，按 GitHub 星标排序' },
      { title: '看懂再装', body: '先了解能做什么、适用场景和前置依赖，不再盲试' },
      { title: '一行安装', body: '复制一行命令，直接从原作者 GitHub 安装到本地' },
      { title: '自然对话', body: '用日常语言直接向 AI 提需求，它会自动调用对应技能' },
    ],
    readFullGuide: '阅读完整安装指南',
  },
  guide: {
    whatIsTitle: '什么是 BestSkills？',
    whatIsBody:
      'BestSkills 是一个面向写作者、设计师、视频创作者、学生和职场人的 AI Agent 技能精选目录，共收录 1,000 个经过逐一审阅的实用技能。每个技能都是一个包含工作流说明（有时附带模板或脚本）的小工具包，能教会 Claude Code、Codex、Cursor 等 AI 助手把一件具体事情做好——比如设计文章封面、去除稿件里的 AI 腔、给视频加字幕或制作专业幻灯片。这里每个技能都配有通俗易懂的介绍和一行安装命令。',
    whyTitle: '为什么在 GitHub 上很难找到好用的技能？',
    whyLead: '发技能门槛极低、质量参差不齐，真正实用的好工具往往淹没在海量仓库里。',
    painPoints: [
      {
        title: '数百万份上传，几乎没有筛选',
        body: 'GitHub 代码搜索能搜出超过 700 万份 SKILL.md 文件。人人都能上传，导致同一个热门技能被反复搬运，夹杂在大量测试文件、半成品实验和个人笔记中间。',
      },
      {
        title: '真假难辨、好坏难分',
        body: '许多技能被改名重传、转制成其他工具版本，或者成百上千个打包进镜像仓库。作者写的简介往往是给 AI 看的触发指令而非给人看的说明，仓库高星也不代表里面的某个具体技能真的好用。',
      },
      {
        title: '安装过程容易踩坑',
        body: '技能通常藏在大型仓库的深层子目录里。你得自己找对路径、复制到 AI 工具能读取的文件夹，装完后才发现还要装 Python、FFmpeg 或配置付费 API Key。',
      },
      {
        title: '反复试错消耗时间',
        body: '没有清晰的中文说明时，判断一个技能好不好用只能先装上、试跑、不合适再卸载。每次踩坑消耗的都是你本该用来创作的时间。',
      },
    ],
    howWePickTitle: '我们如何从数万个技能中挑出 1,000 个',
    howWePickLead: '用星标门槛、原创去重、受众审核与逐篇精读，把数百万文件筛成真正值得安装的精选清单。',
    pickingSteps: [
      {
        title: '从高星仓库起步',
        body: '只从 100 星以上的 GitHub 公开仓库中筛选。即便如此基数依然庞大：仅星标最高的 3,937 个含技能仓库，就包含 42,660 个去重后的独立技能。',
      },
      {
        title: '保留原创，剔除搬运',
        body: '同一技能出现在多个仓库时，优先保留原作者版本，剔除镜像合集、移植副本与二次打包。',
      },
      {
        title: '只留给普通创作者的技能',
        body: '刻意剔除写代码、运维、企业内部流程及强绑定单一软件的工具，只保留写作、设计、绘图、视频、社媒、办公、学习与生活类独立技能。',
      },
      {
        title: '逐一阅读并写清说明',
        body: '我们逐一查阅每个技能的源码说明，写出清晰易懂的介绍：能做什么、何时使用、需要什么环境或密钥、推荐提示词，以及开箱即用的安装命令。',
      },
    ],
    lastUpdated: (d) => `目录最后更新于 ${d}。`,
    notForTitle: 'BestSkills 不适合哪些人',
    notFor: [
      {
        title: '寻找编程开发技能的工程师',
        body: '写代码、测试、部署和 DevOps 类技能被有意排除在外，GitHub 搜索或开发者向目录更适合这类需求。',
      },
      {
        title: '尚未使用 AI Agent 工具的用户',
        body: '技能需要运行在 Claude Code、Codex、Cursor 等支持技能格式的 AI 助手中，本身并不是独立桌面软件。',
      },
      {
        title: '需要官方技术支持的用户',
        body: '所有技能均由独立作者在 GitHub 开源维护。BestSkills 负责筛选与说明，具体使用问题或 Bug 反馈请直接前往原作者仓库。',
      },
    ],
    faqTitle: '常见问题',
    faq: [
      {
        question: '什么是 AI Agent 技能（Skill）？',
        answer:
          'AI Agent 技能是一个包含指令文档（有时附带脚本与模板）的文件夹，用来教 AI 助手按固定方法完成特定任务。当你的请求匹配时，助手会自动加载该技能，不必每次复制粘贴超长提示词。',
      },
      {
        question: '如何安装 BestSkills 上收录的技能？',
        answer:
          '复制技能详情页上的命令在终端运行即可。它使用开源的 skills CLI（需要 Node.js），会自动将技能安装到你所选 AI 助手读取的目录中。如果作者提供 Claude Code 插件，页面也会一并给出插件命令与手动步骤。',
      },
      {
        question: '不会写代码也能用这些技能吗？',
        answer:
          '完全可以。完成一次安装后，平时只需像聊天一样对 AI 说「给这篇文章做一张封面」即可。部分技能会在后台运行脚本，需要 Python、FFmpeg 等依赖，每个技能页右侧「使用前提」都会提前写明。',
      },
      {
        question: '这些技能都是免费的吗？',
        answer:
          '收录的所有技能本身均在 GitHub 免费开源。但部分技能会调用第三方付费服务（如生图 API 或语音合成 API），费用需向对应服务商支付，详情页都会提前注明所需密钥。',
      },
      {
        question: '哪些 AI 工具支持这些技能？',
        answer:
          '支持开放技能目录格式的 AI 助手均可使用，包括 Claude Code、Codex、Cursor、OpenCode，以及支持上传 ZIP 技能包的 claude.ai。',
      },
      {
        question: 'BestSkills 和直接在 GitHub 搜索有什么区别？',
        answer:
          'GitHub 展示所有原始上传，而 BestSkills 提供经过深度审核的 1,000 个独立精选清单：筛掉低质副本、套件碎片与纯开发工具，并在安装前用人话讲清楚效果、流程和依赖。',
      },
    ],
  },
  categoryPage: {
    home: '首页',
    notFoundTitle: '未找到该分类 - BestSkills',
    metaTitle: (name) => `${name} AI Agent 技能精选 - BestSkills`,
    metaDescription: (name, desc, count) =>
      `浏览 ${count} 个精选「${name}」AI Agent 技能：${desc}。全部源自高星 GitHub 开源仓库并人工审阅，按星标排序。`,
    countSubtitle: (count, minStars) => `共 ${count} 个技能，全部来自 ${minStars}+ 星 GitHub 仓库，按星标排序`,
    empty: '该分类下暂无技能。',
    otherCategories: '其他分类',
  },
  skillList: {
    searchPlaceholder: (count) => `在 ${count} 个技能中搜索...`,
    countLabel: (count) => `共 ${count} 个技能`,
    sortLabel: '排序方式',
    sortStars: '按星标排序',
    sortName: '按名称排序 (A–Z)',
    noMatch: (q) => `没有找到与「${q}」匹配的技能。`,
    showMore: (left) => `加载更多（剩余 ${left} 个）`,
  },
  skillPage: {
    home: '首页',
    notFoundTitle: '未找到该技能 - BestSkills',
    metaTitle: (name) => `${name} AI 技能 — 功能介绍与安装指南 | BestSkills`,
    official: '官方',
    byAuthor: (a) => `作者：${a}`,
    whatItIs: '技能简介',
    whatItCanDo: '核心能力',
    whenToUse: '适用场景',
    howItWorks: '工作流程',
    tryAsking: '试试这样问',
    howToInstall: '安装方法',
    whatYouNeed: '使用前提',
    nothingExtra: '除了支持技能格式的 AI 助手外，无需额外环境或密钥。',
    source: '来源信息',
    repository: '代码仓库',
    stars: 'GitHub 星标',
    license: '开源协议',
    seeRepository: '详见仓库',
    files: '文件数',
    readSkillMd: '在 GitHub 查看 SKILL.md',
    moreInCategory: (name) => `更多「${name}」技能`,
  },
  install: {
    terminal: '终端',
    copy: '复制',
    copied: '已复制',
    cliTitle: '使用 skills CLI 一键安装（推荐）',
    cliNoteBefore:
      '支持 Claude Code、Codex、Cursor、OpenCode 等多种 AI 助手，运行后会询问安装目标。需 Node.js 22.20+，加上',
    cliNoteAfter: '可全局安装到所有项目。',
    pluginTitle: '作为 Claude Code 插件安装',
    pluginNote: '在 Claude Code 内直接运行以下命令。插件可能同时包含同一作者的相关技能。',
    manualTitle: '手动安装',
    manualNoteBefore: '将技能文件夹复制到 Claude Code 的个人技能目录。若在 claude.ai 使用，请将',
    manualNoteAfter: '文件夹压缩为 ZIP 后，在 Settings → Features → Skills 中上传。',
    thenAsk: '安装完成后直接用自然语言提问即可，例如：',
  },
  gettingStarted: {
    metaTitle: '使用指南 - 如何安装与使用 AI Agent 技能 | BestSkills',
    metaDescription:
      '图文详解如何在 Claude Code、Codex、Cursor、OpenCode 与 claude.ai 中通过一行命令安装和使用 AI Agent 技能。',
    h1: 'AI Agent 技能快速上手指南',
    subtitle:
      'Agent 技能能教会 Claude Code、Codex、Cursor 等 AI 助手完成专业创作任务。一行命令安装后，只需用自然语言对话即可自动触发。',
    whatAreTitle: '什么是 Agent 技能？',
    features: [
      {
        icon: '📦',
        title: '模块化能力包',
        description: '每个技能打包了专业流程说明、模板和可选辅助脚本，当你的需求匹配时 AI 会自动加载。',
      },
      {
        icon: '🔄',
        title: '一次安装、反复复用',
        description: '无需每次复制粘贴长篇提示词或反复强调排版规范，装好后跨会话持续生效。',
      },
      {
        icon: '🧩',
        title: '多助手通用',
        description: '基于开放的技能目录规范，可同时用于 Claude Code、Codex、Cursor、OpenCode 与 claude.ai。',
      },
    ],
    platformsTitle: '支持的 AI 助手',
    platforms: [
      {
        name: 'Claude Code',
        description: 'Anthropic 推出的命令行 AI 助手，支持 skills CLI 一行安装、原生插件与本地技能目录。',
        features: ['支持 npx skills add 安装', '原生 /plugin 插件机制', '支持全局 (~/.claude/skills) 与项目级目录'],
        link: 'https://docs.anthropic.com/en/docs/claude-code/overview',
        learnMore: '了解更多 →',
      },
      {
        name: 'Codex、Cursor 与 OpenCode',
        description: '主流 AI 工作流助手均兼容开放 SKILL.md 技能文件夹标准，可共用同一套技能。',
        features: ['统一开放技能格式', 'CLI 交互式选择安装目标', '根据提问自动触发匹配'],
        link: 'https://github.com/vercel-labs/skills',
        learnMore: '了解更多 →',
      },
      {
        name: 'claude.ai 网页版',
        description: '在 Claude 网页端设置中上传技能文件夹压缩包（ZIP），即可在日常对话中调用。',
        features: ['设置页直接上传 ZIP', '支持 Pro / Max / Team / Enterprise', '个人云端技能库'],
        link: 'https://claude.ai',
        learnMore: '了解更多 →',
      },
    ],
    guidesTitle: '安装步骤',
    cliGuideTitle: '1. 使用 skills CLI 安装（推荐）',
    cliSteps: [
      {
        title: '在 BestSkills 挑选技能',
        body: '打开任意技能详情页，先查看右侧「使用前提」确认是否需要 Python、FFmpeg 或第三方 API Key。',
      },
      {
        title: '在终端运行一行安装命令',
        body: '复制详情页里的安装命令并在终端运行（需 Node.js 22.20+），工具会引导你选择要安装到哪个 AI 助手。',
        label: '终端',
        code: 'npx skills add https://github.com/<owner>/<repo>/tree/<branch>/<skill-path>',
      },
      {
        title: '直接用自然语言使用',
        body: '在 Claude Code、Codex 或 Cursor 中正常描述任务，或者直接尝试详情页「试试这样问」里的示例提示词。',
      },
    ],
    pluginGuideTitle: '2. 通过 Claude Code 插件安装（部分仓库支持）',
    pluginSteps: [
      {
        title: '在 Claude Code 内添加并安装插件',
        body: '如果技能所在仓库提供了插件清单，详情页会展示插件命令，在 Claude Code 对话框中直接输入即可：',
        code: '/plugin marketplace add <owner>/<repo>\n/plugin install <plugin-name>@<marketplace>',
      },
    ],
    manualGuideTitle: '3. 手动安装或上传到 claude.ai',
    manualSteps: [
      {
        title: '手动复制到本地技能目录',
        body: '克隆仓库后，将对应技能子目录复制到全局或当前项目的技能目录中：',
        label: '全局目录 / 项目目录',
        code: '~/.claude/skills/<skill-name>/\n.claude/skills/<skill-name>/',
      },
      {
        title: '上传至 claude.ai',
        body: '将该技能文件夹打包为 .zip 文件，打开 claude.ai 进入 Settings → Features → Skills 上传即可。',
      },
    ],
    ctaTitle: '准备好了吗？',
    ctaSubtitle: '立即探索涵盖写作、设计、绘图、视频、社媒、办公、学习与生活的 1,000 个精选技能。',
    ctaButton: '浏览 1,000 个技能',
  },
};

const ja: SiteMessages = {
  meta: {
    siteTitle: 'BestSkills - クリエイターのための厳選 AI エージェントスキル 1,000 選',
    siteDescription:
      '人気の GitHub リポジトリから厳選した、執筆・デザイン・画像・動画・SNS・オフィス業務・学習向け AI エージェントスキル 1,000 選。Claude Code・Codex・Cursor で使える分かりやすい日本語解説と 1 行インストールコマンド付き。',
    siteKeywords:
      'AI エージェントスキル, Claude Skills, Codex Skills, Cursor Skills, クリエイター向け AI, 執筆支援, デザイン, 動画制作, スライド作成, SKILL.md',
    ogTitle: 'BestSkills - クリエイター向け厳選 AI スキル 1,000 選',
    ogDescription:
      '執筆、デザイン、画像、動画、SNS、オフィス、学習、生活に役立つ 1,000 個の AI スキルを分かりやすく解説。',
  },
  nav: {
    categories: 'カテゴリー',
    skills: 'スキル一覧',
    gettingStarted: 'はじめ方',
    docs: '公式ドキュメント',
    github: 'GitHub',
    languageLabel: '言語',
    menuLabel: 'メニューを開く',
  },
  footer: {
    githubRepo: 'GitHub',
    officialSkillsRepo: 'Anthropic 公式スキル',
    claudeDocs: 'Claude ドキュメント',
    llmsIndex: 'llms.txt',
    notAffiliated: '独立キュレーションディレクトリ · Anthropic とは無関係です',
  },
  categories: {
    writing: {
      name: '執筆・編集',
      description: '記事執筆、コピーライティング、物語制作、推敲・自然な文章化、翻訳',
    },
    design: {
      name: 'デザイン・カバー',
      description: 'ポスター、記事カバー、サムネイル、図解、インフォグラフィック、ブランド設計',
    },
    image: {
      name: 'AI 画像・写真',
      description: '画像生成プロンプト、イラスト、漫画、アバター、写真編集',
    },
    video: {
      name: '動画・音声',
      description: 'ショート動画、台本、編集、字幕、ポッドキャスト、音楽・ナレーション',
    },
    social: {
      name: 'SNS・マーケティング',
      description: 'X・LinkedIn・SNS 投稿、ニュースレター、SEO、グロース施策',
    },
    office: {
      name: 'オフィス・資料作成',
      description: 'PowerPoint、Word、Excel、PDF、議事録、日常のデスクワーク',
    },
    learning: {
      name: 'リサーチ・学習',
      description: '調査研究、学術論文、文献整理、学習チューター、ノート要約',
    },
    life: {
      name: '仕事術・ライフ',
      description: '転職・履歴書、面接対策、家計・資産管理、旅行計画、健康習慣',
    },
  },
  home: {
    h1: 'クリエイターのための厳選スキル 1,000 選',
    mostPopularTab: '人気順',
    tablistLabel: 'スキルカテゴリー',
    browseAll: (name) => `「${name}」のスキルをすべて見る →`,
    howItWorksTitle: '使い方',
    howItWorksSubtitle: '4 つのステップで AI エージェントスキルを使い始められます',
    howItWorksSteps: [
      { title: '探す', body: 'カテゴリー別に GitHub スター数順でスキルを探します' },
      { title: '確認する', body: 'できること、使いどころ、必要な環境を事前に確認できます' },
      { title: '導入する', body: 'コマンドを 1 行コピーして作者の GitHub からインストールします' },
      { title: '使う', body: '普段の言葉で AI に頼むだけで自動的にスキルが適用されます' },
    ],
    readFullGuide: '詳しい導入ガイドを読む',
  },
  guide: {
    whatIsTitle: 'BestSkills とは？',
    whatIsBody:
      'BestSkills は、ライター、デザイナー、動画クリエイター、学生、ビジネスパーソンのための AI エージェントスキル厳選ディレクトリです。スキルとは、Claude Code・Codex・Cursor などの AI エージェントに特定の作業手順を教える小さなパッケージです。記事カバーのデザイン、AI っぽい文章の修正、動画への字幕追加、スライド資料の作成などを自然な言葉で依頼できるようになります。すべてのスキルに分かりやすい日本語解説と 1 行のインストールコマンドを用意しています。',
    whyTitle: 'なぜ GitHub で良いスキルを探すのは難しいのか？',
    whyLead: '誰でも簡単に公開できる反面、実用的なスキルが大量のファイルに埋もれてしまいます。',
    painPoints: [
      {
        title: '数百万件のアップロードにフィルターがない',
        body: 'GitHub のコード検索では SKILL.md が 700 万件以上ヒットします。テスト用ファイルや未完成の実験、個人メモに混ざって同じ人気スキルが何度も表示されます。',
      },
      {
        title: '本物とコピー、良質と粗悪の見分けがつかない',
        body: '別名での再アップロードや他ツール向けの移植、数百件をまとめたミラーリポジトリが乱立しています。説明文も AI 向けの指示書であることが多く、スター数だけでは中身の質が分かりません。',
      },
      {
        title: '導入の手間と前提条件が分かりにくい',
        body: '大きなリポジトリの深い階層に置かれていることが多く、手動で配置したあとになって初めて Python や FFmpeg、API キーが必要だと気づくことも少なくありません。',
      },
      {
        title: '試行錯誤で時間を失う',
        body: '分かりやすい説明がなければ、実際に導入して試すしかありません。期待外れのたびに本来の創作時間が削られていきます。',
      },
    ],
    howWePickTitle: '数万件から 1,000 個を厳選したプロセス',
    howWePickLead: 'スター数、独自性、対象ユーザー、中身の精読によって本当に使えるスキルだけを残しています。',
    pickingSteps: [
      {
        title: 'スターで評価されたリポジトリから開始',
        body: '100 スター以上の公開 GitHub リポジトリのみを対象にしています。それでも上位 3,937 リポジトリだけで 42,660 件もの重複除外済みスキルがあります。',
      },
      {
        title: 'オリジナルを残しコピーを除外',
        body: '同じスキルが複数箇所にある場合はオリジナルを優先し、フォーク、移植版、ミラー集約を除外します。',
      },
      {
        title: '非エンジニアのクリエイター向けのみ厳選',
        body: 'プログラミング・DevOps・企業内専用ツールを除外し、執筆・デザイン・画像・動画・SNS・資料作成・学習・生活に役立つ独立スキルだけを残しています。',
      },
      {
        title: '1 件ずつ読んで分かりやすく解説',
        body: '各スキルの仕様を実際に読み込み、機能・活用場面・必要な環境・プロンプト例・インストールコマンドを整理しています。',
      },
    ],
    lastUpdated: (d) => `最終更新日：${d}`,
    notForTitle: 'BestSkills が向いていない方',
    notFor: [
      {
        title: 'コーディング用スキルを探している開発者',
        body: 'コード執筆・テスト・デプロイ向けスキルは意図的に除外しています。開発者向けディレクトリや GitHub 検索をご利用ください。',
      },
      {
        title: 'AI エージェントを使っていない方',
        body: 'スキルは Claude Code、Codex、Cursor などのエージェント上で動作します。単体のアプリではありません。',
      },
      {
        title: '公式サポートを必要とする方',
        body: '各スキルは独立した作者によって公開されています。質問や不具合報告は作者の GitHub リポジトリへ直接お問い合わせください。',
      },
    ],
    faqTitle: 'よくある質問',
    faq: [
      {
        question: 'AI エージェントスキルとは何ですか？',
        answer:
          '特定のタスクをうまくこなすための手順書（必要に応じてテンプレートやスクリプトを含む）をまとめたフォルダです。依頼内容に合うとエージェントが自動で読み込むため、毎回長いプロンプトを貼り付ける必要がありません。',
      },
      {
        question: 'BestSkills のスキルはどうやってインストールしますか？',
        answer:
          '各スキルページのコマンドをコピーしてターミナルで実行します。オープンソースの skills CLI（Node.js が必要）が対応エージェントのフォルダへ自動配置します。Claude Code プラグイン対応の場合はそのコマンドと手動手順も併記しています。',
      },
      {
        question: 'プログラミングができなくても使えますか？',
        answer:
          'はい。最初に 1 回インストールすれば、あとは「この記事のカバーを作って」のように普通に話しかけるだけです。Python や FFmpeg が必要な場合は各ページの「必要な環境」に明記しています。',
      },
      {
        question: 'スキルは無料ですか？',
        answer:
          '掲載スキルはすべて GitHub で無料公開されています。ただし画像生成や音声合成などの外部 API を利用するスキルでは、利用するサービス側の料金が発生します。必要な API キーは導入前に確認できます。',
      },
      {
        question: 'どの AI ツールで使えますか？',
        answer:
          'Claude Code、Codex、Cursor、OpenCode などオープンなスキル形式に対応するエージェントのほか、ZIP アップロード対応の claude.ai でも利用できます。',
      },
      {
        question: 'GitHub を直接検索するのと何が違いますか？',
        answer:
          'コピーや開発者向けツール、単体で動かない断片をすべて除外し、1,000 個の独立スキルだけを日本語解説と前提条件付きで一覧化している点が異なります。',
      },
    ],
  },
  categoryPage: {
    home: 'ホーム',
    notFoundTitle: 'カテゴリーが見つかりません - BestSkills',
    metaTitle: (name) => `${name} AI エージェントスキル一覧 - BestSkills`,
    metaDescription: (name, desc, count) =>
      `${name}に役立つ厳選 AI エージェントスキル ${count} 選：${desc}。人気 GitHub リポジトリから精査し、スター数順で掲載。`,
    countSubtitle: (count, minStars) =>
      `${minStars}+ スターの GitHub リポジトリから厳選した ${count} 件のスキル（スター数順）`,
    empty: 'このカテゴリーにはまだスキルがありません。',
    otherCategories: '他のカテゴリー',
  },
  skillList: {
    searchPlaceholder: (count) => `${count} 件のスキルを検索...`,
    countLabel: (count) => `${count} 件のスキル`,
    sortLabel: '並び替え',
    sortStars: 'スター数順',
    sortName: '名前順 (A–Z)',
    noMatch: (q) => `「${q}」に一致するスキルが見つかりませんでした。`,
    showMore: (left) => `もっと見る（残り ${left} 件）`,
  },
  skillPage: {
    home: 'ホーム',
    notFoundTitle: 'スキルが見つかりません - BestSkills',
    metaTitle: (name) => `${name} AI エージェントスキル — 機能解説と導入方法 | BestSkills`,
    official: '公式',
    byAuthor: (a) => `作者：${a}`,
    whatItIs: '概要',
    whatItCanDo: 'できること',
    whenToUse: '活用シーン',
    howItWorks: '動作の流れ',
    tryAsking: 'プロンプト例',
    howToInstall: 'インストール方法',
    whatYouNeed: '必要な環境・前提',
    nothingExtra: 'スキル対応の AI エージェント以外に追加で必要なものはありません。',
    source: 'ソース情報',
    repository: 'リポジトリ',
    stars: 'スター数',
    license: 'ライセンス',
    seeRepository: 'リポジトリ参照',
    files: 'ファイル数',
    readSkillMd: 'GitHub で SKILL.md を読む',
    moreInCategory: (name) => `その他の「${name}」スキル`,
  },
  install: {
    terminal: 'ターミナル',
    copy: 'コピー',
    copied: 'コピー済み',
    cliTitle: 'skills CLI でインストール（推奨）',
    cliNoteBefore:
      'Claude Code、Codex、Cursor、OpenCode などに対応し、導入先を選択できます。Node.js 22.20+ が必要です。全プロジェクトで使う場合は',
    cliNoteAfter: 'を付けてください。',
    pluginTitle: 'Claude Code プラグインとしてインストール',
    pluginNote: 'Claude Code 内で以下を実行します。同じ作者の関連スキルがまとめて入る場合があります。',
    manualTitle: '手動でインストール',
    manualNoteBefore: 'Claude Code の個人スキルフォルダへコピーします。claude.ai の場合は',
    manualNoteAfter: 'フォルダを ZIP 圧縮し、Settings → Features → Skills からアップロードしてください。',
    thenAsk: '導入後は自然な言葉で依頼できます。例：',
  },
  gettingStarted: {
    metaTitle: 'はじめ方 - AI エージェントスキルの導入ガイド | BestSkills',
    metaDescription:
      'Claude Code、Codex、Cursor、OpenCode、claude.ai で AI エージェントスキルを 1 行で導入・活用する手順を解説。',
    h1: 'エージェントスキルのはじめ方',
    subtitle:
      'エージェントスキルを使えば、Claude Code・Codex・Cursor などの AI に専門的なクリエイティブ作業を任せられます。1 行で導入し、普段の言葉で呼び出せます。',
    whatAreTitle: 'エージェントスキルとは？',
    features: [
      {
        icon: '📦',
        title: 'モジュール化された手順書',
        description: '手順・テンプレート・補助スクリプトをひとまとめにし、依頼内容に応じて AI が自動で読み込みます。',
      },
      {
        icon: '🔄',
        title: '一度入れればずっと再利用',
        description: '長いプロンプトやフォーマット指定を毎回貼り直す必要がなくなります。',
      },
      {
        icon: '🧩',
        title: '複数エージェントで共通利用',
        description: 'オープンなフォルダ形式のため、Claude Code、Codex、Cursor、OpenCode、claude.ai で活用できます。',
      },
    ],
    platformsTitle: '対応エージェント',
    platforms: [
      {
        name: 'Claude Code',
        description: 'Anthropic の CLI エージェント。skills CLI、ネイティブプラグイン、ローカル配置に対応。',
        features: ['npx skills add に対応', '/plugin による簡単導入', 'グローバル / プロジェクト別配置'],
        link: 'https://docs.anthropic.com/en/docs/claude-code/overview',
        learnMore: '詳しく見る →',
      },
      {
        name: 'Codex・Cursor・OpenCode',
        description: '同じオープンな SKILL.md フォルダ規格を読み込める主要な AI エージェント。',
        features: ['共通オープン規格', 'CLI で対話的に導入先を選択', 'プロンプトに応じた自動適用'],
        link: 'https://github.com/vercel-labs/skills',
        learnMore: '詳しく見る →',
      },
      {
        name: 'claude.ai',
        description: 'Web 版 Claude。設定画面からスキルフォルダを ZIP 形式でアップロードして利用します。',
        features: ['設定画面から ZIP アップロード', 'Pro / Max / Team / Enterprise 対応', '個人用スキルライブラリ'],
        link: 'https://claude.ai',
        learnMore: '詳しく見る →',
      },
    ],
    guidesTitle: 'インストール手順',
    cliGuideTitle: '1. skills CLI で導入する（推奨）',
    cliSteps: [
      {
        title: 'BestSkills でスキルを選ぶ',
        body: '詳細ページを開き、サイドバーの「必要な環境・前提」で Python や FFmpeg、API キーの有無を確認します。',
      },
      {
        title: '1 行コマンドを実行する',
        body: '詳細ページのコマンドをターミナルで実行します（Node.js 22.20+ が必要）。対話形式で対象エージェントを選べます。',
        label: 'ターミナル',
        code: 'npx skills add https://github.com/<owner>/<repo>/tree/<branch>/<skill-path>',
      },
      {
        title: '自然な言葉で依頼する',
        body: 'Claude Code、Codex、Cursor で普段どおり依頼するか、詳細ページの「プロンプト例」をそのまま試してみてください。',
      },
    ],
    pluginGuideTitle: '2. Claude Code プラグインで導入する（対応リポジトリのみ）',
    pluginSteps: [
      {
        title: 'Claude Code 内でプラグインを追加',
        body: 'プラグイン対応リポジトリの場合、詳細ページに表示されるコマンドを Claude Code 内で実行します：',
        code: '/plugin marketplace add <owner>/<repo>\n/plugin install <plugin-name>@<marketplace>',
      },
    ],
    manualGuideTitle: '3. 手動配置または claude.ai へのアップロード',
    manualSteps: [
      {
        title: 'ローカルのスキルフォルダにコピー',
        body: 'リポジトリをクローンし、対象スキルフォルダを個人用またはプロジェクト用のディレクトリへコピーします：',
        label: 'グローバル / プロジェクト別',
        code: '~/.claude/skills/<skill-name>/\n.claude/skills/<skill-name>/',
      },
      {
        title: 'claude.ai に ZIP でアップロード',
        body: 'スキルフォルダを .zip に圧縮し、claude.ai の Settings → Features → Skills からアップロードします。',
      },
    ],
    ctaTitle: 'さっそく始めてみましょう',
    ctaSubtitle: '執筆、デザイン、画像、動画、SNS、オフィス、学習、生活の 1,000 スキルから最適なものを見つけましょう。',
    ctaButton: '1,000 スキルを見る',
  },
};

const ko: SiteMessages = {
  meta: {
    siteTitle: 'BestSkills - 크리에이터를 위한 엄선 AI 에이전트 스킬 1,000선',
    siteDescription:
      '인기 GitHub 저장소에서 직접 검수한 글쓰기, 디자인, 이미지, 영상, SNS, 오피스, 학습용 AI 에이전트 스킬 1,000선. Claude Code, Codex, Cursor에서 바로 쓰는 쉬운 한국어 설명과 한 줄 설치 명령어를 제공합니다.',
    siteKeywords:
      'AI 에이전트 스킬, Claude Skills, Codex Skills, Cursor Skills, 크리에이터 AI, 글쓰기 스킬, 디자인, 영상 제작, PPT 스킬, SKILL.md',
    ogTitle: 'BestSkills - 크리에이터를 위한 엄선 AI 스킬 1,000선',
    ogDescription:
      '글쓰기, 디자인, 이미지, 영상, SNS, 오피스, 학습, 일상을 돕는 1,000개의 엄선 AI 스킬과 한 줄 설치 가이드.',
  },
  nav: {
    categories: '카테고리',
    skills: '스킬 목록',
    gettingStarted: '시작하기',
    docs: '공식 문서',
    github: 'GitHub',
    languageLabel: '언어',
    menuLabel: '메뉴 열기',
  },
  footer: {
    githubRepo: 'GitHub',
    officialSkillsRepo: 'Anthropic 공식 스킬',
    claudeDocs: 'Claude 문서',
    llmsIndex: 'llms.txt',
    notAffiliated: '독립 큐레이션 디렉터리 · Anthropic과 무관합니다',
  },
  categories: {
    writing: {
      name: '글쓰기 및 편집',
      description: '아티클, 카피라이팅, 스토리텔링, 자연스러운 윤문 및 번역',
    },
    design: {
      name: '디자인 및 커버',
      description: '포스터, 표지, 썸네일, 슬라이드 비주얼, 다이어그램, 브랜딩',
    },
    image: {
      name: 'AI 이미지 및 사진',
      description: '이미지 생성 프롬프트, 일러스트, 만화, 아바타, 사진 보정',
    },
    video: {
      name: '영상 및 오디오',
      description: '숏폼 영상, 대본, 편집, 자막, 팟캐스트, 음악 및 더빙',
    },
    social: {
      name: '소셜 미디어 및 마케팅',
      description: 'SNS 게시물, 뉴스레터, SEO 콘텐츠 및 그로스 전략',
    },
    office: {
      name: '오피스 및 문서',
      description: 'PowerPoint, Word, Excel, PDF 및 일상 사무 자동화',
    },
    learning: {
      name: '리서치 및 학습',
      description: '심층 조사, 학술 논문 작성, 공부, 튜터링, 독서 노트 요약',
    },
    life: {
      name: '생산성 및 라이프',
      description: '취업·이력서, 면접 준비, 개인 재무, 여행 계획, 건강 습관',
    },
  },
  home: {
    h1: '크리에이터를 위한 엄선 스킬 1,000선',
    mostPopularTab: '인기순',
    tablistLabel: '스킬 카테고리',
    browseAll: (name) => `${name} 스킬 전체 보기 →`,
    howItWorksTitle: '사용 방법',
    howItWorksSubtitle: '4단계로 간편하게 AI 에이전트 스킬을 시작해 보세요',
    howItWorksSteps: [
      { title: '탐색', body: '카테고리별로 GitHub 스타 순으로 스킬을 찾습니다' },
      { title: '확인', body: '기능, 활용 상황, 필요한 준비물을 설치 전에 확인합니다' },
      { title: '설치', body: '명령어 한 줄을 복사해 작성자의 GitHub에서 바로 설치합니다' },
      { title: '활용', body: '일상 언어로 AI에게 요청하면 해당 스킬이 자동으로 적용됩니다' },
    ],
    readFullGuide: '전체 설치 가이드 보기',
  },
  guide: {
    whatIsTitle: 'BestSkills란 무엇인가요?',
    whatIsBody:
      'BestSkills는 작가, 디자이너, 영상 제작자, 학생, 직장인을 위해 1,000개의 AI 에이전트 스킬을 엄선해 정리한 디렉터리입니다. 스킬은 Claude Code, Codex, Cursor 같은 AI 에이전트에게 특정 작업을 잘 수행하는 방법을 알려주는 지침(및 선택적 스크립트) 패키지입니다. 아티클 표지 디자인, AI 티 나는 문장 다듬기, 영상 자막 추가, 발표 자료 제작 등을 일상 언어로 요청할 수 있으며, 모든 스킬에 쉬운 한국어 설명과 한 줄 설치 명령어를 제공합니다.',
    whyTitle: 'GitHub에서 좋은 스킬을 찾기 어려운 이유',
    whyLead: '누구나 쉽게 올릴 수 있지만 품질을 판단하기 어려워 유용한 스킬이 묻히기 쉽습니다.',
    painPoints: [
      {
        title: '필터 없는 수백만 개의 파일',
        body: 'GitHub 코드 검색에서 SKILL.md 파일은 700만 건이 넘습니다. 테스트 파일, 미완성 실험, 개인 메모 사이에 같은 인기 스킬이 수없이 중복 노출됩니다.',
      },
      {
        title: '원본과 복제본, 옥석을 가리기 어려움',
        body: '이름만 바꿔 재업로드하거나 다른 도구용으로 변환하고, 수백 개를 한꺼번에 묶은 미러 저장소가 넘쳐납니다. 설명도 사람이 아닌 AI용 지시문으로 적혀 있어 스타 수만으로 품질을 알기 어렵습니다.',
      },
      {
        title: '번거로운 설치와 숨겨진 요구사항',
        body: '큰 저장소의 깊은 폴더 안에 숨어 있는 경우가 많아 직접 경로를 찾아 복사해야 하고, 설치한 뒤에야 Python, FFmpeg 또는 유료 API 키가 필요하다는 사실을 알게 되곤 합니다.',
      },
      {
        title: '시행착오에 낭비되는 시간',
        body: '알기 쉬운 설명이 없으면 직접 설치해 써 보고 지우는 수밖에 없습니다. 실패할 때마다 정작 해야 할 창작 시간이 줄어듭니다.',
      },
    ],
    howWePickTitle: '수만 개 중에서 1,000개를 고른 기준',
    howWePickLead: '스타 수, 원본성, 대상 사용자, 실제 내용 검수를 거쳐 설치할 가치가 있는 스킬만 남겼습니다.',
    pickingSteps: [
      {
        title: '스타로 검증된 저장소부터 출발',
        body: '100스타 이상 받은 공개 GitHub 저장소만 살펴봅니다. 그래도 상위 3,937개 스킬 저장소에만 중복을 제거한 42,660개의 스킬이 담겨 있습니다.',
      },
      {
        title: '원본만 남기고 복제본 제거',
        body: '같은 스킬이 여러 곳에 올라와 있으면 원본을 우선 유지하고 포크, 타 도구 포팅, 재포장 번들을 제외합니다.',
      },
      {
        title: '크리에이터와 일반 사용자용만 선별',
        body: '코딩, DevOps, 기업 내부 전용 도구는 제외하고 글쓰기, 디자인, 이미지, 영상, SNS, 문서 작업, 학습, 일상에 바로 쓸 수 있는 독립 스킬만 남겼습니다.',
      },
      {
        title: '하나하나 읽고 알기 쉽게 정리',
        body: '모든 스킬의 실제 문서를 직접 검토해 기능, 활용 사례, 사전 요구사항, 예시 프롬프트, 설치 명령어를 한눈에 볼 수 있게 정리했습니다.',
      },
    ],
    lastUpdated: (d) => `목록 최종 업데이트: ${d}`,
    notForTitle: 'BestSkills가 맞지 않는 경우',
    notFor: [
      {
        title: '코딩용 스킬을 찾는 개발자',
        body: '코드 작성·테스트·배포용 스킬은 의도적으로 제외했습니다. 개발자 전용 디렉터리나 GitHub 검색이 더 적합합니다.',
      },
      {
        title: 'AI 에이전트를 사용하지 않는 분',
        body: '스킬은 Claude Code, Codex, Cursor 같은 에이전트 안에서 동작하며, 단독 실행 앱이 아닙니다.',
      },
      {
        title: '공식 기술 지원이 필요한 분',
        body: '모든 스킬은 독립 작성자가 GitHub에 공개한 것입니다. 문의나 버그 제보는 작성자의 GitHub 페이지로 직접 남겨 주세요.',
      },
    ],
    faqTitle: '자주 묻는 질문',
    faq: [
      {
        question: 'AI 에이전트 스킬이란 무엇인가요?',
        answer:
          '특정 작업을 잘 처리하도록 에이전트에게 지침(필요 시 템플릿과 스크립트 포함)을 제공하는 폴더입니다. 요청이 일치하면 에이전트가 자동으로 불러오므로 매번 긴 프롬프트를 붙여넣지 않아도 됩니다.',
      },
      {
        question: 'BestSkills의 스킬은 어떻게 설치하나요?',
        answer:
          '스킬 페이지의 명령어를 복사해 터미널에서 실행하세요. 오픈소스 skills CLI(Node.js 필요)가 사용하는 AI 에이전트 폴더에 자동으로 설치해 줍니다. Claude Code 플러그인을 지원하는 경우 해당 명령어와 수동 방법도 함께 안내합니다.',
      },
      {
        question: '코딩을 몰라도 사용할 수 있나요?',
        answer:
          '네. 처음 한 번만 설치하면 이후에는 "이 글에 어울리는 표지를 만들어 줘"처럼 자연스럽게 대화하면 됩니다. Python이나 FFmpeg가 필요한 경우 각 페이지의 "필요한 준비물"에 미리 안내해 드립니다.',
      },
      {
        question: '스킬은 모두 무료인가요?',
        answer:
          '등록된 모든 스킬은 GitHub에 무료로 공개되어 있습니다. 다만 이미지 생성이나 음성 합성 같은 유료 외부 API를 호출하는 스킬은 해당 서비스 비용이 별도로 발생하며, 설치 전에 필요한 키를 명확히 표시합니다.',
      },
      {
        question: '어떤 AI 도구에서 쓸 수 있나요?',
        answer:
          'Claude Code, Codex, Cursor, OpenCode 등 개방형 스킬 형식을 지원하는 에이전트와 ZIP 업로드를 지원하는 claude.ai에서 사용할 수 있습니다.',
      },
      {
        question: 'GitHub에서 직접 검색하는 것과 무엇이 다른가요?',
        answer:
          '복제본, 개발자 전용 도구, 단독 실행이 불가능한 조각을 모두 걸러내고 1,000개의 검증된 독립 스킬만 한국어 설명과 사전 요구사항과 함께 정리해 제공합니다.',
      },
    ],
  },
  categoryPage: {
    home: '홈',
    notFoundTitle: '카테고리를 찾을 수 없습니다 - BestSkills',
    metaTitle: (name) => `${name} AI 에이전트 스킬 모음 - BestSkills`,
    metaDescription: (name, desc, count) =>
      `${name} 분야 엄선 AI 에이전트 스킬 ${count}선: ${desc}. 인기 GitHub 저장소에서 직접 검수해 스타 순으로 제공합니다.`,
    countSubtitle: (count, minStars) =>
      `${minStars}+ 스타 GitHub 저장소에서 선별한 ${count}개 스킬 (스타 순)`,
    empty: '이 카테고리에 등록된 스킬이 아직 없습니다.',
    otherCategories: '다른 카테고리',
  },
  skillList: {
    searchPlaceholder: (count) => `${count}개 스킬 검색...`,
    countLabel: (count) => `총 ${count}개 스킬`,
    sortLabel: '정렬 기준',
    sortStars: '스타 많은 순',
    sortName: '이름순 (A–Z)',
    noMatch: (q) => `"${q}"에 일치하는 스킬이 없습니다.`,
    showMore: (left) => `더 보기 (${left}개 남음)`,
  },
  skillPage: {
    home: '홈',
    notFoundTitle: '스킬을 찾을 수 없습니다 - BestSkills',
    metaTitle: (name) => `${name} AI 에이전트 스킬 — 기능 소개 및 설치 가이드 | BestSkills`,
    official: '공식',
    byAuthor: (a) => `작성자: ${a}`,
    whatItIs: '소개',
    whatItCanDo: '주요 기능',
    whenToUse: '활용 사례',
    howItWorks: '작동 방식',
    tryAsking: '예시 프롬프트',
    howToInstall: '설치 방법',
    whatYouNeed: '필요한 준비물',
    nothingExtra: '스킬을 지원하는 AI 에이전트 외에 추가로 필요한 항목이 없습니다.',
    source: '출처 정보',
    repository: '저장소',
    stars: '스타',
    license: '라이선스',
    seeRepository: '저장소 참조',
    files: '파일 수',
    readSkillMd: 'GitHub에서 SKILL.md 보기',
    moreInCategory: (name) => `${name} 스킬 더 보기`,
  },
  install: {
    terminal: '터미널',
    copy: '복사',
    copied: '복사됨',
    cliTitle: 'skills CLI로 설치 (권장)',
    cliNoteBefore:
      'Claude Code, Codex, Cursor, OpenCode 등을 지원하며 설치할 도구를 선택할 수 있습니다. Node.js 22.20+가 필요하며, 모든 프로젝트에서 쓰려면',
    cliNoteAfter: '옵션을 추가하세요.',
    pluginTitle: 'Claude Code 플러그인으로 설치',
    pluginNote: 'Claude Code 안에서 아래 명령을 실행하세요. 같은 작성자의 관련 스킬이 함께 설치될 수 있습니다.',
    manualTitle: '수동 설치',
    manualNoteBefore: 'Claude Code 개인 스킬 디렉터리에 폴더를 복사합니다. claude.ai에서는',
    manualNoteAfter: '폴더를 ZIP으로 압축해 Settings → Features → Skills에서 업로드하세요.',
    thenAsk: '설치 후 일상 언어로 요청하면 됩니다. 예:',
  },
  gettingStarted: {
    metaTitle: '시작하기 - AI 에이전트 스킬 설치 가이드 | BestSkills',
    metaDescription:
      'Claude Code, Codex, Cursor, OpenCode, claude.ai에서 AI 에이전트 스킬을 한 줄 명령어로 설치하고 사용하는 방법을 안내합니다.',
    h1: 'AI 에이전트 스킬 시작하기',
    subtitle:
      '에이전트 스킬을 설치하면 Claude Code, Codex, Cursor 같은 AI가 전문적인 창작 작업을 척척 처리합니다. 한 줄로 설치하고 평소처럼 질문해 보세요.',
    whatAreTitle: '에이전트 스킬이란?',
    features: [
      {
        icon: '📦',
        title: '모듈형 작업 패키지',
        description: '작업 지침, 템플릿, 보조 스크립트를 하나로 묶어 요청에 맞을 때 AI가 자동으로 불러옵니다.',
      },
      {
        icon: '🔄',
        title: '한 번 설치로 계속 재사용',
        description: '매번 긴 프롬프트나 형식 규칙을 복사해 붙여넣지 않아도 세션마다 일관된 결과를 얻습니다.',
      },
      {
        icon: '🧩',
        title: '여러 에이전트 호환',
        description: '개방형 스킬 폴더 규격을 따라 Claude Code, Codex, Cursor, OpenCode, claude.ai에서 모두 쓸 수 있습니다.',
      },
    ],
    platformsTitle: '지원 에이전트',
    platforms: [
      {
        name: 'Claude Code',
        description: 'Anthropic의 터미널 에이전트. skills CLI 한 줄 설치, 플러그인, 로컬 폴더를 모두 지원합니다.',
        features: ['npx skills add 지원', '네이티브 /plugin 설치', '전역(~/.claude/skills) 및 프로젝트별 설치'],
        link: 'https://docs.anthropic.com/en/docs/claude-code/overview',
        learnMore: '자세히 보기 →',
      },
      {
        name: 'Codex, Cursor 및 OpenCode',
        description: '동일한 개방형 SKILL.md 폴더 규약을 읽을 수 있는 주요 AI 에이전트입니다.',
        features: ['개방형 표준 형식 공유', 'CLI 대화형 설치 대상 선택', '프롬프트 자동 매칭'],
        link: 'https://github.com/vercel-labs/skills',
        learnMore: '자세히 보기 →',
      },
      {
        name: 'claude.ai',
        description: '웹 버전 Claude. 설정 화면에서 스킬 폴더를 ZIP 파일로 업로드해 사용할 수 있습니다.',
        features: ['설정에서 ZIP 업로드', 'Pro / Max / Team / Enterprise 지원', '개인 스킬 라이브러리'],
        link: 'https://claude.ai',
        learnMore: '자세히 보기 →',
      },
    ],
    guidesTitle: '설치 가이드',
    cliGuideTitle: '1. skills CLI로 설치하기 (권장)',
    cliSteps: [
      {
        title: 'BestSkills에서 스킬 선택',
        body: '스킬 상세 페이지 오른쪽의 "필요한 준비물"에서 Python, FFmpeg, API 키 등 사전 조건을 먼저 확인합니다.',
      },
      {
        title: '터미널에서 한 줄 명령어 실행',
        body: '상세 페이지의 명령어를 복사해 터미널에 실행하세요(Node.js 22.20+ 필요). 설치할 에이전트를 대화형으로 고를 수 있습니다.',
        label: '터미널',
        code: 'npx skills add https://github.com/<owner>/<repo>/tree/<branch>/<skill-path>',
      },
      {
        title: '자연스러운 말로 요청하기',
        body: 'Claude Code, Codex, Cursor에서 평소처럼 작업을 요청하거나 상세 페이지의 "예시 프롬프트"를 바로 써 보세요.',
      },
    ],
    pluginGuideTitle: '2. Claude Code 플러그인으로 설치 (지원 저장소 한정)',
    pluginSteps: [
      {
        title: 'Claude Code 내부에서 플러그인 설치',
        body: '플러그인 매니페스트를 제공하는 저장소라면 상세 페이지에 안내된 명령을 Claude Code 안에서 바로 실행하세요:',
        code: '/plugin marketplace add <owner>/<repo>\n/plugin install <plugin-name>@<marketplace>',
      },
    ],
    manualGuideTitle: '3. 수동 설치 또는 claude.ai 업로드',
    manualSteps: [
      {
        title: '로컬 스킬 폴더에 복사',
        body: '저장소를 클론한 뒤 해당 스킬 폴더를 개인 또는 프로젝트 스킬 디렉터리에 복사합니다:',
        label: '전역 / 프로젝트별',
        code: '~/.claude/skills/<skill-name>/\n.claude/skills/<skill-name>/',
      },
      {
        title: 'claude.ai에 ZIP 업로드',
        body: '스킬 폴더를 .zip 파일로 압축해 claude.ai의 Settings → Features → Skills에서 업로드하세요.',
      },
    ],
    ctaTitle: '지금 바로 시작해 보세요',
    ctaSubtitle: '글쓰기, 디자인, 이미지, 영상, SNS, 오피스, 학습, 일상 분야의 엄선 스킬 1,000개를 둘러보세요.',
    ctaButton: '1,000개 스킬 둘러보기',
  },
};

const MESSAGES: Record<Locale, SiteMessages> = { en, zh, ja, ko };

export function getMessages(locale: Locale): SiteMessages {
  return MESSAGES[locale];
}
