import type { Locale } from './i18n';
import type { CategoryId } from './types';

export interface CategoryGuide {
  heading: string;
  summary: string;
  faqHeading: string;
  faq: Array<{ question: string; answer: string }>;
}

type GuidesByCategory = Record<CategoryId, CategoryGuide>;

const en: GuidesByCategory = {
  writing: {
    heading: 'About Writing & Editing Skills',
    summary:
      'These standalone AI agent skills bring editorial rulebooks, anti-AI-slop checklists, narrative frameworks, and translation workflows directly into Claude Code, Codex, or Cursor. Instead of repeating tone and structure guidelines in every prompt, install one skill and apply consistent writing standards across articles, essays, books, and copy.',
    faqHeading: 'Writing & Editing FAQ',
    faq: [
      {
        question: 'How do writing skills improve on plain AI prompting?',
        answer:
          'Plain prompting often produces generic phrasing and predictable structure. Curated writing skills bundle explicit style rules, banned-cliché lists, and multi-pass editing steps so your agent drafts, critiques, and rewrites with clear editorial standards.',
      },
      {
        question: 'Can I use these writing skills for non-English drafts?',
        answer:
          'Many skills work in any language, while several are purpose-built for Chinese, Japanese, or Korean prose and platform conventions. Each skill page notes its primary language before you install.',
      },
    ],
  },
  design: {
    heading: 'About Design & Covers Skills',
    summary:
      'Design and cover skills turn plain-language briefs into article covers, posters, thumbnails, infographics, diagrams, and brand style guides. Many output editable SVG, HTML, or PNG assets with curated color palettes, typography hierarchies, and layout rules so you avoid cluttered AI visuals.',
    faqHeading: 'Design & Covers FAQ',
    faq: [
      {
        question: 'Do design skills require Photoshop or Figma?',
        answer:
          'Most listed design skills output self-contained HTML, SVG, Excalidraw, or PNG files directly through your agent without paid design suites. If a skill uses a browser renderer or image API, it is listed under What you need.',
      },
      {
        question: 'Can I customize colors and brand fonts?',
        answer:
          'Yes. Most cover, diagram, and branding skills accept your brand palette, aspect ratio, and typography preferences in plain language before generating layouts.',
      },
    ],
  },
  image: {
    heading: 'About AI Images & Photos Skills',
    summary:
      'AI image skills package structured prompt engineering, lighting and lens vocabularies, illustration styles, comic paneling, and photo-editing pipelines. They help you get consistent characters, clean composition, and repeatable art direction across image models.',
    faqHeading: 'AI Images & Photos FAQ',
    faq: [
      {
        question: 'Do image skills generate images directly or write prompts?',
        answer:
          'Both exist in this category: prompt-craft skills output structured prompts you can paste into Midjourney, Flux, or Gemini, while API-backed skills call an image model directly and save PNGs to your folder.',
      },
      {
        question: 'Will I need a paid image API key?',
        answer:
          'Prompt-only skills need nothing extra. Skills that render images automatically typically require an API key (such as Google Gemini or OpenAI); every requirement is listed transparently on each skill page.',
      },
    ],
  },
  video: {
    heading: 'About Video & Audio Skills',
    summary:
      'Video and audio skills cover short-form hooks and storyboards, AI video prompting, automated subtitle generation, podcast scripting and production, whiteboard explainers, and FFmpeg-powered editing workflows for YouTube, TikTok, and Douyin creators.',
    faqHeading: 'Video & Audio FAQ',
    faq: [
      {
        question: 'What local tools do video and audio skills commonly need?',
        answer:
          'Scriptwriting and prompt skills need nothing extra. Skills that cut clips, burn subtitles, or render MP4 files typically rely on free command-line tools like FFmpeg or Python, which are listed on each skill page.',
      },
      {
        question: 'Can these skills work with my existing video or audio files?',
        answer:
          'Yes. Because agents like Claude Code and Codex run locally, editing, transcription, and subtitle skills can read files directly from your working folder and export updated clips or SRT files.',
      },
    ],
  },
  social: {
    heading: 'About Social Media & Marketing Skills',
    summary:
      'Social media and marketing skills encode platform-specific formatting, hook structures, newsletter workflows, SEO/GEO content audits, and campaign positioning for X, LinkedIn, Xiaohongshu, WeChat Official Accounts, YouTube, and independent blogs.',
    faqHeading: 'Social Media & Marketing FAQ',
    faq: [
      {
        question: 'Do these skills auto-post to my social accounts?',
        answer:
          'BestSkills excludes bot-like account automation and scraping. Listed skills focus on drafting, structuring, scoring, and formatting posts, threads, newsletters, and marketing copy that you review and publish yourself.',
      },
      {
        question: 'Which platforms are covered in this category?',
        answer:
          'You will find dedicated skills for X (Twitter), LinkedIn, Xiaohongshu (RedNote), WeChat Official Accounts, newsletters, e-commerce listings, and search/AI SEO.',
      },
    ],
  },
  office: {
    heading: 'About Office & Documents Skills',
    summary:
      'Office and document skills automate everyday knowledge work: executive PowerPoint decks, Word reports, Excel financial models, PDF processing, meeting notes, invoices, and structured business briefings—without forcing you to wrestle with formatting by hand.',
    faqHeading: 'Office & Documents FAQ',
    faq: [
      {
        question: 'Do PowerPoint and Excel skills require Microsoft Office installed?',
        answer:
          'Most listed skills generate standard .pptx, .docx, .xlsx, or .pdf files using open-source Python or Node.js libraries, so they work on macOS, Windows, and Linux without Microsoft Office installed.',
      },
      {
        question: 'Can I reuse my company template or existing slides?',
        answer:
          'Several deck and document skills read an existing PPTX or DOCX template to preserve your brand layout, fonts, and slide master when creating new pages.',
      },
    ],
  },
  learning: {
    heading: 'About Research & Learning Skills',
    summary:
      'Research and learning skills guide your AI agent through deep literature reviews, arXiv paper breakdowns, citation verification, academic figure planning, Socratic tutoring, spaced-repetition flashcards, and structured reading notes.',
    faqHeading: 'Research & Learning FAQ',
    faq: [
      {
        question: 'How do academic research skills reduce hallucinated citations?',
        answer:
          'Many listed research skills enforce verification steps—checking arXiv, PubMed, Crossref, or your local PDFs directly—and require quoting exact passages or source files rather than inventing references.',
      },
      {
        question: 'Are these skills suitable for students as well as researchers?',
        answer:
          'Yes. The category spans graduate-level paper writing and peer-review checklists alongside accessible study tutors, Anki flashcard builders, and plain-language paper explainers.',
      },
    ],
  },
  life: {
    heading: 'About Productivity & Life Skills',
    summary:
      'Productivity and life skills apply structured frameworks to everyday personal decisions: ATS-friendly resumes, interview coaching, salary negotiation, personal finance analysis, travel itineraries, habit tracking, daily planning, and practical life checklists.',
    faqHeading: 'Productivity & Life FAQ',
    faq: [
      {
        question: 'Does my personal data stay private when using these skills?',
        answer:
          'Skills run inside your own AI agent using files on your local computer rather than uploading your resume, budget, or notes to a third-party directory server.',
      },
      {
        question: 'Do productivity skills need external accounts or subscriptions?',
        answer:
          'Most resume, interview, planning, and decision-making skills are pure instruction packs that require nothing beyond your AI agent. Any optional integration is noted under What you need.',
      },
    ],
  },
};

