/**
 * Build the skills catalog from GitHub.
 *
 * The site lists skills for everyday users (writing, design, video, office work...)
 * found in public GitHub repositories with at least MIN_STARS stars. Skill files are
 * NOT copied into the site; each skill page links to GitHub and shows install commands.
 *
 * Two stages:
 *
 *   pnpm fetch-skills pool [--repos=800] [--review-per-repo=10]
 *     Search repos, scan the most-starred ones for SKILL.md, drop mirrors / internal /
 *     example skills and copies, then write .cache/skills-pipeline/pool.json plus
 *     review-input.tsv: the candidates that still need an audience review.
 *
 *   pnpm fetch-skills review-input [--review-min-stars=2000] [--review-per-repo=10]
 *     Rewrite review-input.tsv from the existing pool, e.g. to review the next star tranche.
 *
 *   pnpm fetch-skills select [--limit=100] [--per-repo=3]
 *     Read data/skill-review.json (audience + category per candidate), keep the
 *     "general" audience skills, cap each repo, rank by stars and write
 *     data/skills-catalog.json. Each selected SKILL.md is copied to
 *     .cache/skills-pipeline/skillmd/<id>.md for writing the long-form intros
 *     in data/intros/<id>.json.
 *
 * Uses GITHUB_TOKEN, or the `gh` CLI login. --refresh ignores the cached repo search
 * and git trees in .cache/skills-pipeline/. File contents are cached by blob SHA.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { createHash } from 'node:crypto';
import { parse as parseYaml } from 'yaml';
import { githubApi, githubGraphql, githubRaw, mapPool, sleep } from './lib/github';
import { categorizeSkill } from './lib/categorize';

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const argv = process.argv.slice(2);
const argValue = (name: string) => argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];

const MODE = argv.find((a) => !a.startsWith('--')) ?? 'pool';
const MIN_STARS = Number(argValue('min-stars') ?? 100);
/** How many skill-bearing repos (most-starred first) the pool covers. */
const POOL_REPOS = Number(argValue('repos') ?? 800);
/** Max candidates per repo sent to the audience review (README order). */
const REVIEW_PER_REPO = Number(argValue('review-per-repo') ?? 10);
/** Only queue candidates from repos with at least this many stars for review (review in tranches). */
const REVIEW_MIN_STARS = Number(argValue('review-min-stars') ?? 0);
const LIMIT = Number(argValue('limit') ?? 100);
const PER_REPO = Number(argValue('per-repo') ?? 3);
const REFRESH = argv.includes('--refresh');

/** Repos with more SKILL.md files than this are registries/mirrors of other people's skills. */
const MIRROR_LIMIT = 200;

const ROOT = path.join(__dirname, '..');
const CACHE_DIR = path.join(ROOT, '.cache', 'skills-pipeline');
const TREE_CACHE_DIR = path.join(CACHE_DIR, 'trees');
const BLOB_CACHE_DIR = path.join(CACHE_DIR, 'blobs');
const SKILLMD_DIR = path.join(CACHE_DIR, 'skillmd');
const POOL_FILE = path.join(CACHE_DIR, 'pool.json');
const REVIEW_INPUT_FILE = path.join(CACHE_DIR, 'review-input.tsv');
const REVIEW_FILE = path.join(ROOT, 'data', 'skill-review.json');
const CATALOG_FILE = path.join(ROOT, 'data', 'skills-catalog.json');

/** Repository searches; each is split by star range to stay under the 1000-result cap. */
const SEARCH_QUERIES = [
  'topic:claude-skills',
  'topic:agent-skills',
  'topic:claude-code-skills',
  'topic:claude-skill',
  'topic:agentskills',
  'topic:skills-md',
  'topic:anthropic-skills',
  'topic:codex-skills',
  'topic:ai-skills',
  'topic:skill-md',
  'topic:claude-agent-skills',
  'topic:cursor-skills',
  'topic:skills claude',
  'topic:skills agent',
  '"claude skills" in:name,description,readme',
  '"agent skills" in:name,description',
  '"claude skill" in:name,description',
  '"SKILL.md" in:description,readme',
  'skills in:name claude in:description',
  'skill in:name claude in:description',
];
const STAR_RANGES = ['100..149', '150..249', '250..499', '500..999', '1000..2999', '>=3000'];

const SKIP_DIR_SEGMENTS = new Set([
  'node_modules', '.git', '__pycache__', '.venv', 'venv', 'dist', 'build', '.next', 'coverage',
  '.idea', '.vscode', '.pytest_cache', '.mypy_cache', 'site-packages',
]);

/**
 * Skill folders under these path segments are samples, fixtures, docs, or skills bundled
 * inside an app for its own runtime, not standalone skills.
 */
const NON_SKILL_SEGMENT =
  /^(examples?|samples?|sample[-_]skills|example[-_]skills|tests?|__tests__|fixtures?|templates?|cookbook|demos?|docs?|test-?data|tutorials?|benchmarks?|prototypes?|bundled|builtin|builtin[-_]skills|internal[-_]skills|_?default[-_]skills|agent-harness|backend|archived?|deps|vendor(ed)?|third[-_]party|references?)$/i;

/**
 * The catalog is for independent creators' skills. Skills published by large companies
 * (usually tied to their own product or platform) are left out, as are tutorial repos
 * whose skills are teaching examples. Matched case-insensitively against the repo owner
 * or the full repo name.
 */