const zh: GuidesByCategory = {
  writing: {
    heading: '关于「写作与润色」技能',
    summary:
      '本分类收录可直接安装到 Claude Code、Codex 或 Cursor 的独立写作技能，涵盖深度长文、去 AI 味润色、小说创作、商业文案与精准翻译。内置明确的风格规范、禁用套话清单与多轮审校流程，不必每次对话都重复粘贴冗长要求。',
    faqHeading: '写作与润色常见问题',
    faq: [
      {
        question: '安装写作技能和直接让 AI 写文章有什么区别？',
        answer:
          '直接提问容易产出千篇一律的“AI 腔”结构和套话。精选写作技能把成熟的编辑手册、结构模板与多轮自检规则固化进工作流，让 AI 先列提纲、再成稿、最后逐项去腔润色。',
      },
      {
        question: '这些写作技能支持中文创作吗？',
        answer:
          '大部分技能支持多语言通用，同时有大量专为中文公众号、网文、学术及职场写作设计的技能，每篇详情页都会注明主要适用语言。',
      },
    ],
  },
  design: {
    heading: '关于「设计与封面」技能',
    summary:
      '设计与封面技能能把自然语言需求转化为文章封面、活动海报、视频缩略图、信息图、逻辑架构图与品牌视觉规范，大多直接输出可编辑的 SVG、HTML 或高清 PNG，兼顾留白、字体层级与配色克制。',
    faqHeading: '设计与封面常见问题',
    faq: [
      {
        question: '使用设计类技能需要安装 Photoshop 或 Figma 吗？',
        answer:
          '大多数技能可直接生成独立的 HTML、SVG、Excalidraw 或 PNG 文件，无需付费设计软件；若需要无头浏览器截图或外部生图 API，详情页右侧「使用前提」会提前标注。',
      },
      {
        question: '可以指定自己的品牌色和版式比例吗？',
        answer:
          '可以。多数封面、海报与图表技能在生成前都会让你用自然语言指定比例（如 16:9、3:4、2.35:1）、主色调和目标风格。',
      },
    ],
  },
  image: {
    heading: '关于「AI 绘图与修图」技能',
    summary:
      'AI 绘图与修图技能沉淀了结构化提示词工程、光影镜头词库、插画绘本风格、漫画分镜与图片后处理流程，帮助你稳定控制角色一致性、构图层次与成片质感。',
    faqHeading: 'AI 绘图与修图常见问题',
    faq: [
      {
        question: '这些技能是直接出图还是生成提示词？',
        answer:
          '两类都有：提示词类技能会输出结构化英文/中文 Prompt 供 Midjourney、Flux、Gemini 等模型使用；脚本类技能则可直接调用图像 API 将成品 PNG 保存到本地目录。',
      },
      {
        question: '是否必须配置付费 API Key？',
        answer:
          '纯提示词与构图指导技能无需额外密钥；自动出图类技能通常需要 Gemini 或 OpenAI 等模型 API Key，每篇详情页均会清晰列明。',
      },
    ],
  },
  video: {
    heading: '关于「视频与音频」技能',
    summary:
      '视频与音频技能覆盖短视频爆款钩子与脚本、分镜与 AI 视频提示词、白板科普动画、播客制作、自动字幕及基于 FFmpeg 的本地剪辑流水线，适合 YouTube、抖音、B 站与播客创作者。',
    faqHeading: '视频与音频常见问题',
    faq: [
      {
        question: '视频与音频技能通常需要什么本地环境？',
        answer:
          '脚本、分镜和提示词类技能零依赖即可使用；涉及剪辑、压制字幕或导出 MP4 的技能一般依赖免费的 FFmpeg 或 Python，详情页都会提前列出。',
      },
      {
        question: '可以直接处理我电脑上的本地视频或录音文件吗？',
        answer:
          '可以。在 Claude Code、Codex 或 Cursor 等本地助手中运行技能时，它们能直接读取工作目录下的音视频文件并导出剪辑成品或 SRT 字幕。',
      },
    ],
  },
  social: {
    heading: '关于「社媒与营销」技能',
    summary:
      '社媒与营销技能沉淀了小红书、微信公众号、X（Twitter）、LinkedIn、Newsletter 与独立博客的平台排版规范、选题钩子、SEO/GEO 优化和增长策略，帮你把灵感高效打磨成可发布的优质内容。',
    faqHeading: '社媒与营销常见问题',
    faq: [
      {
        question: '这些技能会自动登录账号群发或刷量吗？',
        answer:
          '不会。BestSkills 刻意排除了机器人自动养号、绕过风控与抓取登录态页面的技能，收录内容专注在选题、撰写、评分、排版与合规增长策略上，由你审核后再发布。',
      },
      {
        question: '覆盖哪些国内外主流平台？',
        answer:
          '既覆盖小红书、微信公众号、抖音等中文平台，也覆盖 X、LinkedIn、YouTube、Substack Newsletter 及海外 SEO/GEO 场景。',
      },
    ],
  },
  office: {
    heading: '关于「办公与文档」技能',
    summary:
      '办公与文档技能专注解决高频职场任务：咨询级 PowerPoint 演示文稿、Word 报告、Excel 财务与数据表格、PDF 提取合并、会议纪要与发票整理，让你把精力留在内容逻辑而非繁琐排版上。',
    faqHeading: '办公与文档常见问题',
    faq: [
      {
        question: '制作 PPT 或 Excel 需要本机安装 Microsoft Office 吗？',
        answer:
          '绝大多数技能使用开源 Python 或 Node.js 库直接生成标准 .pptx、.docx、.xlsx 或 .pdf 文件，在 macOS、Windows 和 Linux 上无需安装 Office 即可运行。',
      },
      {
        question: '可以沿用公司现有的 PPT 模板吗？',
        answer:
          '多款幻灯片与文档技能支持读取你现有的 PPTX/DOCX 模板母版，按既有配色与版式扩写新页面。',
      },
    ],
  },
  learning: {
    heading: '关于「研究与学习」技能',
    summary:
      '研究与学习技能协助你完成深度文献综述、arXiv 论文精读拆解、引文真实性核验、学术配图规划、苏格拉底式辅导、Anki 记忆卡片与读书笔记整理，适合学生、科研人员与终身学习者。',
    faqHeading: '研究与学习常见问题',
    faq: [
      {
        question: '学术研究类技能如何减少参考文献幻觉？',
        answer:
          '许多研究技能内置核验步骤，会优先检索 arXiv、PubMed、Crossref 或直接读取你提供的本地 PDF，并要求对照原文或源码路径引用，避免凭空编造文献。',
      },
      {
        question: '非科研专业的普通学习者能用吗？',
        answer:
          '当然可以。除学术写作与审稿工具外，本分类还包含互动式学科导师、长文/视频提炼总结与间隔重复闪卡制作等日常学习技能。',
      },
    ],
  },
  life: {
    heading: '关于「效率与生活」技能',
    summary:
      '效率与生活技能把专业方法论应用到个人事务中：ATS 友好型简历定制、模拟面试与谈薪辅导、个人财务与投资框架、旅行行程规划、每日复盘以及健康习惯养成。',
    faqHeading: '效率与生活常见问题',
    faq: [
      {
        question: '处理简历或个人财务信息安全吗？',
        answer:
          '技能直接安装在你自己的 AI 助手本地目录中运行，简历、账单或个人计划文件均保存在你的本地电脑，BestSkills 不会收集或托管任何用户数据。',
      },
      {
        question: '这类技能需要额外注册账号或付费订阅吗？',
        answer:
          '绝大多数求职、规划与决策类技能都是纯指令包，装好即可直接使用；少数涉及外部服务的都会在详情页「使用前提」写明。',
      },
    ],
  },
};

const ja: GuidesByCategory = {
  writing: {
    heading: '「執筆・編集」スキルについて',
    summary:
      'Claude Code、Codex、Cursor にそのまま導入できる独立した執筆・推敲スキルを収録しています。編集ルール集、AI っぽい表現の除去チェックリスト、物語構成、自然な翻訳ワークフローを組み込み、毎回長い指示を書かずに高品質な文章を作成できます。',
    faqHeading: '執筆・編集のよくある質問',
    faq: [
      {
        question: '普通に AI へ頼むのと何が違いますか？',
        answer:
          '通常のプロンプトでは画一的な構成や決まり文句が出やすくなります。執筆スキルは明確な文体ルールや段階的な推敲プロセスを組み込んでいるため、一貫した編集品質を保てます。',
      },
      {
        question: '日本語の文章作成にも使えますか？',
        answer:
          '多くのスキルは多言語で利用でき、日本語や中国語など特定言語に特化したスキルもあります。対象言語は各スキルページで事前に確認できます。',
      },
    ],
  },
  design: {
    heading: '「デザイン・カバー」スキルについて',
    summary:
      '記事カバー、ポスター、サムネイル、図解、インフォグラフィック、ブランドガイドラインを自然言語から設計するスキルを集めています。編集しやすい SVG や HTML、PNG 出力に対応し、余白や配色バランスを整えます。',
    faqHeading: 'デザイン・カバーのよくある質問',
    faq: [
      {
        question: 'Photoshop や Figma は必要ですか？',
        answer:
          '多くはエージェント単体で HTML、SVG、Excalidraw、PNG を直接生成するため有料デザインソフトは不要です。ブラウザ描画や API が必要な場合は「必要な環境・前提」に記載しています。',
      },
      {
        question: 'ブランドカラーやサイズ比は指定できますか？',
        answer:
          'はい。アスペクト比やブランドカラー、フォント方針を普段の言葉で伝えるだけでレイアウトに反映できます。',
      },
    ],
  },
  image: {
    heading: '「AI 画像・写真」スキルについて',
    summary:
      '構造化プロンプト設計、ライティングやレンズ指定、イラスト・漫画のコマ割り、写真編集ワークフローをまとめたスキル群です。キャラクターの一貫性や狙い通りの画風を再現しやすくなります。',
    faqHeading: 'AI 画像・写真のよくある質問',
    faq: [
      {
        question: '画像を直接生成するのですか、プロンプトを作るのですか？',
        answer:
          '両方あります。Midjourney 等に貼るプロンプトを設計するスキルと、API 経由で PNG を直接保存するスキルがあります。',
      },
      {
        question: '有料の画像生成 API キーが必要ですか？',
        answer:
          'プロンプト設計のみのスキルは追加費用なしで動作します。自動生成を行うスキルは Gemini や OpenAI などの API キーが必要になる場合があり、詳細ページに明記しています。',
      },
    ],
  },
  video: {
    heading: '「動画・音声」スキルについて',
    summary:
      'ショート動画のフック設計・台本作成、AI 動画プロンプト、ホワイトボード解説動画、ポッドキャスト制作、字幕生成、FFmpeg による編集自動化まで、動画・音声クリエイター向けのスキルを厳選しています。',
    faqHeading: '動画・音声のよくある質問',
    faq: [
      {
        question: '動画・音声スキルにはどのような環境が必要ですか？',
        answer:
          '台本やプロンプト作成スキルは追加ツール不要です。切り抜き、字幕焼き込み、MP4 出力を行うスキルは無料の FFmpeg や Python を使う場合があり、各ページに明記しています。',
      },
      {
        question: '手元の動画・音声ファイルを直接処理できますか？',
        answer:
          'はい。ローカルのエージェントから作業フォルダ内のファイルを読み込み、編集済み動画や SRT 字幕を出力できます。',
      },
    ],
  },
  social: {
    heading: '「SNS・マーケティング」スキルについて',
    summary:
      'X、LinkedIn、ニュースレター、ブログ SEO/GEO、各種 SNS 向けの投稿構成・フック設計・成長施策を体系化したスキルを掲載しています。媒体ごとの読まれ方に合わせて下書きを効率よく整えられます。',
    faqHeading: 'SNS・マーケティングのよくある質問',
    faq: [
      {
        question: 'SNS アカウントへ自動投稿するボットも含まれますか？',
        answer:
          'いいえ。スパム的な自動操作やログインページのスクレイピング系は除外しており、人間が確認して公開するための企画・執筆・最適化スキルのみ掲載しています。',
      },
      {
        question: 'どのプラットフォームに対応していますか？',
        answer:
          'X、LinkedIn、YouTube、ニュースレター、ブログ SEO に加え、小紅書（Xiaohongshu）や WeChat 向けスキルも幅広く網羅しています。',
      },
    ],
  },
  office: {
    heading: '「オフィス・資料作成」スキルについて',
    summary:
      'エグゼクティブ向け PowerPoint 資料、Word レポート、Excel モデル、PDF 変換・整理、議事録や請求書処理など、日々のデスクワークを効率化するスキルをまとめています。',
    faqHeading: 'オフィス・資料作成のよくある質問',
    faq: [
      {
        question: 'Microsoft Office が入っていなくても使えますか？',
        answer:
          '多くのスキルは Python や Node.js のオープンソースライブラリで標準の .pptx / .docx / .xlsx / .pdf を生成するため、Office 未導入でも利用できます。',
      },
      {
        question: '自社の既存テンプレートに合わせてスライドを増やせますか？',
        answer:
          'はい。既存の PPTX や DOCX テンプレートを読み込み、スライドマスターや配色を維持したまま新しいページを作成できるスキルもあります。',
      },
    ],
  },
  learning: {
    heading: '「リサーチ・学習」スキルについて',
    summary:
      '先行研究レビュー、arXiv 論文の分かりやすい解説、引用チェック、学術図表の設計、対話型チューター、Anki フラッシュカード、読書ノート整理まで、学生・研究者の学びを支えるスキルを厳選しています。',
    faqHeading: 'リサーチ・学習のよくある質問',
    faq: [
      {
        question: '研究スキルは架空の引用（ハルシネーション）を防げますか？',
        answer:
          'arXiv・PubMed・Crossref やローカル PDF を直接参照して検証する手順を組み込んだスキルが多く、根拠のない文献生成を抑えられます。',
      },
      {
        question: '研究者以外の学生や独学者でも活用できますか？',
        answer:
          'はい。論文執筆向けだけでなく、わかりやすい論文解説、語学・教科チューター、暗記カード作成などの学習スキルも豊富です。',
      },
    ],
  },
  life: {
    heading: '「仕事術・ライフ」スキルについて',
    summary:
      'ATS 対応の履歴書作成、面接対策、年収交渉、家計・資産管理、旅行プランニング、習慣化、日次計画など、個人の意思決定や暮らしを整える実践的なスキルを収録しています。',
    faqHeading: '仕事術・ライフのよくある質問',
    faq: [
      {
        question: '履歴書や家計などの個人データは安全ですか？',
        answer:
          'スキルはお使いのパソコン上の AI エージェント内で動作し、ローカルファイルを処理します。BestSkills 側に個人データが送信されることはありません。',
      },
      {
        question: '外部サービスの有料契約が必要ですか？',
        answer:
          '履歴書、面接、計画系スキルの大半は追加アカウント不要の純粋な手順パッケージです。外部連携が必要な場合は詳細ページに明記しています。',
      },
    ],
  },
};