const EXCLUDED_SOURCES = new Set(
  [
    'anthropics', 'google', 'googleworkspace', 'google-research', 'google-gemini', 'googleapis',
    'microsoft', 'openai', 'cursor', 'vercel', 'vercel-labs', 'cloudflare', 'github', 'aws',
    'awslabs', 'meta', 'facebookresearch', 'huggingface', 'nvidia', 'apple', 'stripe',
    'bytedance', 'larksuite', 'alibaba', 'antvis', 'agentscope-ai', 'tencent', 'baidu',
    'minimax-ai', 'genspark-ai', 'heygen-com', 'opendatalab', 'cherryhq', 'firecrawl',
    'chromedevtools', 'langgenius', 'lobehub', 'paperclipai', 'iflytek', 'opensensenova', 'fireredteam',
    'google-deepmind',
    // tutorial repos whose skills are teaching examples
    'luongnv89/claude-howto', 'shanraisshan/claude-code-best-practice', 'eigent-ai/eigent',
    'zebbern/claude-code-guide', 'xianyu110/awesome-openclaw-tutorial', 'jjyaoao/helloagents',
    'lhfer/claude-howto-zh-cn', 'tinyfish-io/tinyfish-cookbook',
    'forceinjection/ai-fundamentals',
    // skills that only work inside one app's runtime
    'calesthio/openmontage', 'zhayujie/cowagent', 'leon-ai/leon', 'danielmiessler/lifeos',
    'spinabot/brigade', 'neilsonnn/image-blaster', 'nexmoe/vidbee', 'thinkinaixyz/deepchat',
    'nightly-labs/openbot', 'shareai-lab/kode-cli', 'marker-inc-korea/autorag', 'breferrari/obsidian-mind',
    'wendy7756/ai-video-transcriber', 'taylorwilsdon/google_workspace_mcp', 'nexu-io/nexu',
    'blazickjp/arxiv-mcp-server',
    // skills whose main job is driving one product's own app, CLI or paid API
    'laofeng-mouse/flyingmouse-format', 'ginobefun/bestblogs', 'scrapecreators', 'dingtalk-real-ai',
    // collections of sample agents, and coding harnesses with bundled helper skills
    'mergisi/awesome-openclaw-agents', 'parcadei/continuous-claude-v3',
    // skill sources a plugin generates into your notes vault, not standalone skills
    'agenticnotetaking/arscontexta',
    // health advice delivered as a practitioner persona
    'jangviktor-web/nihaixia', 'juneyaooo/nihaisha-nishi-tcm',
    // entry points or parts of a larger suite that do not work when installed alone
    'zenstory-ai/drama-skills', 'gnekt/my-brain-is-full-crew', 'imraywang/wewrite', 'ar9av/obsidian-wiki',
    'aipoch/open-science',
    // repackaged copies: Anthropic's artifact formats, and Yuan1z0825/nature-skills
    'jimliu/baoyu-design', 'galaxy-dawn/claude-scholar',
    // need a paid account or API that the skill description leaves out
    'nowork-studio/notfair-plugin', 'geekjourneyx/md2wechat-skill', 'davidondrej/skills', 'feitangyuan/onetake',
    // thin one-page prompts that mainly promote the author's connector
    'irinabuht12-oss/marketing-skills',
    // hard-coded to the author's own machine, or heavy installers aimed at technical users
    'mitsuhiko/agent-stuff', 'joeseesun/qiaomu-anything-to-notebooklm', 'jordan-gibbs/hyperresearch',
    'wubing2023/paperspine', '0xnyk/council-of-high-intelligence',
    // licence forbids the work use the skill is built for
    'gordensun/gordenpptskill',
    // rules written for software documentation
    'aminblg/simpleenglish',
    // companions to one product's app, CLI, MCP server or hosted service
    'agentchengfeng/chengfeng-videocut-skills', 'narratorai-studio/narrator-ai-cli-skill', 'public-clis/twitter-cli',
    'openags/paper-search-mcp', '0xsline/openchatcut', 'alphagbm/skills', 'digitalinnovationone/dio-agent',
    'badlogic/pi-skills', 'pinvou/pinvou-agent', 'heshengtao/super-agent-party',
    'supreme-gg-gg/instagram-cli', 'leanmcp/gateway-skills', 'zhuyansen/new-term-radar',
    'scenario-labs',
    // translations or collections of other authors' skills
    'xu-xiang/everything-claude-code-zh', 'prat011/awesome-llm-skills', 'kiterlin/anti-defensive-writing',
    'momozi1996/awesome-ai-persona-skills',
    // a fork of bradautomates/claude-video's watch, which is listed; an EasyRead app companion
    'taoufik123-collab/claude-watch', 'edwardxlai/easyread',
    // skills bundled inside an app, a company framework or a product playground
    'openakita/openakita', 'freestylefly/wechatbridge', 'trpc-group', 'actionbook/actionbook',
    // personal agent configuration repos, and companions to a code library
    'pedrohcgs/claude-code-my-workflow', 'feiskyer/claude-code-settings', 'kennethreitz/pytheory',
    'fcakyon/claude-codex-settings', 'openlair/dr-claw', 'mateaix/mateclaw',
    'huangserva/skill-prompt-generator', 'coderwanfeng/python-office', 'prismer-ai/prismercloud',
    'openraiser/nanoresearch', 'https-deeplearning-ai/sc-agent-skills-files',
    // need the rest of their suite, the author's own assets, or Windows PowerPoint to run
    'mromidev/claude-animated-shorts', 'huang-sir1/radiology-skills', 'huangkiki/dailypaper-skills',
    'andyhuo520/digital-human-koubo', 'gabberflast/academic-pptx-skill', 'lixiaoxiao9888-create/manju-laoli-skill',
    'ziguishian/xhs-visual-director-skill', 'crazyykhllc-bit/cyberppt', 'echris6/motion-video-kit',
    'undefined-ui/second-brain-os', 'nomadamas/slides-grab', 'chubbyguan/chubbyskills', 'iamzifei/show-me-the-money',
    'pengjunchi0/codex-visio-paper-figure-skill', 'spark-to-paper-skills/paperjury', 'rohunvora/x-research-skill',
    'adithya-s-k/manim_skill', 'renezander030/capcut-cli', 'shang-zhu/violin', 'jackwener',
    // half of it is a copy of blader/humanizer, which is listed
    'mikiarlo3/ai-copywriter',
    // no longer maintained
    'vibe-motion/skills',
    // political leader persona
    'leezythu/maoxuan-skill',
    // fake-looking customer photos, bot-like account automation, scraping logged-in pages
    'liangdabiao/ecom-details-image', 'autoclaw-cc/xiaohongshu-skills', 'jesseovo/last30days-skill-cn',
    // writes whole competition papers
    'xiaomacoltai/math-modeling-skill',
    // developer workflow plugins and tool chains
    'rohitg00/pro-workflow', 'aldegad/sprite-gen', 'softaworks/agent-toolkit', 'yctimlin/mcp_excalidraw',
    // pickup-style dating advice persona
    'hotcoffeeshake/tong-jincheng-skill',
    // suites whose skills need the rest of the repo or plugin installed to work
    'agricidaniel/claude-blog', 'aaron-he-zhu/aaron-marketing-skills', 'romainsimon/paperasse',
    // repo no longer available on GitHub
    'cbrock84/headcount',
    // includes steps for getting past a platform's content moderation
    'liangdabiao/seedance2-storyboard-generator',
    // Python function lists that return raw data, aimed at developers
    'rkiding/awesome-finance-skills',
    // a third Seedance 2.0 prompt guide; two are already listed
    'songguoxs/seedance-prompt-skill',
    // an edit kit that bundles other authors' skills (HeyGen's hyperframes, ConardLi's motion-showreel)
    'nateherkai/herk-edit-kit',
    // only runs through OpenClaw's built-in browser, or through the author's own toolkit repo
    'xiangyu-cas/xiaohongshu-ops-skill', 'digitalsamba/claude-code-video-toolkit',
    'gnipbao/story-to-handdrawn-video', 'weizhena/deep-research-skills', 'getkimchi/kimchi',
    'ginlix-ai/langalpha', 'hao0321/video-autopilot-kit',
    // pins a model id that does not exist
    'op7418/youtube-clipper-skill',
    // a company's own booking service, and sample skills of an agent platform
    'tourmind-com', 'francyjglisboa/agent-skills-platform',
    // command-line wrappers that need a separate per-app harness installed first
    'hkuds/cli-anything',
    // a skill generator whose books/ folder holds showcase output, not maintained skills
    'kangarooking/cangjie-skill',
    // ports or repackaged copies of another repo already listed
    'imbad0202/academic-research-skills-codex', 'anbeime/skill',
    // built to strip AI-provenance watermarks
    'guillaumemeyer/watermarks-remover',
    // audit round 1 (1,000-skill expansion): suites, app-bound, product companions, copies, or non-standalone
    '0antique/auto-visio-helper', '0xquqi/sun-skill', '1370998960-del/https-github.com-emily2040-seedance-2.0',
    '863401402/she-love-me', 'aaa-ee/mcd-budget-planner', 'aboard-io/tinylittleoffice',
    'abubakrchan/product-launch-motion', 'adongwanai/learn-workbuddy', 'affitor/affiliate-skills',
    'afk-surf/openbridge', 'agentteam-taichuai/scienceclaw', 'agricidaniel/chatgpt-seo',
    'aiworkskills/wechat-article-skills', 'akcodez/higgsfield-claude-skills', 'alaliqing/claude-paper',
    'alchaincyf/trump-skill', 'alirezarezvani/claude-code-skill-factory', 'alpacalabsllc/skills-for-architects',
    'andrew-shwetzer/career-ops-plugin-do-not-fork-currently-updating-v2-', 'anil-matcha/vox-ai-motion-graphics-generator', 'appariciojunior/video-editor-skills',
    'artemchuikin/youtube-skills', 'artemnovitckii/claude-animation-skills', 'artemxtech/personal-os-skills',
    'atian-create/lingzao-skill', 'atlascloudai/awesome-seedance-2.5-prompts-skills', 'autoclaw-cc/xiaohongshu-mcp-skills',
    'aws-samples/amazon-bedrock-agents-healthcare-lifesciences', 'backtthefuture/huangshu', 'bam-bam-2/solo-skills',
    'beamuswayne/simp-skill', 'bentossell/visualise', 'bitwize-music-studio/claude-ai-music-skills',
    'blackbelttechnology/pi-agent-dashboard', 'blacktwist/social-media-skills', 'boom5426/nature-paper-skills',
    'borski/travel-hacking-toolkit', 'bradautomates/head-of-content', 'brikerman/skilless.ai',
    'buildfastwithai/gen-ai-experiments', 'bzdmathclub/bzd-math-modeling-skills', 'cafe3310/public-agent-skills',
    'cclank/lanshu-awesome-ai-video-kit', 'cclank/lanshu-waytovideo', 'channinglua/prax-agent',
    'cheneternity/research-vault-literature-retrieval', 'chenxiachan/xhs-claude-skills', 'claude-world/notebooklm-skill',
    'clawdotnet/openclaw.net', 'clipcat-ai/clipcat-skill', 'cnwu16/vedic-astro-skills',
    'coffe-d/shenlun.skill', 'cold-iq/coldiq-s-gtm-skills', 'community-access/accessibility-agents',
    'cookjohn/cnki-skills', 'cookjohn/gs-skills', 'coolqoo/1click-ecom-detailpage',
    'cosmicstack-labs/mercury-agent-skills', 'countbot-ai/countbot', 'cyberxiaowan/cyber-xiaowan',
    'cyc2002tommy/deep-research-agent', 'danium/lateral-thinking', 'danjdewhurst/story-skills',
    'davidbb-l/cinema-manager', 'davidhariri/life-system', 'dictation354/paper-fetch-skill',
    'dtsola/xiaoyaosearch', 'elmohq/elmo', 'emotixco/claude-skills-founder',
    'ertugrulakben/cashclaw', 'fal-ai-community/skills', 'fareedkhan-dev/claude-code-from-scratch',
    'fcakyon/labrat', 'feiskyer/codex-settings', 'felo-inc/felo-skills',
    'ferdinandobons/brand-docs', 'freestylefly/wesight', 'gtm-strategist/gtm-strategist-skills',
    'gupsammy/claudest', 'haimbeau1o/thesis-optimizer', 'hainrixz/editor-pro-max',
    'handsomezr-netizen/mathmodel-skill', 'hao0321/claude-skill-social-post', 'haohao-end/openagent',
    'haowjy/creative-writing-skills', 'harshaneel/humanize', 'hassancs91/claude-faceless-shorts-creator',
    'hassancs91/claude-youtube-editor', 'himovo/movo', 'hiyeshu/trip-map-builder',
    'hoodini/ai-agents-skills', 'horace-maxwell/horosa-skill', 'imlewc/video-to-subtitle-summary-skill',
    'indranilbanerjee/digital-marketing-pro', 'inference-sh/skills', 'ingar30/reviewer',
    'insiderx-pro/video-translator', 'janlaywss/hu-chenfeng-skill', 'jaycheng1103/chatgpt-video-editing-skills',
    'jihe520/social-push', 'jiji262/wechat-publisher', 'jimliu/illustrated-agent-skills',
    'jimliu/science-skills', 'kazukinagata/shinkoku', 'kennyzir/7deer_skills',
    'kianzzz/book-sales-video', 'kunchen1110/interviewradar', 'kunchenguid/whathappened',
    'langchain-ai/langgraph-101', 'laok775/jobflow-for-codex', 'lc2panda/wps-skills',
    'leastbit/claude_skills_zh-cn', 'leeguooooo/image-use', 'liangdabiao/claude-code-deep-research-main',
    'light0305/light-skills', 'liouhai/plot-is-all-you-need', 'liuhaisi2026212-maker/taishang-laojun',
    'liumengxuan04/vibe-resume', 'lmdhq-0420/researchpilot-skills', 'lupynow/math-modeling-skills',
    'm98/fluent', 'machina-sports/sports-skills', 'madhvantyagi/gnos',
    'magiccube/agentara', 'maktail/gemini-srt-translator', 'mapleshaw/seedance2.0-prompt-skill',
    'mediastormdev/dream-to-video-skill', 'megatroll222/vox-collage-broll', 'mingchen666/reviva',
    'minhnv0807/ai-business-skills', 'minicoohei/ai-agent-camp', 'moguzbulbul/blueprint-animation',
    'montageai/niwo-render-everything', 'moore-developers/moore-wechat-article-downloader', 'mpereira/macbook-playbook',
    'mr-funny/hbg-classical-poem-silk-video', 'mxyhi/ok-skills', 'n-tongxue/norman-skill',
    'next-1688/1688-finance-tax', 'nexu-io/codex-slides', 'nicholasspisak/second-brain',
    'ninehills/skills', 'noizai/skills', 'notque/vexjoy-agent',
    'oil-oil/video-publisher-skill', 'oleafly/oleafly', 'openminis/minisskills',
    'openvetta/open-vetta', 'openvort/openvort', 'orkas-ai/orkas-videostudio',
    'oxbshw/watch-skill', 'patrickfreyer/apple-mail-mcp', 'pluviobyte/video-production-skills',
    'proficientlyjobs/proficiently-claude-skills', 'qualcomm/qai-appbuilder', 'readwiseio/readwise-skills',
    'realkimbarrett/advertising-skills', 'realrossmanngroup/no_ai_slop_writing_rules', 'receptron/mulmoclaude',
    'redbaronyyyyy-eng/humanizer-zh-academic', 'rokpiy/auto-commenter', 'rss3208/visiomaster',
    'rtadewald/skills', 'ruvnet/bot-generator-bot', 'saberongo/public-domain-books-translation',
    'samadhifire/xinqingnian-maoxuan-skill', 'sangrokjung/claude-forge', 'sateezg/codex-bridge',
    'shiroeirin/comfyui-good-anima', 'simonw/research', 'snlabat/seo-geo-aeo-skill',
    'social-media-skills/skills', 'sourceweft/sourceweft', 'spytensor/openmozi',
    'stevenflanagan1/social-ai-team', 'stevesolun/ctx', 'stophobia/deerflow2.0-enhanced',
    'supercmohq/supercmo-skills', 'superhero-tech/super-brain', 'swarmclawai/swarmclaw',
    'syahiidkamil/software-engineer-ai-agent-atlas', 'taracodlabs/aiden', 'techflag/workdsh',
    'the-shy123456/thesis-docx', 'thu-sage/syll', 'thvroyal/kimi-skills',
    'tin-computer/tin', 'tl2012tl/comfyui-llama-te', 'tommy-yw/runbookhermes',
    'trailofbits/skills-curated', 'trustfuture/simon-skills', 'ucsandman/marketing-studio',
    'understudy-ai/understudy', 'unifapi-agent/agents', 'utopai-research/pai-code',
    'uu201/character-arc', 'vigorx777/content-collector-skill', 'viryazheng/recomby-geo',
    'vishalsachdev/canvas-mcp', 'vivy-yi/xiaohongshu-skills', 'w95/awesome-claude-corporate-skills',
    'waybarrios/opencode-power-pack', 'weizhuochun/douyin-live-recorder', 'wentorai/research-claw',
    'weponusa/teachany', 'willoscar/research-units-pipeline-skills', 'wjz-p/gemini-skill',
    'wp-a/nature-academic-search', 'wwwzhouhui/skills_collection', 'xbuilderlab/cheat-on-money',
    'xiao24bei/xiaobei-skill', 'xiaofenggan01/aigc-reduce', 'xiaohuailabs/xiaohu-video-translate',
    'xr843/master-skill', 'xu123-bob/baize', 'yan-labs/yan-skills',
    'yian6557/universal-content-intake', 'ymx10086/researchclaw', 'ynulihao/agentskillos',
    'yuanchen-home/cumcm-step-review', 'yuque/yuque-ecosystem', 'yzg1226/mcd-party-officer',
    'yzlin286-wq/deepscient', 'zhaihao118/micro-drama-skills', 'zhongkaifu/tensorsharp',
    'zimoliao/scholaraio', 'zjp1997720/wechat-article-search', 'zouchenzhen/thesis-defense-pptx-skill',
    'zubair-trabzada/ai-ads-claude', 'zyhsechub/chinese-thesis-workbench-skill',
    // audit round 2 (1,000-skill expansion): suites, app-bound, product companions, copies, or non-standalone
    '20240610ldx-hub/mao-chiang-wisdom-skills', 'afadtc/afa-dtc-skills', 'agents365-ai/zotero-cli-ai',
    'aiskilloftheweek/claude-ai-skill-of-the-week', 'alfadur7/llm-wiki-newsroom', 'amirmushichge/brand-system-skill',
    'appautomaton/document-skills', 'aronhy/tiktok-agent-skills', 'artemxtech/claude-code-obsidian-starter',
    'aubrey0806/relationship-ququ-skill', 'aws-samples/sample-strands-agent-with-agentcore', 'blotato-inc/blotato-skills',
    'bomx/distribb-skill', 'bonigarcia/context-engineering', 'bozhoudev/video-skills-toolkit',
    'cassette-editor/oh-my-cassette', 'chenjin-cmd/wechat-graphic-monetization', 'cosmicstack-labs/lazy-frames',
    'crazynomad/tutorial', 'cuongyd196/auto-compare-video', 'davidpc007/openclaw-marketing-skills',
    'daxaur/openpaw', 'dltsum/research-guard', 'dojocodinglabs/remotion-superpowers',
    'earlyaidopters/second-brain', 'efficientstreet/youtube-subscriptions-ingest', 'errrc/kaogong-shuati',
    'gainubi/wechat-skills', 'gazmagik/iso-24495', 'godot-fun/gai',
    'hiyeshu/codeck', 'huangserva/servasyy_skills', 'iamzifei/wechat-article-publisher-skill',
    'imgoodbai/goodable', 'iusztinpaul/ai-research-os-workshop', 'jayzeedesign/awesome-claude-skills',
    'joshzyj/open-scholar-skill', 'jtydhr88/music-composition-skills', 'juneyaooo/xhs-writer-skill',
    'kangarooking/agnes-free-model-skills', 'karanjot786/agent-skills-cli', 'kdeldycke/dotfiles',
    'kfchou/wiki-skills', 'like-attract/video-to-note', 'linxuan-sys/opencode-skills-chinese',
    'littleben/awesomeagentskills', 'llm-xiaoye/douyin-to-obsidian', 'lynnouo/yushio',
    'makevoid/motion-graphics-music-video-skill', 'makomakogo/fish-claude', 'mathbullet/skills',
    'mavcui/agent-skills-hunter', 'mayuqi-crypto/howtogetalongwithgirls', 'mchardyan/anti-ai-writer',
    'mduongvandinh/llm-wiki', 'modimihir07/agentic-os', 'mohamedabdallah-14/unslop',
    'mohamedameen-io/startupkit', 'nextlevelbuilder/skillx', 'nomadamas/god-tibo-imagen',
    'openocta/openocta_skills', 'orangeviolin/content-pipeline', 'quantclaw/quantclaw',
    'redwoodog/hermes-desktop', 'refly-ai/refly-skills', 'rion-wu-tech/ai-daily-briefing',
    'roasbeef/obsidian-claude-code', 'rollinggo-ai/rollinggo-hotel-skill-cn', 'skrun-dev/skrun',
    'skyworkai/skywork-skills', 'socai-io/jev-social', 'solid-shuwen/shuttleslide',
    'spacezephyr/career.skill', 'stephenlzc/ai-powered-literature-review-skills', 'sugarforever/boring-video-studio',
    'swotatmk/infinite-creation', 'tech-shrimp/agent-skills-examples', 'thatrebeccarae/claude-marketing',
    'thesun4sky/jobstack', 'tigerless-labs/influencer-discovery', 'tomwong001/qingsheng-skill',
    'tubecreate/tubecli', 'upload-post/skill-autoshorts', 'vaibhavarora14/job-application-agent',
    'vyralcontent/content-skills', 'waker240/fullvideoproductionskill', 'wenyg/douyin-creator-tools',
    'wpsnote/wpsnote-skills', 'wwe-dog/ppt-image2-editable-rebuild', 'xbuilderlab/cheat-on-skill',
    'xiaoyuge886/aigc', 'xieyouxixi/hwb-math-modeling-skills', 'yanlin-cheng/skill-thesis-writer',
    'yanyutin753/lambchat', 'yaojingang/geohub', 'yeap531/word-format-skill',
    'yijiashu/serenity-skill', 'yokel1121/muyang-illustration-skills', 'zapier/connectors',
    'zjunlp/sciatlas', 'zstmfhy/annas-to-notebooklm', 'zzhonglei/geocode-release',
    // audit round 5 (final top-1000 verification)
    'spacezephyr/design-buddy',
  ].map((s) => s.toLowerCase()),
);