const ko: GuidesByCategory = {
  writing: {
    heading: '글쓰기 및 편집 스킬 안내',
    summary:
      'Claude Code, Codex, Cursor에 바로 설치해 쓸 수 있는 독립형 글쓰기·윤문 스킬 모음입니다. 편집 규칙, AI 투 제거 체크리스트, 스토리텔링 프레임워크, 번역 워크플로가 내장되어 매번 긴 지침을 반복할 필요가 없습니다.',
    faqHeading: '글쓰기 및 편집 자주 묻는 질문',
    faq: [
      {
        question: '일반 AI 프롬프트와 무엇이 다른가요?',
        answer:
          '일반 요청은 뻔한 구조와 기계적인 문장이 나오기 쉽습니다. 글쓰기 스킬은 명확한 문체 기준, 금지 표현 목록, 다단계 퇴고 절차를 적용해 결과물 완성도를 높입니다.',
      },
      {
        question: '한국어 글쓰기에도 활용할 수 있나요?',
        answer:
          '대부분의 스킬은 다국어를 지원하며, 한국어·중국어·일본어 등 특정 언어 문체에 특화된 스킬도 포함되어 있습니다. 주 대상 언어는 각 상세 페이지에 안내됩니다.',
      },
    ],
  },
  design: {
    heading: '디자인 및 커버 스킬 안내',
    summary:
      '자연어 브리프만으로 아티클 표지, 포스터, 썸네일, 인포그래픽, 다이어그램, 브랜드 가이드라인을 제작하는 스킬들입니다. 편집 가능한 SVG, HTML, PNG 출력을 지원해 깔끔한 여백과 타이포그래피 계층을 유지합니다.',
    faqHeading: '디자인 및 커버 자주 묻는 질문',
    faq: [
      {
        question: 'Photoshop이나 Figma가 필요한가요?',
        answer:
          '대부분의 디자인 스킬은 유료 디자인 툴 없이 에이전트에서 바로 HTML, SVG, Excalidraw, PNG 파일을 생성합니다. 브라우저 렌더러나 API가 필요하면 "필요한 준비물"에 미리 표기됩니다.',
      },
      {
        question: '브랜드 컬러와 화면 비율을 맞출 수 있나요?',
        answer:
          '네. 원하는 비율, 브랜드 색상, 분위기 키워드를 일상 언어로 알려주면 레이아웃에 맞춰 적용해 줍니다.',
      },
    ],
  },
  image: {
    heading: 'AI 이미지 및 사진 스킬 안내',
    summary:
      '구조화된 프롬프트 설계, 조명·카메라 어휘, 일러스트 및 만화 연출, 사진 보정 워크플로를 담은 스킬 카테고리입니다. 일관된 캐릭터와 원하는 화풍을 안정적으로 재현할 수 있습니다.',
    faqHeading: 'AI 이미지 및 사진 자주 묻는 질문',
    faq: [
      {
        question: '이미지를 직접 생성하나요, 프롬프트만 만들어 주나요?',
        answer:
          '두 가지 모두 있습니다. Midjourney·Flux용 구조화 프롬프트를 출력하는 스킬과, 이미지 모델 API를 호출해 PNG를 폴더에 직접 저장하는 스킬이 함께 수록되어 있습니다.',
      },
      {
        question: '유료 이미지 API 키가 꼭 필요한가요?',
        answer:
          '프롬프트 설계 전용 스킬은 별도 키가 필요 없습니다. 자동 렌더링 스킬은 Gemini나 OpenAI 등 API 키가 필요할 수 있으며 각 페이지에 투명하게 안내됩니다.',
      },
    ],
  },
  video: {
    heading: '영상 및 오디오 스킬 안내',
    summary:
      '숏폼 훅과 대본, AI 영상 프롬프트, 화이트보드 설명 영상, 팟캐스트 제작, 자동 자막, FFmpeg 기반 로컬 편집 자동화까지 YouTube·TikTok 크리에이터를 위한 스킬을 엄선했습니다.',
    faqHeading: '영상 및 오디오 자주 묻는 질문',
    faq: [
      {
        question: '영상·오디오 스킬은 어떤 도구가 필요한가요?',
        answer:
          '대본·스토리보드·프롬프트 스킬은 추가 설치가 필요 없습니다. 컷 편집, 자막 삽입, MP4 렌더링 스킬은 무료 FFmpeg나 Python을 사용하는 경우가 많으며 상세 페이지에 명시되어 있습니다.',
      },
      {
        question: '내 컴퓨터에 있는 영상이나 음성 파일을 바로 편집할 수 있나요?',
        answer:
          '네. 로컬 에이전트에서 작업 폴더의 미디어 파일을 직접 읽어 편집본이나 SRT 자막 파일로 내보낼 수 있습니다.',
      },
    ],
  },
  social: {
    heading: '소셜 미디어 및 마케팅 스킬 안내',
    summary:
      'X, LinkedIn, 뉴스레터, 블로그 SEO/GEO, 글로벌 SNS 플랫폼에 맞춘 게시물 구조, 훅 공식, 캠페인 포지셔닝을 담은 스킬 모음입니다.',
    faqHeading: '소셜 미디어 및 마케팅 자주 묻는 질문',
    faq: [
      {
        question: '계정에 자동으로 글을 올리는 봇도 포함되어 있나요?',
        answer:
          '아니요. 스팸성 계정 자동화나 로그인 페이지 스크래핑 도구는 제외했습니다. 직접 검토하고 발행할 초안 작성, 구조화, 최적화 스킬만 선별합니다.',
      },
      {
        question: '어떤 플랫폼을 다루나요?',
        answer:
          'X(Twitter), LinkedIn, YouTube, 뉴스레터, 블로그 SEO는 물론 샤오홍슈(Xiaohongshu)와 위챗 공식 계정용 스킬도 포함되어 있습니다.',
      },
    ],
  },
  office: {
    heading: '오피스 및 문서 스킬 안내',
    summary:
      '임원 보고용 PowerPoint 덱, Word 보고서, Excel 재무 모델, PDF 변환·분석, 회의록, 영수증 처리 등 매일 반복되는 문서 업무를 자동화하는 스킬을 모았습니다.',
    faqHeading: '오피스 및 문서 자주 묻는 질문',
    faq: [
      {
        question: 'Microsoft Office가 설치되어 있어야 하나요?',
        answer:
          '대부분 오픈소스 Python 또는 Node.js 라이브러리로 표준 .pptx, .docx, .xlsx, .pdf 파일을 생성하므로 Office가 없어도 macOS·Windows·Linux에서 동작합니다.',
      },
      {
        question: '회사 기존 PPT 템플릿에 맞춰 페이지를 추가할 수 있나요?',
        answer:
          '기존 PPTX·DOCX 템플릿을 읽어 슬라이드 마스터와 브랜드 색상을 유지한 채 새 페이지를 만들어 주는 스킬도 포함되어 있습니다.',
      },
    ],
  },
  learning: {
    heading: '리서치 및 학습 스킬 안내',
    summary:
      '문헌 조사, arXiv 논문 해설, 인용 검증, 학술 도표 기획, 소크라테스식 튜터링, Anki 플래시카드, 독서 노트 요약까지 학생과 연구자의 학습 효율을 높이는 스킬을 엄선했습니다.',
    faqHeading: '리서치 및 학습 자주 묻는 질문',
    faq: [
      {
        question: '학술 스킬은 가짜 인용(환각)을 줄이는 데 도움이 되나요?',
        answer:
          'arXiv, PubMed, Crossref 또는 로컬 PDF 원문을 직접 조회·대조하는 검증 단계를 강제하는 스킬이 많아 허위 참고문헌 생성을 크게 줄여 줍니다.',
      },
      {
        question: '전문 연구원이 아닌 일반 학습자도 쓸 수 있나요?',
        answer:
          '네. 학술 논문 작성뿐 아니라 쉬운 논문 해설, 과목별 튜터, Anki 암기 카드 생성 등 일상 학습용 스킬도 풍부합니다.',
      },
    ],
  },
  life: {
    heading: '생산성 및 라이프 스킬 안내',
    summary:
      'ATS 친화적 이력서 작성, 모의 면접과 연봉 협상, 개인 재무 분석, 여행 일정 설계, 습관 관리, 일일 플래닝 등 일상의 중요한 결정을 체계적으로 돕는 스킬 모음입니다.',
    faqHeading: '생산성 및 라이프 자주 묻는 질문',
    faq: [
      {
        question: '이력서나 가계부 같은 개인정보는 안전하게 처리되나요?',
        answer:
          '스킬은 사용자 컴퓨터의 AI 에이전트 안에서 로컬 파일을 바탕으로 동작하며, BestSkills 서버로 개인 데이터가 업로드되지 않습니다.',
      },
      {
        question: '외부 유료 구독이 필요한가요?',
        answer:
          '이력서, 면접, 일정·의사결정 스킬 대부분은 별도 계정 없이 바로 쓸 수 있는 순수 지침 패키지입니다. 선택적 연동이 필요하면 상세 페이지에 안내됩니다.',
      },
    ],
  },
};

const GUIDES: Record<Locale, GuidesByCategory> = { en, zh, ja, ko };

export function getCategoryGuide(locale: Locale, categoryId: CategoryId): CategoryGuide {
  return GUIDES[locale][categoryId];
}