/**
 * Single skills left out of an otherwise listed repo, by pool key (`owner/repo:path`):
 * sub-commands of a skill that is already listed, routers and shims, and second-language
 * copies of the same skill.
 */
const EXCLUDED_SKILLS = new Set([
  // entry shim and re-run command of humanize-korean
  'epoko77-ai/im-not-ai:skills/humanize',
  'epoko77-ai/im-not-ai:skills/humanize-redo',
  // Chinese versions of skills listed in English from the same repo
  'dexhunter/seedance2-skill:zh',
  'Adkid-Zephyr/anti-defensive-writing-Skill:skills/anti-defensive-writing',
  // need another skill from the same suite to work, or depend on the author's own setup
  'charlie947/social-media-skills:skills/newsletter-voice',
  'Jakeschincariol/instagram-agent-skill:skills/ig-viral',
  'mcncarl/yichen-skills:yichen-asr',
  // need paid API keys the description leaves out, or mostly developer features
  'ericosiu/ai-marketing-skills:podcast-ops',
  'ericosiu/ai-marketing-skills:finance-ops',
  'steipete/agent-scripts:skills/openai-image-gen',
  // overlap with skills already listed (portfolio-case-study, json-canvas, canvas)
  'Owl-Listener/designer-skills:designer-toolkit/skills/case-study',
  'axtonliu/axton-obsidian-visual-skills:obsidian-canvas-creator',
  // the same author's copies of skills already listed (lieflat-less-ai-tone, ig-human), and a third Excalidraw skill
  'larashero3-dotcom/writing-dna-skill:skills/lieflat-less-ai-tone',
  'Jakeschincariol/linkedin-agent-skill:skills/li-human',
  'xstongxue/best-skills:skills/excalidraw-diagram',
  'alchaincyf/huashu-skills:huashu-design',
  'alchaincyf/huashu-skills:huashu-proofreading',
  'alchaincyf/huashu-skills:huashu-slides',
  'mcncarl/yichen-skills:yichen-web-research',
  'Unclecheng-li/AI_Animation:skills/lemo-opuscar',
  'FANzR-arch/Numerologist_skills:bazi',
  'wy51ai/edulab:skills/edu-analytic-geometry',
  'steipete/agent-scripts:skills/nano-banana-pro',
  'ReScienceLab/opc-skills:skills/logo-creator',
  'ReScienceLab/opc-skills:skills/banner-creator',
  'lishix520/academic-paper-skills:composer',
  'juliye2025/evil-read-arxiv:conf-papers',
  'enesozturk/dimensional-drawing:skills/dimensional-drawing-motion',
  'SpaceZephyr/creator-buddy:',
  'eternityspring/reelbench-skills:skills/video-scrub',
  'juliye2025/evil-read-arxiv:extract-paper-images',
  'juliye2025/evil-read-arxiv:paper-search',
  // the reference files it depends on are missing from the repo
  'star23/Day1Global-Skills:tech-earnings-deepdive',
  // a router to ~30 sibling skills, and the planning half of a two-step video pipeline
  'kostja94/marketing-skills:skills/strategies/structure/seo',
  'feicaiclub/video-spec-builder:',
  // rewrites text to beat AI-detection scores in theses
  'xstongxue/best-skills:skills/paper-write',
  // bundled scripts need an undisclosed paid API key, or don't do what the description says
  'ericosiu/ai-marketing-skills:autoresearch',
  'ericosiu/ai-marketing-skills:deck-generator',
  // audit round 1 (1,000-skill expansion): sub-commands, duplicates, broken refs, or secondary modes
  'AgriciDaniel/claude-canvas:skills/canvas-create',
  'AgriciDaniel/claude-canvas:skills/canvas-populate',
  'BrianRWagner/ai-marketing-claude-code-skills:ai-discoverability-audit',
  'CloudWave818/ieee-skills:skills/ieee-polishing',
  'CloudWave818/ieee-skills:skills/ieee-summarize',
  'FeijiangHan/PaperForge:.agents/skills/paper-reading-zh',
  'HuiyuLi-2000/Chinese-Grant-Writer-Skills:skills/fund-background-writer',
  'HuiyuLi-2000/Chinese-Grant-Writer-Skills:skills/fund-technical-route-writer',
  'Illyism/seo-skills:marketing/customer-journey',
  'Jane-xiaoer/claude-skill-video-transcribe:',
  'JeffLi1993/seo-audit-skill:seo-audit-full',
  'Jianing1117/jianing-skills:content-engine',
  'LeonChaoX/qinyan-academic-skills:skills/沁言学术skills/qinyan-nature-polishing',
  'LeonChaoX/qinyan-academic-skills:skills/沁言学术skills/qinyan-nature-review',
  'Li-Evan/Bloom:skills/learn-crossover',
  'Li-Evan/Bloom:skills/learn-deep',
  'Misaka-Mikoto-Tech/agent-skills:skills/bilibili-page-reader',
  'NanmiCoder/open-image-prompts:skills/img-gen-prompts',
  'Neko3000/deepseek-whalechan:skills/whalechan-image-comic',
  'OSideMedia/higgsfield-ai-prompt-skill:skills/higgsfield-repurpose',
  'OSideMedia/higgsfield-ai-prompt-skill:skills/higgsfield-soul',
  'OUBIGFA/De-AI-Prompt-Enhancer-Writer-Booster-SKILL:good-writing',
  'Ootto-AI/claude-content-skills:skills/agent-reach',
  'Ootto-AI/claude-content-skills:skills/content-factory',
  'Pikapika260214/rw-consulting-ppt:skills/astralow-for-editable-ppt',
  'QuZhan51496/paper2anything:paper2poster',
  'QuZhan51496/paper2anything:paper2xhs',
  'SeanJ1ang/design-judge-skills:skills/design-award-pipeline',
  'SeanJ1ang/design-judge-skills:skills/design-award-search',
  'SiriusFzh/NovaForge:skills/novaforge',
  'Ssupercoder/Salary-Negotiation-Skill:salary-negotiation-openclaw-skill-main',
  'THUYRan/Legal-Skills-Chinese:skills/case-retrieval',
  'THUYRan/Legal-Skills-Chinese:skills/other-legal-retrieval',
  'VanGong1999/screen-creative-skills:category/creation/drama-planner',
  'VanGong1999/screen-creative-skills:category/evaluation/drama-evaluator',
  'YANZHANLIN/ielts-claude-skills:ielts',
  'YYH211/Claude-meta-skill:daily-ai-news',
  'ZeKaiNie/universal-examprep-skill:full',
  'ZeKaiNie/universal-examprep-skill:full/skills/exam-cram',
  'ai4s-research/ai4s-skills:skills/paper-writer',
  'ai4s-research/ai4s-skills:skills/research-explorer',
  'akseolabs-seo/AK-Threads-booster:skills/draft',
  'akseolabs-seo/AK-Threads-booster:skills/voice',
  'alchaincyf/munger-skill:',
  'andyhuo520/vibe-knowledge:skills/vibe-knowledge',
  'appautomaton/latex-arxiv-SKILL:.codex/skills/latex-rhythm-refiner',
  'arnabbagxd/Brand-building-skills:skills/brand-context',
  'bahayonghang/drawio-skills:skills/drawio-academic-skills',
  'bear2u/my-skills:skills/card-news-generator-v2',
  'bear2u/my-skills:skills/web-to-markdown',
  'beshuaxian/higgsfield-seedance2-jineng:skills/02-3d-cgi',
  'beshuaxian/higgsfield-seedance2-jineng:skills/03-cartoon',
  'binggandata/bggg-skills:bggg-tiktok-cut',
  'binggandata/bggg-skills:bggg-tiktok-downloader',
  'boraoztunc/skills:stop-slop',
  'charlie947/motion-graphics-skills:skills/apple-launch-film',
  'charlie947/motion-graphics-skills:skills/vox-explainer',
  'chrichuang218/ai-learning-coach:plugins/ai-learning-coach/skills/focus-coach',
  'claesbackman/AI-research-feedback:Skills/review-pap',
  'claesbackman/AI-research-feedback:Skills/review-paper-light',
  'codeswithroh/tastemaker:skills/tastemaker/ideagram',
  'coleam00/second-brain-skills:.claude/skills/brand-voice-generator',
  'dongbeixiaohuo/writing-agent:claude-runtime/skills/style-modeler',
  'dracohu2025-cloud/draco-skills-collection:article-to-wechat-cover',
  'flaqai/backlink_skills:writer/linkedin-writer',
  'flaqai/backlink_skills:writer/medium-writer',
  'gnurio/tufte-vdqi-plugin:skills/tufte-critique',
  'heqiangdiao-wq/AI-Cross-Border-Ecommerce-Agent-Toolkit:',
  'heqiangdiao-wq/AI-Cross-Border-Ecommerce-Agent-Toolkit:Agents/02_Product_Strategy_Agent',
  'hexiaofeier/hehe-industry-research-skill-pack:skills/hehe-industry-researcher',
  'hexiaofeier/hehe-industry-research-skill-pack:skills/hehe-report-presentation',
  'imraywang/rayskills:skills/ray',
  'jnMetaCode/ai-shortfilm-prompts:skills/shortfilm-prompt',
  'kangarooking/kangarooking-skills:viral-topic',
  'kangarooking/x-skills:x-collect',
  'kangarooking/x-skills:x-filter',
  'kostja94/marketing-skills:skills/seo/on-page/title',
  'lemomo-ai/lemo-wake:skills/layers',
  'liangdabiao/Claude-Code-Stock-Deep-Research-Agent:1.claude/skills/stock-question-refiner',
  'liangdabiao/GEO-Content-Optimizer-Skill:skills/geo-content-optimizer',
  'liangdabiao/GEO-Content-Optimizer-Skill:skills/geolook',
  'liangdabiao/liurun-bookwriter-skills:SKILLS/skills/luozhenyu-bookwriter',
  'lingzhi227/agent-research-skills:skills/deep-research',
  'lingzhi227/agent-research-skills:skills/literature-search',
  'liuluhaixiu/DaVinci-AutoEdit-Agent:skills/viral-video-writer',
  'luwill/research-skills:paper-slide-deck',
  'lynote-ai/ai-text-detector:.claude/skills/ai-detector',
  'majedphotos/video-ad-editor:motion-video',
  'majedphotos/video-ad-editor:thumbnail-video',
  'mengke-wang/xiaohongshu-ai-workbench:xiaohongshu-suite',
  'michalparkola/tapestry-skills:ship-learn-next',
  'michalparkola/tapestry-skills:youtube-transcript',
  'nicepkg/ai-workflow:workflows/content-creator-workflow/.claude/skills/email-subject-line-optimizer',
  'nicepkg/ai-workflow:workflows/marketing-pro-workflow/.claude/skills/marketing',
  'njrhts2kvv-star/FredTalk:skills/audio-subtitle-roughcut',
  'njzjz/nsfc-agent-skills:nsfc-figure',
  'njzjz/nsfc-agent-skills:nsfc-policy',
  'ognjengt/founder-skills:skills/lead-magnet-generator',
  'pedronauck/skills:skills/mine/kb-yt-channel',
  'rebecha1227-a11y/CareerForge:skills/job-hunt',
  'rediumvex/ai-video-generator-claude:skills/02-saas-launch',
  'rediumvex/ai-video-generator-claude:skills/09-ai-avatar',
  'rookie-ricardo/erduo-skills:skills/ak-rss-digest',
  'rookie-ricardo/erduo-skills:skills/web-to-markdown',
  'sergebulaev/instagram-skills:skills/ig-audience-insights',
  'sergebulaev/instagram-skills:skills/ig-hook-extractor',
  'talkstream/ru-text:skills/ru-check',
  'talkstream/ru-text:skills/ru-score',
  'team-attention/plugins-for-claude-natives:plugins/gmail/skills/gmail',
  'team-attention/plugins-for-claude-natives:plugins/google-calendar/skills/google-calendar',
  'tsingliuwin/autoclaw:skills/invoice-maker',
  'tsingliuwin/autoclaw:skills/poster-maker',
  'ttfake92-lab/skills:skills/yyl-vertical-video',
  'twhsi/skills:skills/concise-key-points',
  'varunr89/resume-tailoring-skill:skills/resume-tailoring',
  'vibeshotclub/vsc-skills:character-candid-photography',
  'whawkinsiv/solo-founder-skills:skills/about-me',
  'whawkinsiv/solo-founder-skills:skills/landing-page',
  'wlzh/skills:audiocut-keyword',
  'wlzh/skills:image-generator',
  'wlzh/skills:voice-changer',
  'xiaohuailabs/xiaohu-wechat-format:cover',
  'yanhua1010/self-media-content-workflow:skills/self-media-content-brief',
  'yanhua1010/self-media-content-workflow:skills/self-media-content-strategy',
  'yanliudesign/offer-toolkit-skill:',
  'yennanliu/InvestSkill:plugins/us-stock-analysis/skills/10k-digest',
  'yennanliu/InvestSkill:plugins/us-stock-analysis/skills/financial-report-analyst',
  'yipng05-max/-skills:cnki-advanced-search',
  'yipng05-max/-skills:ta-research-AFP',
  'yipng05-max/-skills:ta-research-AFP-auto',
  'yjz211/vivid-illustration-skill:channels/vivid-architecture-diagram-skill',
  'yjz211/vivid-illustration-skill:channels/vivid-figure-skill',
  'ysyecust/lecture-to-notes:skills/lecture-to-md/lecture-to-md',
  'ysyecust/lecture-to-notes:skills/lecture-to-notes',
  'yunshenwuchuxun/latex-paper-skills:.codex/skills/arxiv-paper-writer',
  'yunshenwuchuxun/latex-paper-skills:.codex/skills/paper-from-zero',
  'zenstory-ai/video-recap-skills:skills/video-recap',
  'zenstory-ai/video-recap-skills:skills/video-reference',
  'zhanghao123vip/ai-manju-skills:skills/xihuan-manju',
  'zhanghao123vip/ai-manju-skills:skills/xingji-manju',
  'zhangxiaoqiang1991/luopan:modes/company',
  'zhangxiaoqiang1991/luopan:modes/industry',
  'zrt-ai-lab/opencode-skills:codex-image-service',
  'zrt-ai-lab/opencode-skills:video-creator',
  // audit round 2 (1,000-skill expansion): sub-commands, duplicates, broken refs, or secondary modes
  'Akillll-DuoHe/fy-code-animation:',
  'Aoisop/mawoagent:.mawoagent/skills/政府报告撰写-正式书面化与政策结合',
  'Azhi-ss/academic-figure-skills:fig-analyze',
  'Azhi-ss/academic-figure-skills:fig-pptx',
  'ChenShuo2004/cs-skills:cs-video-download',
  'Jichengyuuuuu/resume-builder-skill:resume-builder',
  'N1arko/redaktura-skills:redpolitika',
  'N1arko/redaktura-skills:statya',
  'Ootto-AI/claude-content-skills:skills/reel-analyzer',
  'Polaris-Aeterna/loom-notes:skill',
  'QinghongLin/data2story-skill:skills/data2story',
  'QinghongLin/data2story-skill:skills/data2story-pro',
  'Russell-cell/PPT-as-code:companion-skills/pptx-export-for-ppt-as-code',
  'Rylaispirit/cinematic-video-prompt-skill:bonus-skills/character-sheet-lite',
  'Rylaispirit/cinematic-video-prompt-skill:bonus-skills/oriental-scene-lite',
  'SerhiiKorniienko/bullshit-detector:skills/analysis/explain',
  'SerhiiKorniienko/bullshit-detector:skills/analysis/summarize',
  'SpaceZephyr/design-buddy:space-ai-article-illustration',
  'SpaceZephyr/design-buddy:space-chart-html',
  'SpaceZephyr/design-buddy:space-chart-html-plus',
  'Vieeeeeee/wibi-style:skills/alt-manga-avatar',
  'Vieeeeeee/wibi-style:skills/art-print-poster',
  'YeJe-cpu/easy-jianying:skills/jyr-batch',
  'YeJe-cpu/easy-jianying:skills/jyr-beats',
  'aahl/skills:skills/zai-tts',
  'alchaincyf/huashu-weread:',
  'apple-ouyang/book-to-skill:skills/decision-tripwires',
  'apple-ouyang/book-to-skill:skills/seeking-disconfirming-evidence',
  'aspi6246/Claude-Code-Skills-for-Academics:beamer-slides-teaching',
  'cdmorozov/claude-tutors:math-tutor',
  'chingswy/Skill-Research-Figure:.claude/skills/reading-guide',
  'dean9703111/ai-agent-skill-for-video-workflow:.agent/skills/srt-card-annotator',
  'dean9703111/ai-agent-skill-for-video-workflow:.agent/skills/srt-enhancer',
  'dracohu2025-cloud/draco-skills-collection:Ark Agent Plan Version/article-to-wechat-cover',
  'duyunzhoudyz/gongwen-skills:skills/gongwen',
  'duyunzhoudyz/gongwen-skills:skills/gongwen-format',
  'geekjourneyx/agora:rooms/hearth',
  'geekjourneyx/agora:rooms/oracle',
  'hexiaofeier/hehe-industry-research-skill-pack:skills/hehe-business-model',
  'hexiaofeier/hehe-industry-research-skill-pack:skills/hehe-competitive-landscape',
  'imraywang/rayskills:skills/ray-kb',
  'jijiutong/ai-visual-director:sub-skills/character',
  'jijiutong/ai-visual-director:sub-skills/scene',
  'lgwrightlab/schematic-figure:.claude/skills/patent-drawing',
  'lingzhi227/agent-research-skills:skills/idea-generation',
  'lingzhi227/agent-research-skills:skills/literature-review',
  'machina-exm/film-studio-skills:skills/asset-passport',
  'machina-exm/film-studio-skills:skills/reference-board',
  'nicepkg/ai-workflow:workflows/content-creator-workflow/.claude/skills/linkedin-announcement-generator',
  'proflead/codex-skills-library:.codex/skills/writing-assistant',
  'qqfly1to19/awesome_proofreading_auto:proofread',
  'ravila4/claude-adhd-skills:skills/obsidian-vault',
  'sergebulaev/x-skills:skills/x-audience-insights',
  'sergebulaev/x-skills:skills/x-humanizer',
  'shizhilya/yuan:',
  'suihe1/short-drama-production:skills/novel-outline',
  'suihe1/short-drama-production:skills/novel-script',
  'swyxio/skills:media-transform',
  'team-attention/plugins-for-claude-natives:plugins/kakaotalk/skills/kakaotalk',
  'ttfake92-lab/skills:skills/yyl-benchmark-breakdown',
  'vasanthsreeram/Alvarmethod:skills/learn-profile',
  'vasanthsreeram/Alvarmethod:skills/probe',
  'wlzh/skills:text-to-speech',
  'wlzh/skills:video-downloader',
  'wlzh/skills:video-voice-changer',
  'yipng05-max/-skills:literature-review-writer',
  'ysyecust/lecture-to-notes:skills/lecture-to-md/local-asr',
  'zrt-ai-lab/opencode-skills:video-copywriting',
  'zubair-trabzada/ai-realestate-claude:skills/realestate-invest',
  'zubair-trabzada/ai-realestate-claude:skills/realestate-rental',
  // audit round 3 (promoted skills)
  'Ootto-AI/claude-content-skills:skills/viral-hook-writer',
  'dracohu2025-cloud/draco-skills-collection:gpt-image-2-handdrawn-diagram',
  'hexiaofeier/hehe-industry-research-skill-pack:skills/hehe-industry-chain-map',
  'hexiaofeier/hehe-industry-research-skill-pack:skills/hehe-market-sizing',
  'imraywang/rayskills:skills/ray-kepu',
  'lingzhi227/agent-research-skills:skills/novelty-assessment',
  'lingzhi227/agent-research-skills:skills/research-planning',
  'wlzh/skills:youtube-to-blog-post',
  'zrt-ai-lab/opencode-skills:video-stickfigure',
  // audit round 4 (promoted skills)
  'SpaceZephyr/design-buddy:space-chart-image',
  'SpaceZephyr/design-buddy:space-gemini-article-illustration',
  'SpaceZephyr/design-buddy:space-gemini-image',
  'dracohu2025-cloud/draco-skills-collection:gpt-image-2-paper-ppt-images',
  'zrt-ai-lab/opencode-skills:story-to-scenes',
  // audit round 5 (final top-1000 verification)
  'zrt-ai-lab/opencode-skills:auto-redbook',
  'dracohu2025-cloud/draco-skills-collection:wechat-publishing-workflow',
  // audit round 6 (final top-1000 lock)
  'zrt-ai-lab/opencode-skills:searchnews',
  'dracohu2025-cloud/draco-skills-collection:Ark Agent Plan Version/epub2podcast',
]);

/**
 * Repos whose skills are stages, modes or sub-commands of one tool (a status board, a
 * router, an onboarding step...). Only the first skill in README order is listed.
 */
const SINGLE_SKILL_REPOS = new Set(
  [
    'XBuilderLAB/cheat-on-content', 'epoko77-ai/im-not-ai', 'conorbronsdon/avoid-ai-writing',
    'Nanako0129/sepia',
    'sergebulaev/linkedin-skills', 'Norman-bury/research-writing-skill', 'LigphiDonk/academic-figure-generator',
    'Jakeschincariol/founder-skill', 'alchaincyf/huashu-skills',
    'Agents365-ai/video-podcast-maker',
    // audit round 1 (1,000-skill expansion): multi-mode or multi-stage single-tool repos
    'agricidaniel/claude-canvas', 'ai4s-research/ai4s-skills', 'akseolabs-seo/ak-threads-booster',
    'appautomaton/latex-arxiv-skill', 'bahayonghang/drawio-skills', 'beshuaxian/higgsfield-seedance2-jineng',
    'binggandata/bggg-skills', 'charlie947/motion-graphics-skills', 'claesbackman/ai-research-feedback',
    'cloudwave818/ieee-skills', 'flaqai/backlink_skills', 'gnurio/tufte-vdqi-plugin',
    'heqiangdiao-wq/ai-cross-border-ecommerce-agent-toolkit', 'huiyuli-2000/chinese-grant-writer-skills', 'jeffli1993/seo-audit-skill',
    'kangarooking/x-skills', 'lemomo-ai/lemo-wake', 'leonchaox/qinyan-academic-skills',
    'li-evan/bloom', 'liangdabiao/claude-code-stock-deep-research-agent', 'liangdabiao/liurun-bookwriter-skills',
    'liuluhaixiu/davinci-autoedit-agent', 'lynote-ai/ai-text-detector', 'majedphotos/video-ad-editor',
    'michalparkola/tapestry-skills', 'nanmicoder/open-image-prompts', 'neko3000/deepseek-whalechan',
    'njzjz/nsfc-agent-skills', 'osidemedia/higgsfield-ai-prompt-skill', 'oubigfa/de-ai-prompt-enhancer-writer-booster-skill',
    'pikapika260214/rw-consulting-ppt', 'quzhan51496/paper2anything', 'rediumvex/ai-video-generator-claude',
    'seanj1ang/design-judge-skills', 'sergebulaev/instagram-skills', 'ssupercoder/salary-negotiation-skill',
    'talkstream/ru-text', 'thuyran/legal-skills-chinese', 'tsingliuwin/autoclaw',
    'vangong1999/screen-creative-skills', 'yanhua1010/self-media-content-workflow', 'yennanliu/investskill',
    'yjz211/vivid-illustration-skill', 'yunshenwuchuxun/latex-paper-skills', 'zekainie/universal-examprep-skill',
    'zhanghao123vip/ai-manju-skills', 'zhangxiaoqiang1991/luopan',
    // audit round 2 (1,000-skill expansion): multi-mode or multi-stage single-tool repos
    'apple-ouyang/book-to-skill', 'azhi-ss/academic-figure-skills', 'cdmorozov/claude-tutors',
    'dean9703111/ai-agent-skill-for-video-workflow', 'duyunzhoudyz/gongwen-skills', 'geekjourneyx/agora',
    'jijiutong/ai-visual-director', 'lgwrightlab/schematic-figure', 'machina-exm/film-studio-skills',
    'n1arko/redaktura-skills', 'russell-cell/ppt-as-code', 'rylaispirit/cinematic-video-prompt-skill',
    'sergebulaev/x-skills', 'serhiikorniienko/bullshit-detector', 'suihe1/short-drama-production',
    'vasanthsreeram/alvarmethod', 'vieeeeeee/wibi-style', 'yeje-cpu/easy-jianying',
    'zubair-trabzada/ai-realestate-claude',
    // audit round 6 (keep single verified skill from collection)
    'zrt-ai-lab/opencode-skills',
    'dracohu2025-cloud/draco-skills-collection',
  ].map((s) => s.toLowerCase()),
);

/** Descriptions of Anthropic's own document skills; other repos often bundle copies of them. */
const ANTHROPIC_COPY =
  /^(comprehensive (document creation|pdf manipulation|spreadsheet creation)|presentation creation, editing, and analysis|use this skill (whenever|any ?time) the user wants to (create, read, edit, or manipulate word|do anything with pdf|use or create a \.?pptx|.*spreadsheet)|use this skill any ?time a (\.pptx|spreadsheet file)|create, edit, analyze, or convert excel spreadsheets)/i;

function isExcludedSource(source: string): boolean {
  const lower = source.toLowerCase();
  return EXCLUDED_SOURCES.has(lower) || EXCLUDED_SOURCES.has(lower.split('/')[0]);
}

function isNonSkillPath(dir: string): boolean {
  return dir.split('/').some((segment) => NON_SKILL_SEGMENT.test(segment));
}

/**
 * Obvious developer skills: any developer term and no everyday-use term. Everything
 * else goes to the audience review, which makes the real call.
 */
const DEV_TERMS = /\b(code|coding|codebase|developers?|programming|apis?|sdks?|cli|git|github|gitlab|repo(sitory|sitories)?|pull requests?|prs?|commits?|deploy(s|ing|ment)?|databases?|sql|postgres(ql)?|mysql|schemas?|unit tests?|testing|tdd|debug(ging)?|refactor(ing)?|typescript|javascript|python|react|next\.?js|vue|node(\.js)?|frameworks?|backend|frontend|kubernetes|k8s|docker|devops|ci\/cd|mcp|terminal|compil(e|er)|lint(ing|er)?|endpoints?|servers?|infrastructure|aws|azure|gcp|terraform|webhooks?|npm|pnpm|codex|ide|vscode|xcode|ios|android|swift|kotlin|rust|golang|java|c\+\+|security|vulnerabilit(y|ies)|pentest(ing)?|exploits?|reverse engineering|subagents?|orchestrat(e|ion|or)|worktrees?|code review|software)\b/g;
const EVERYDAY_TERMS = /\b(writ(e|ing|er)|articles?|blogs?|essays?|copy(writing)?|stor(y|ies)|novels?|poe(m|try)|translat(e|ion|or)|proofread(ing)?|humaniz(e|er)|design(er|s)?|posters?|covers?|thumbnails?|logos?|banners?|illustrations?|images?|photos?|pictures?|drawings?|videos?|shorts|tiktok|douyin|youtube|reels|podcasts?|music|songs?|audio|voice|subtitles?|captions?|social media|xiaohongshu|rednote|twitter|tweets?|linkedin|instagram|newsletters?|wechat|marketing|seo|brand(ing)?|slides?|presentations?|pptx?|powerpoint|word|docx|excel|spreadsheets?|pdfs?|resumes?|cv|jobs?|interviews?|study|studying|learn(ing)?|tutor(ing)?|research|papers?|academic|summar(y|ize|ies)|notes?|travel|recipes?|cooking|health|fitness|finance|budget(ing)?|invest(ing|ment)?|emails?|meetings?|comics?|manga|infographics?|charts?)\b|写作|文章|封面|海报|设计|视频|短视频|抖音|小红书|公众号|文案|剪辑|配音|字幕|图片|绘画|插画|学习|论文|简历|求职|旅行|理财|健康|翻译|润色|演示|播客|音乐|漫画|故事|小说/g;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface RepoInfo {
  full_name: string;
  stars: number;
  description: string;
  default_branch: string;
  topics: string[];
  license: string | null;
  pushed_at: string | null;
  created_at: string | null;
  archived: boolean;
  fork?: boolean;
}

/** blobs: [path, size, sha] */
interface TreeCache {
  branch: string;
  truncated: boolean;
  blobs: Array<[string, number, string]>;
}

interface Candidate {
  repo: RepoInfo;
  dir: string; // '' for a skill at the repo root
  skillMdSha: string;
  files: Array<[string, number, string]>; // blobs that belong to this skill (excluding nested skills)
}

interface ParsedSkill extends Candidate {
  name: string;
  description: string;
  license?: string;
  contentHash: string;
}

interface PluginInstall {
  marketplace: string;
  plugin: string;
}

/** One candidate in pool.json. `key` (repo:path) is stable across runs and ids. */
export interface PoolEntry {
  key: string;
  id: string;
  name: string;
  description: string;
  source: string;
  path: string;
  branch: string;
  stars: number;
  repoDescription: string;
  topics: string[];
  license?: string;
  pushedAt: string | null;
  skillMdSha: string;
  readmeRank: number;
  plugin?: PluginInstall;
  files: string[]; // paths relative to the skill folder
  needsReview: boolean;
}

interface ReviewDecision {
  audience: 'general' | 'developer' | 'skip';
  category?: string;
  note?: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function ensureDir(dir: string) {
  fs.mkdirSync(dir, { recursive: true });
}

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8')) as T;
  } catch {
    return null;
  }
}

function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/g, '');
}

function titleCase(slug: string): string {
  return slug
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/** Words that title-casing gets wrong in skill names ("Gpt Image 2" -> "GPT Image 2"). */
const NAME_WORDS: Record<string, string> = Object.fromEntries(
  [
    'AI', 'GPT', 'TTS', 'HTML', 'PPT', 'PPTX', 'PDF', 'SEO', 'GEO', 'UI', 'UX', 'CV', 'FAQ', 'SRT',
    'DOCX', 'XLSX', 'API', 'CLI', 'MCP', '3D', 'JSON', 'SR', 'ZH', 'XHS', 'UZI', 'LJG', 'arXiv',
    'WeChat', 'KrillinAI', 'OfficeCLI', 'YouTube', 'TikTok', 'LinkedIn',
  ].map((w) => [w.toLowerCase(), w]),
);

function prettyName(name: string): string {
  return name.replace(/[A-Za-z0-9]+/g, (word) => NAME_WORDS[word.toLowerCase()] ?? word);
}

/** Very short one-word names ("Save", "Watch", "Ads") get the repo name for context. */
function displayName(name: string, source: string): string {
  const pretty = prettyName(name);
  if (/\s/.test(pretty) || pretty.length > 5) return pretty;
  const repoTitle = prettyName(titleCase(source.split('/')[1]));
  const repoWords = repoTitle.toLowerCase().split(/\s+/);
  return repoWords.includes(pretty.toLowerCase()) ? repoTitle : `${repoTitle} ${pretty}`;
}

function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function progress(label: string) {
  let last = 0;
  return (done: number, total: number) => {
    const now = Date.now();
    if (done === total || now - last > 5000) {
      last = now;
      console.log(`  ${label}: ${done}/${total}`);
    }
  };
}

function countMatches(text: string, pattern: RegExp): number {
  return text.match(new RegExp(pattern.source, 'gi'))?.length ?? 0;
}

// ---------------------------------------------------------------------------
// Repository search
// ---------------------------------------------------------------------------

interface SearchResponse {
  total_count: number;
  items: Array<{
    full_name: string;
    stargazers_count: number;
    description: string | null;
    default_branch: string;
    topics?: string[];
    license?: { spdx_id?: string } | null;
    pushed_at?: string;
    created_at?: string;
    archived?: boolean;
    fork?: boolean;
  }>;
}

async function discoverRepos(): Promise<Record<string, RepoInfo>> {
  const cacheFile = path.join(CACHE_DIR, 'repos.json');
  const cached = readJson<Record<string, RepoInfo>>(cacheFile);
  if (cached && !REFRESH) {
    console.log(`  using cached repo search (${Object.keys(cached).length} repos); --refresh re-runs it`);
    return cached;
  }

  const repos: Record<string, RepoInfo> = {};
  for (const query of SEARCH_QUERIES) {
    for (const range of STAR_RANGES) {
      const q = `${query} stars:${range}`;
      for (let page = 1; page <= 10; page++) {
        const params = new URLSearchParams({ q, per_page: '100', page: String(page) });
        const data = await githubApi<SearchResponse>(`/search/repositories?${params}`);
        await sleep(2100); // search API allows 30 requests/minute
        if (!data) break;

        for (const item of data.items) {
          if (item.fork) continue;
          repos[item.full_name] = {
            full_name: item.full_name,
            stars: item.stargazers_count,
            description: item.description ?? '',
            default_branch: item.default_branch,
            topics: item.topics ?? [],
            license: item.license?.spdx_id ?? null,
            pushed_at: item.pushed_at ?? null,
            created_at: item.created_at ?? null,
            archived: item.archived ?? false,
          };
        }
        if (data.items.length < 100 || page * 100 >= Math.min(data.total_count, 1000)) break;
      }
      console.log(`  ${q} → ${Object.keys(repos).length} repos so far`);
    }
  }

  ensureDir(CACHE_DIR);
  fs.writeFileSync(cacheFile, JSON.stringify(repos, null, 1));
  return repos;
}

/** Backfill creation dates (used to tell originals from copies) in batches of 50 via GraphQL. */
async function fillCreatedAt(repos: Record<string, RepoInfo>) {
  const missing = Object.values(repos).filter((r) => !r.created_at);
  if (missing.length === 0) return;
  console.log(`  backfilling creation dates for ${missing.length} repos`);

  for (let i = 0; i < missing.length; i += 50) {
    const batch = missing.slice(i, i + 50);
    const fields = batch
      .map((repo, j) => {
        const [owner, name] = repo.full_name.split('/');
        return `r${j}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { createdAt }`;
      })
      .join('\n');
    const data = await githubGraphql<Record<string, { createdAt: string } | null>>(`query { ${fields} }`);
    batch.forEach((repo, j) => {
      const createdAt = data?.[`r${j}`]?.createdAt;
      if (createdAt) repo.created_at = createdAt;
    });
  }
  fs.writeFileSync(path.join(CACHE_DIR, 'repos.json'), JSON.stringify(repos, null, 1));
}

// ---------------------------------------------------------------------------
// Repository trees and SKILL.md discovery
// ---------------------------------------------------------------------------

interface TreeResponse {
  truncated: boolean;
  tree: Array<{ path: string; type: string; size?: number; sha: string }>;
}

async function loadTree(repo: RepoInfo): Promise<TreeCache | null> {
  const cacheFile = path.join(TREE_CACHE_DIR, `${repo.full_name.replace('/', '__')}.json`);
  const cached = readJson<TreeCache>(cacheFile);
  if (cached && !REFRESH && cached.branch === repo.default_branch) return cached;

  const data = await githubApi<TreeResponse>(
    `/repos/${repo.full_name}/git/trees/${encodeURIComponent(repo.default_branch)}?recursive=1`,
  );

  // Missing/empty repos are cached as empty trees so later runs don't request them again.
  const tree: TreeCache = {
    branch: repo.default_branch,
    truncated: data?.truncated ?? false,
    blobs: (data?.tree ?? []).filter((n) => n.type === 'blob').map((n) => [n.path, n.size ?? 0, n.sha]),
  };
  ensureDir(TREE_CACHE_DIR);
  fs.writeFileSync(cacheFile, JSON.stringify(tree));
  return tree;
}

function isSkippedPath(filePath: string): boolean {
  return filePath.split('/').some((segment) => SKIP_DIR_SEGMENTS.has(segment));
}

/** Find every SKILL.md directory and give each file to the deepest skill directory containing it. */
function findCandidates(repo: RepoInfo, tree: TreeCache): Candidate[] {
  const skillMd = new Map<string, string>(); // dir -> sha
  for (const [filePath, , sha] of tree.blobs) {
    if (isSkippedPath(filePath)) continue;
    if (filePath === 'SKILL.md' || filePath.endsWith('/SKILL.md')) {
      skillMd.set(filePath.slice(0, -'SKILL.md'.length).replace(/\/$/, ''), sha);
    }
  }
  if (skillMd.size === 0) return [];

  const dirs = [...skillMd.keys()].sort((a, b) => b.length - a.length); // deepest first
  const filesByDir = new Map<string, Array<[string, number, string]>>(dirs.map((d) => [d, []]));

  for (const blob of tree.blobs) {
    const filePath = blob[0];
    if (isSkippedPath(filePath)) continue;
    const owner = dirs.find((d) => d === '' || filePath.startsWith(`${d}/`));
    if (owner !== undefined) filesByDir.get(owner)!.push(blob);
  }

  return dirs.map((dir) => ({ repo, dir, skillMdSha: skillMd.get(dir)!, files: filesByDir.get(dir)! }));
}

function hasMarketplace(tree: TreeCache): boolean {
  return tree.blobs.some(([p]) => p === '.claude-plugin/marketplace.json');
}

/** A repo whose purpose is shipping skills (vs. an app that keeps skills for its own development). */
function isSkillRepo(repo: RepoInfo, tree: TreeCache): boolean {
  if (hasMarketplace(tree)) return true;
  return /skill/i.test(`${repo.full_name} ${repo.description} ${repo.topics.join(' ')}`);
}

/** Drop sample/test skills, and skills hidden in dot-folders of repos that are not skill projects. */
function isPublicSkill(candidate: Candidate, skillRepo: boolean): boolean {
  const segments = candidate.dir ? candidate.dir.split('/') : [];
  if (isNonSkillPath(candidate.dir)) return false;
  if (!skillRepo && segments.some((s) => s.startsWith('.'))) return false;
  return true;
}

// ---------------------------------------------------------------------------
// File contents and SKILL.md parsing
// ---------------------------------------------------------------------------

function blobCachePath(sha: string) {
  return path.join(BLOB_CACHE_DIR, sha.slice(0, 2), sha);
}

/** Fetch a blob's text (cached by SHA). Returns null for binary or missing files. */
async function fetchBlob(repo: RepoInfo, filePath: string, sha: string): Promise<string | null> {
  const cacheFile = blobCachePath(sha);
  if (fs.existsSync(cacheFile)) return fs.readFileSync(cacheFile, 'utf-8');
  if (fs.existsSync(`${cacheFile}.skip`)) return null;

  const content = await githubRaw(repo.full_name, repo.default_branch, filePath);
  ensureDir(path.dirname(cacheFile));
  if (content === null) {
    fs.writeFileSync(`${cacheFile}.skip`, '');
    return null;
  }
  fs.writeFileSync(cacheFile, content);
  return content;
}

interface Frontmatter {
  name?: string;
  description?: string;
  license?: string;
}

function parseFrontmatter(content: string): Frontmatter | null {
  const match = content.replace(/^﻿/, '').match(/^\s*---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  try {
    const data = parseYaml(match[1]) as Record<string, unknown> | null;
    if (data && typeof data === 'object') {
      const str = (v: unknown) => (typeof v === 'string' || typeof v === 'number' ? String(v) : undefined);
      return { name: str(data.name), description: str(data.description), license: str(data.license) };
    }
  } catch {
    // Malformed YAML (common with unquoted colons): fall back to line matching.
  }

  const line = (key: string) =>
    match[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '');
  return { name: line('name'), description: line('description'), license: line('license') };
}

const PLACEHOLDER = /^(todo|tbd|replace|your skill|a (brief|short|clear) description|describe what|\[|\{\{|<)/i;

async function parseCandidate(candidate: Candidate): Promise<ParsedSkill | null> {
  const skillMdPath = candidate.dir ? `${candidate.dir}/SKILL.md` : 'SKILL.md';
  const content = await fetchBlob(candidate.repo, skillMdPath, candidate.skillMdSha);
  if (!content) return null;

  const frontmatter = parseFrontmatter(content);
  if (!frontmatter) return null;

  const fallbackName = candidate.dir ? candidate.dir.split('/').pop()! : candidate.repo.full_name.split('/')[1];
  const name = collapseWhitespace(frontmatter.name || fallbackName);
  const description = collapseWhitespace(frontmatter.description || '');

  if (description.length < 20 || PLACEHOLDER.test(description) || PLACEHOLDER.test(name)) return null;
  if (/^(template|example|my|sample)[-_ ]?skill$|^skill[-_ ]?(template|name)$/i.test(name)) return null;

  const body = content.replace(/^\s*---[\s\S]*?\n---/, '');
  const contentHash = createHash('sha1').update(collapseWhitespace(body).toLowerCase()).digest('hex');

  return {
    ...candidate,
    name,
    description,
    license: frontmatter.license ? collapseWhitespace(frontmatter.license) : candidate.repo.license ?? undefined,
    contentHash,
  };
}

// ---------------------------------------------------------------------------
// De-duplication and ids
// ---------------------------------------------------------------------------

/**
 * Skills already in data/skills-catalog.json, by pool key, with their ids. A rebuilt pool
 * keeps these as the winning copy and keeps their ids, so published URLs never change.
 */
const LISTED_IDS: Map<string, string> = new Map(
  (readJson<{ skills: Array<{ id: string; source: string; path: string }> }>(CATALOG_FILE)?.skills ?? []).map(
    (s) => [`${s.source}:${s.path}`, s.id],
  ),
);
const poolKey = (s: Candidate) => `${s.repo.full_name}:${s.dir}`;

/**
 * A skill that is already listed always wins. Otherwise, within one repo, prefer the main
 * copy (shallowest path) over ports like skills-codex/x. Across repos, prefer Anthropic's
 * own repo, then the oldest repo (likely the original author), then the most stars.
 */
function preferred(a: ParsedSkill, b: ParsedSkill): ParsedSkill {
  const listed = (s: ParsedSkill) => LISTED_IDS.has(poolKey(s));
  if (listed(a) !== listed(b)) return listed(a) ? a : b;
  if (a.repo.full_name === b.repo.full_name) {
    const segments = (s: ParsedSkill) => (s.dir ? s.dir.split('/') : []);
    // 1. the repo root or a skills/ folder, 2. not a hidden folder, 3. shallowest, 4. shortest
    const canonical = (s: ParsedSkill) => !s.dir || segments(s).includes('skills');
    const hidden = (s: ParsedSkill) => segments(s).some((seg) => seg.startsWith('.'));
    if (canonical(a) !== canonical(b)) return canonical(a) ? a : b;
    if (hidden(a) !== hidden(b)) return hidden(a) ? b : a;
    if (segments(a).length !== segments(b).length) return segments(a).length < segments(b).length ? a : b;
    return a.dir.length <= b.dir.length ? a : b;
  }
  const official = (s: ParsedSkill) => s.repo.full_name.startsWith('anthropics/');
  if (official(a) !== official(b)) return official(a) ? a : b;
  const created = (s: ParsedSkill) => s.repo.created_at ?? '9999';
  if (created(a) !== created(b)) return created(a) < created(b) ? a : b;
  return a.repo.stars >= b.repo.stars ? a : b;
}

function dedupe(skills: ParsedSkill[]): ParsedSkill[] {
  // Union skills that share either an identical body or an identical name + description.
  const parent = skills.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const union = (a: number, b: number) => {
    parent[find(a)] = find(b);
  };

  const byKey = new Map<string, number>();
  skills.forEach((skill, i) => {
    const keys = [
      `body:${skill.contentHash}`,
      `meta:${slugify(skill.name)}::${skill.description.toLowerCase().slice(0, 300)}`,
    ];
    for (const key of keys) {
      const seen = byKey.get(key);
      if (seen === undefined) byKey.set(key, i);
      else union(i, seen);
    }
  });

  const winners = new Map<number, ParsedSkill>();
  skills.forEach((skill, i) => {
    const root = find(i);
    const current = winners.get(root);
    winners.set(root, current ? preferred(current, skill) : skill);
  });
  return [...winners.values()];
}

function assignIds(skills: ParsedSkill[]): Map<ParsedSkill, string> {
  const ids = new Map<ParsedSkill, string>();
  const taken = new Set<string>();
  // Listed skills keep the id they were published under.
  for (const skill of skills) {
    const id = LISTED_IDS.get(poolKey(skill));
    if (id) {
      ids.set(skill, id);
      taken.add(id);
    }
  }
  const ordered = [...skills]
    .filter((skill) => !ids.has(skill))
    .sort((a, b) => b.repo.stars - a.repo.stars || a.name.localeCompare(b.name));

  for (const skill of ordered) {
    const [owner, repoName] = skill.repo.full_name.split('/');
    const base = slugify(skill.name) || slugify(skill.dir.split('/').pop() || repoName) || 'skill';
    const options = [base, `${base}-${slugify(owner)}`, `${base}-${slugify(owner)}-${slugify(repoName)}`];
    let id = options.find((option) => !taken.has(option));
    for (let n = 2; !id; n++) {
      if (!taken.has(`${options[2]}-${n}`)) id = `${options[2]}-${n}`;
    }
    taken.add(id);
    ids.set(skill, id);
  }
  return ids;
}

// ---------------------------------------------------------------------------
// README order and Claude Code plugin lookup
// ---------------------------------------------------------------------------

async function loadReadme(repo: RepoInfo, tree: TreeCache): Promise<string> {
  const readme = tree.blobs.find(([p]) => /^readme(\.md|\.markdown|\.txt)?$/i.test(p));
  if (!readme) return '';
  return ((await fetchBlob(repo, readme[0], readme[2])) ?? '').toLowerCase();
}

/** Position of the skill's first mention in the README (authors list flagship skills first). */
function readmeRank(readme: string, skill: ParsedSkill): number {
  if (!skill.dir) return -1; // a repo-root skill is the repo's main skill
  const needles = [skill.name.toLowerCase(), skill.dir.split('/').pop()!.toLowerCase()];
  const positions = needles
    .filter((n) => n.length >= 3)
    .map((n) => readme.indexOf(n))
    .filter((i) => i >= 0);
  return positions.length ? Math.min(...positions) : Number.MAX_SAFE_INTEGER;
}

interface MarketplaceFile {
  name?: string;
  plugins?: Array<{ name?: string; source?: unknown; skills?: unknown }>;
}

function normalizeRepoPath(p: string): string {
  return p.replace(/^\.\//, '').replace(/^\.$/, '').replace(/\/+$/, '');
}

/** Find the plugin in .claude-plugin/marketplace.json that ships this skill folder. */
async function findPlugin(repo: RepoInfo, tree: TreeCache, dir: string): Promise<PluginInstall | undefined> {
  const blob = tree.blobs.find(([p]) => p === '.claude-plugin/marketplace.json');
  if (!blob) return undefined;
  const marketplace = safeParse(await fetchBlob(repo, blob[0], blob[2]));
  if (!marketplace?.name || !Array.isArray(marketplace.plugins)) return undefined;

  let best: { plugin: string; depth: number } | undefined;
  for (const plugin of marketplace.plugins) {
    if (!plugin.name || typeof plugin.source !== 'string') continue;
    const source = normalizeRepoPath(plugin.source);
    const skills = Array.isArray(plugin.skills)
      ? plugin.skills.filter((s): s is string => typeof s === 'string').map((s) => normalizeRepoPath(`${source ? `${source}/` : ''}${normalizeRepoPath(s)}`))
      : null;

    const covers = skills
      ? skills.some((s) => dir === s || dir.startsWith(`${s}/`))
      : source === '' || dir === source || dir.startsWith(`${source}/`);
    if (covers && (!best || source.length > best.depth)) best = { plugin: plugin.name, depth: source.length };
  }
  return best ? { marketplace: marketplace.name, plugin: best.plugin } : undefined;
}

function safeParse(text: string | null): MarketplaceFile | null {
  if (!text) return null;
  try {
    return JSON.parse(text) as MarketplaceFile;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Stage 1: candidate pool
// ---------------------------------------------------------------------------

async function buildPool() {
  console.log(`Building candidate pool (top ${POOL_REPOS} skill repos with >= ${MIN_STARS} stars)\n`);

  const repoMap = await discoverRepos();
  await fillCreatedAt(repoMap);
  const repos = Object.values(repoMap)
    .filter((r) => r.stars >= MIN_STARS && !r.archived && !r.fork)
    .sort((a, b) => b.stars - a.stars);

  const parsed: ParsedSkill[] = [];
  const trees = new Map<string, TreeCache>();
  let skippedMirrors = 0;

  // Walk repos from most to least starred, a chunk at a time, until enough repos have skills.
  for (let start = 0; start < repos.length && trees.size < POOL_REPOS; start += 100) {
    const chunk = repos.slice(start, start + 100);
    const chunkTrees = await mapPool(chunk, 8, loadTree);

    const candidates: Candidate[] = [];
    chunk.forEach((repo, i) => {
      const tree = chunkTrees[i];
      if (!tree) return;
      const found = findCandidates(repo, tree);
      if (found.length === 0) return;
      if (found.length > MIRROR_LIMIT) {
        skippedMirrors++;
        return;
      }
      trees.set(repo.full_name, tree);
      const skillRepo = isSkillRepo(repo, tree);
      candidates.push(...found.filter((c) => isPublicSkill(c, skillRepo)));
    });

    const results = await mapPool(candidates, 24, parseCandidate);
    parsed.push(...results.filter((s): s is ParsedSkill => s !== null));
    console.log(
      `  repos ${start + chunk.length}/${repos.length} (down to ${chunk.at(-1)!.stars} stars): ` +
        `${trees.size} with skills, ${parsed.length} skills`,
    );
  }
  console.log(`  skipped ${skippedMirrors} mirror repos with more than ${MIRROR_LIMIT} skills`);

  const unique = dedupe(parsed).sort((a, b) => b.repo.stars - a.repo.stars);
  const ids = assignIds(unique);
  console.log(`  ${unique.length} unique skills (${parsed.length - unique.length} copies removed)`);

  const repoNames = [...new Set(unique.map((s) => s.repo.full_name))];
  const readmeTexts = await mapPool(repoNames, 16, (name) => loadReadme(repoMap[name], trees.get(name)!), progress('READMEs'));
  const readmes = new Map(repoNames.map((name, i) => [name, readmeTexts[i]]));

  const pool: PoolEntry[] = [];
  for (const skill of unique) {
    const tree = trees.get(skill.repo.full_name)!;

    const prefix = skill.dir ? `${skill.dir}/` : '';
    const text = `${skill.name} ${skill.description}`;
    const devHits = countMatches(text, DEV_TERMS);
    const everydayHits = countMatches(text, EVERYDAY_TERMS);

    pool.push({
      key: `${skill.repo.full_name}:${skill.dir}`,
      id: ids.get(skill)!,
      name: /\s/.test(skill.name) ? skill.name : titleCase(skill.name),
      description: skill.description,
      source: skill.repo.full_name,
      path: skill.dir,
      branch: skill.repo.default_branch,
      stars: skill.repo.stars,
      repoDescription: skill.repo.description,
      topics: skill.repo.topics,
      license: skill.license,
      pushedAt: skill.repo.pushed_at,
      skillMdSha: skill.skillMdSha,
      readmeRank: readmeRank(readmes.get(skill.repo.full_name)!, skill),
      plugin: await findPlugin(skill.repo, tree, skill.dir),
      files: skill.files.map(([p]) => p.slice(prefix.length)).sort().slice(0, 80),
      needsReview: !(devHits > 0 && everydayHits === 0),
    });
  }

  fs.writeFileSync(POOL_FILE, JSON.stringify(pool, null, 1));

  console.log(`\nWrote ${pool.length} candidates to ${path.relative(ROOT, POOL_FILE)}`);
  console.log(`  ${pool.filter((p) => !p.needsReview).length} are clearly developer skills (skipped)`);
  writeReviewInput(pool);
}

/**
 * Write review-input.tsv: candidates that still need an audience decision (not yet in
 * data/skill-review.json), at most REVIEW_PER_REPO per repo in README order. Skills from
 * excluded sources or non-skill folders are left out, since select drops them anyway.
 */
function writeReviewInput(pool: PoolEntry[]) {
  const reviewed = readJson<Record<string, ReviewDecision>>(REVIEW_FILE) ?? {};
  const reviewByRepo = new Map<string, PoolEntry[]>();
  const queue = pool.filter(
    (p) => p.needsReview && !isExcludedSource(p.source) && !isNonSkillPath(p.path) && !EXCLUDED_SKILLS.has(p.key),
  );
  for (const entry of queue) {
    reviewByRepo.set(entry.source, [...(reviewByRepo.get(entry.source) ?? []), entry]);
  }
  const toReview = [...reviewByRepo.values()]
    .flatMap((entries) => entries.sort((a, b) => a.readmeRank - b.readmeRank).slice(0, REVIEW_PER_REPO))
    .filter((p) => !reviewed[p.key] && p.stars >= REVIEW_MIN_STARS)
    .sort((a, b) => b.stars - a.stars);
  const clean = (s: string) => s.replace(/[\t\n]/g, ' ');
  fs.writeFileSync(
    REVIEW_INPUT_FILE,
    ['key\tname\tstars\tdescription\trepo_description']
      .concat(toReview.map((p) => [p.key, p.name, p.stars, clean(p.description.slice(0, 400)), clean(p.repoDescription.slice(0, 150))].join('\t')))
      .join('\n'),
  );
  const repos = new Set(toReview.map((p) => p.source)).size;
  console.log(`  ${toReview.length} candidates from ${repos} repos need an audience review → ${path.relative(ROOT, REVIEW_INPUT_FILE)}`);
}

// ---------------------------------------------------------------------------
// Stage 2: select the catalog
// ---------------------------------------------------------------------------

function selectCatalog() {
  const pool = readJson<PoolEntry[]>(POOL_FILE);
  if (!pool) throw new Error(`Missing ${POOL_FILE}; run \`pnpm fetch-skills pool\` first.`);
  const review = readJson<Record<string, ReviewDecision>>(REVIEW_FILE) ?? {};

  const reviewedGeneral = pool.filter((p) => review[p.key]?.audience === 'general');
  const general = reviewedGeneral.filter(
    (p) =>
      !isExcludedSource(p.source) &&
      !isNonSkillPath(p.path) &&
      !EXCLUDED_SKILLS.has(p.key) &&
      !ANTHROPIC_COPY.test(p.description.trim()),
  );
  console.log(
    `${reviewedGeneral.length} of ${pool.length} candidates are reviewed as everyday-user skills; ` +
      `${general.length} remain after excluding company, tutorial and bundled skills`,
  );

  // Per repo, keep the skills its README features first, one per skill name.
  const byRepo = new Map<string, PoolEntry[]>();
  for (const entry of general) byRepo.set(entry.source, [...(byRepo.get(entry.source) ?? []), entry]);
  const capped = [...byRepo.values()].flatMap((entries) => {
    const seenNames = new Set<string>();
    return entries
      .sort((a, b) => a.readmeRank - b.readmeRank || a.path.length - b.path.length || a.path.localeCompare(b.path))
      .filter((entry) => {
        const name = slugify(entry.name);
        if (seenNames.has(name)) return false;
        seenNames.add(name);
        return true;
      })
      .slice(0, SINGLE_SKILL_REPOS.has(entries[0].source.toLowerCase()) ? 1 : PER_REPO);
  });

  const selected = capped
    .sort((a, b) => b.stars - a.stars || a.readmeRank - b.readmeRank)
    .slice(0, LIMIT);

  ensureDir(SKILLMD_DIR);
  const skills = selected.map((entry) => {
    const content = fs.readFileSync(blobCachePath(entry.skillMdSha), 'utf-8');
    fs.writeFileSync(path.join(SKILLMD_DIR, `${entry.id}.md`), content);
    return {
      id: entry.id,
      name: displayName(entry.name, entry.source),
      description: entry.description,
      source: entry.source,
      path: entry.path,
      branch: entry.branch,
      stars: entry.stars,
      repoDescription: entry.repoDescription,
      license: entry.license,
      pushedAt: entry.pushedAt,
      plugin: entry.plugin,
      fileCount: entry.files.length,
      category:
        review[entry.key].category ??
        categorizeSkill({
          name: entry.name,
          description: entry.description,
          path: entry.path,
          repo: entry.source,
          repoDescription: entry.repoDescription,
          topics: entry.topics,
        }),
    };
  });

  const catalog = {
    updatedAt: new Date().toISOString(),
    minStars: MIN_STARS,
    totalRepos: new Set(skills.map((s) => s.source)).size,
    skills,
  };
  fs.writeFileSync(CATALOG_FILE, JSON.stringify(catalog, null, 2) + '\n');

  const byCategory = skills.reduce<Record<string, number>>((acc, s) => {
    acc[s.category] = (acc[s.category] ?? 0) + 1;
    return acc;
  }, {});
  console.log(`Wrote ${skills.length} skills from ${catalog.totalRepos} repos to ${path.relative(ROOT, CATALOG_FILE)}`);
  console.log('By category:', byCategory);
  console.log(`SKILL.md copies for intro writing: ${path.relative(ROOT, SKILLMD_DIR)}/`);
}

// ---------------------------------------------------------------------------

/** Merge reviewer output files (.cache/skills-pipeline/review/*.json) into data/skill-review.json. */
function mergeReview() {
  const pool = readJson<PoolEntry[]>(POOL_FILE) ?? [];
  const known = new Set(pool.map((p) => p.key));
  const review = readJson<Record<string, ReviewDecision>>(REVIEW_FILE) ?? {};
  const reviewDir = path.join(CACHE_DIR, 'review');
  const categories = new Set(['writing', 'design', 'image', 'video', 'social', 'office', 'learning', 'life']);

  let added = 0;
  for (const file of fs.existsSync(reviewDir) ? fs.readdirSync(reviewDir).filter((f) => f.endsWith('.json')) : []) {
    const part = readJson<Record<string, ReviewDecision>>(path.join(reviewDir, file));
    if (!part) {
      console.warn(`  ${file}: not valid JSON, skipped`);
      continue;
    }
    for (const [key, decision] of Object.entries(part)) {
      if (!known.has(key)) {
        console.warn(`  ${file}: unknown key ${key}`);
        continue;
      }
      if (!['general', 'developer', 'skip'].includes(decision.audience)) {
        console.warn(`  ${file}: bad audience for ${key}`);
        continue;
      }
      if (decision.audience === 'general' && !categories.has(decision.category ?? '')) {
        console.warn(`  ${file}: bad category "${decision.category}" for ${key}`);
        continue;
      }
      if (!review[key]) added++;
      review[key] = decision;
    }
  }

  const sorted = Object.fromEntries(Object.entries(review).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(REVIEW_FILE, JSON.stringify(sorted, null, 1) + '\n');
  const counts = Object.values(sorted).reduce<Record<string, number>>((acc, d) => {
    acc[d.audience] = (acc[d.audience] ?? 0) + 1;
    return acc;
  }, {});
  console.log(`Merged ${added} new decisions into ${path.relative(ROOT, REVIEW_FILE)}:`, counts);
}

async function main() {
  ensureDir(CACHE_DIR);
  if (MODE === 'pool') await buildPool();
  else if (MODE === 'review-input') writeReviewInput(readJson<PoolEntry[]>(POOL_FILE) ?? []);
  else if (MODE === 'merge-review') mergeReview();
  else if (MODE === 'select') selectCatalog();
  else throw new Error(`Unknown mode "${MODE}". Use "pool", "review-input", "merge-review" or "select".`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
