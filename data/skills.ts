import { Skill } from '@/lib/types';

export const skills: Skill[] = [
  // Documents
  {
    id: 'pdf',
    name: 'PDF Skill',
    description: 'Read, analyze, and extract information from PDF documents with precision.',
    category: 'documents',
    tags: ['official', 'pdf', 'extraction'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/pdf',
    featured: true,
    official: true,
    useCase: 'Use this skill when you need to read PDF files, extract text content, analyze document structure, or work with PDF-based reports and documentation.',
    howToUse: '1. Place the SKILL.md in your project root or .claude directory\n2. Ask Claude to read or analyze any PDF file\n3. Claude will extract text, tables, and structural information automatically',
    skillMd: `# PDF Skill

This skill enables Claude to read and analyze PDF documents.

## Capabilities
- Extract text content from PDFs
- Analyze document structure
- Read tables and formatted content
- Handle multi-page documents

## Usage
Simply ask Claude to read or analyze a PDF file in your project.

## Example Prompts
- "Read the contents of report.pdf"
- "Extract the key findings from document.pdf"
- "Summarize the PDF in the docs folder"`,
  },
  {
    id: 'docx',
    name: 'DOCX Skill',
    description: 'Create, edit, and manipulate Microsoft Word documents programmatically.',
    category: 'documents',
    tags: ['official', 'word', 'docx'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/docx',
    featured: true,
    official: true,
    useCase: 'Use this skill when you need to create Word documents, edit existing .docx files, or convert content to Word format.',
    howToUse: '1. Add the SKILL.md to your project\n2. Ask Claude to create or edit Word documents\n3. Specify the content, formatting, and structure you need',
    skillMd: `# DOCX Skill

This skill enables Claude to create and edit Microsoft Word documents.

## Capabilities
- Create new Word documents
- Edit existing .docx files
- Apply formatting and styles
- Insert tables and images

## Usage
Ask Claude to create or modify Word documents with your desired content.

## Example Prompts
- "Create a Word document with this report"
- "Add a table of contents to the document"
- "Format the document with proper headings"`,
  },
  {
    id: 'markdown-writer',
    name: 'Markdown Writer',
    description: 'Generate well-structured markdown documentation with consistent formatting.',
    category: 'documents',
    tags: ['markdown', 'documentation', 'writing'],
    author: 'Community',
    repo: 'https://github.com/example/markdown-writer',
    useCase: 'Use this skill when you need to create README files, documentation, or any markdown-formatted content with consistent styling.',
    howToUse: '1. Add the skill to your project\n2. Ask Claude to write documentation\n3. Claude will follow markdown best practices automatically',
    skillMd: `# Markdown Writer Skill

This skill helps Claude write consistent, well-formatted markdown.

## Capabilities
- Generate README files
- Create documentation with proper structure
- Use consistent heading hierarchy
- Format code blocks correctly

## Usage
Ask Claude to write markdown documentation for your project.`,
  },

  // Presentations
  {
    id: 'pptx',
    name: 'PPTX Skill',
    description: 'Create professional PowerPoint presentations with slides, charts, and animations.',
    category: 'presentations',
    tags: ['official', 'powerpoint', 'pptx'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/pptx',
    featured: true,
    official: true,
    useCase: 'Use this skill when you need to create presentation slides, generate pitch decks, or build visual presentations from content.',
    howToUse: '1. Add the SKILL.md to your project\n2. Describe the presentation you want\n3. Claude will generate a .pptx file with your content',
    skillMd: `# PPTX Skill

This skill enables Claude to create PowerPoint presentations.

## Capabilities
- Create slide decks from scratch
- Add text, images, and charts
- Apply consistent themes
- Generate speaker notes

## Usage
Describe your presentation needs and Claude will create a .pptx file.

## Example Prompts
- "Create a 10-slide pitch deck for my startup"
- "Make a presentation about our Q4 results"
- "Generate slides from this document"`,
  },
  {
    id: 'slide-designer',
    name: 'Slide Designer',
    description: 'Design visually appealing slides with modern layouts and graphics.',
    category: 'presentations',
    tags: ['design', 'slides', 'visual'],
    author: 'Community',
    repo: 'https://github.com/example/slide-designer',
    useCase: 'Use this skill when you want presentations with strong visual design, not just content organization.',
    howToUse: '1. Add the skill to your project\n2. Provide content and design preferences\n3. Claude will create visually polished slides',
    skillMd: `# Slide Designer Skill

This skill focuses on visual design for presentations.

## Capabilities
- Modern slide layouts
- Color scheme recommendations
- Visual hierarchy optimization
- Icon and graphic suggestions

## Usage
Describe your content and visual preferences for beautiful slides.`,
  },

  // Data
  {
    id: 'xlsx',
    name: 'XLSX Skill',
    description: 'Create and manipulate Excel spreadsheets with formulas, charts, and data analysis.',
    category: 'data',
    tags: ['official', 'excel', 'xlsx'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/xlsx',
    featured: true,
    official: true,
    useCase: 'Use this skill when you need to create Excel files, analyze spreadsheet data, or generate reports with charts and formulas.',
    howToUse: '1. Add the SKILL.md to your project\n2. Ask Claude to create or analyze Excel files\n3. Specify formulas, charts, or analysis you need',
    skillMd: `# XLSX Skill

This skill enables Claude to work with Excel spreadsheets.

## Capabilities
- Create new spreadsheets
- Add formulas and functions
- Generate charts and graphs
- Analyze existing data

## Usage
Ask Claude to create or analyze Excel files with your data.

## Example Prompts
- "Create a spreadsheet to track monthly expenses"
- "Add a pivot table to analyze sales data"
- "Generate a chart from this data"`,
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    description: 'Perform statistical analysis, data visualization, and insights extraction.',
    category: 'data',
    tags: ['analysis', 'statistics', 'visualization'],
    author: 'Community',
    repo: 'https://github.com/example/data-analyst',
    useCase: 'Use this skill when you need to analyze datasets, find patterns, create visualizations, or generate data-driven insights.',
    howToUse: '1. Add the skill and provide your data\n2. Ask Claude to analyze specific aspects\n3. Get statistical insights and visualizations',
    skillMd: `# Data Analyst Skill

This skill enables comprehensive data analysis capabilities.

## Capabilities
- Statistical analysis
- Pattern detection
- Data visualization recommendations
- Insight generation

## Usage
Provide your data and ask for specific analysis or insights.`,
  },

  // Coding
  {
    id: 'mcp-builder',
    name: 'MCP Builder',
    description: 'Build Model Context Protocol servers and integrations for AI applications.',
    category: 'coding',
    tags: ['official', 'mcp', 'integration'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/mcp-builder',
    featured: true,
    official: true,
    useCase: 'Use this skill when you need to create MCP servers, build AI tool integrations, or extend Claude\'s capabilities with custom tools.',
    howToUse: '1. Add the SKILL.md to your project\n2. Describe the MCP server you want to build\n3. Claude will generate the server code and configuration',
    skillMd: `# MCP Builder Skill

This skill helps Claude build Model Context Protocol servers.

## Capabilities
- Generate MCP server boilerplate
- Create tool definitions
- Build resource providers
- Configure transport layers

## Usage
Describe the tools or resources you want to expose via MCP.

## Example Prompts
- "Create an MCP server for database queries"
- "Build a tool that fetches weather data"
- "Generate an MCP server for file operations"`,
  },
  {
    id: 'code-review',
    name: 'Code Review',
    description: 'Perform thorough code reviews with security, performance, and best practice analysis.',
    category: 'coding',
    tags: ['review', 'quality', 'security'],
    author: 'Community',
    repo: 'https://github.com/example/code-review',
    featured: true,
    useCase: 'Use this skill when you want comprehensive code reviews that check for bugs, security issues, and adherence to best practices.',
    howToUse: '1. Add the skill to your project\n2. Ask Claude to review specific files or changes\n3. Get detailed feedback with suggested improvements',
    skillMd: `# Code Review Skill

This skill enables thorough, consistent code reviews.

## Capabilities
- Security vulnerability detection
- Performance analysis
- Best practice enforcement
- Suggested improvements

## Review Categories
- Logic errors
- Security issues
- Performance bottlenecks
- Code style
- Documentation gaps

## Usage
Ask Claude to review your code for comprehensive feedback.`,
  },
  {
    id: 'debugger',
    name: 'Debugger',
    description: 'Systematic debugging assistance with root cause analysis and fix suggestions.',
    category: 'coding',
    tags: ['debugging', 'troubleshooting', 'errors'],
    author: 'Community',
    repo: 'https://github.com/example/debugger',
    useCase: 'Use this skill when you encounter bugs and need systematic help identifying root causes and implementing fixes.',
    howToUse: '1. Add the skill to your project\n2. Describe the bug or paste error messages\n3. Claude will analyze and suggest fixes',
    skillMd: `# Debugger Skill

This skill provides systematic debugging assistance.

## Capabilities
- Error message analysis
- Root cause identification
- Step-by-step debugging
- Fix suggestions

## Usage
Describe your bug or paste error messages for analysis.`,
  },

  // Design
  {
    id: 'frontend-design',
    name: 'Frontend Design',
    description: 'Create beautiful, responsive frontend designs with modern UI patterns.',
    category: 'design',
    tags: ['official', 'ui', 'frontend'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/frontend-design',
    featured: true,
    official: true,
    useCase: 'Use this skill when building user interfaces and want Claude to follow modern design principles and create visually appealing components.',
    howToUse: '1. Add the SKILL.md to your project\n2. Describe the UI you want to build\n3. Claude will generate well-designed components',
    skillMd: `# Frontend Design Skill

This skill enables Claude to create beautiful frontend designs.

## Capabilities
- Modern UI patterns
- Responsive layouts
- Accessible components
- Consistent styling

## Design Principles
- Visual hierarchy
- Color theory
- Typography
- Spacing systems

## Usage
Describe your UI needs and Claude will create polished designs.`,
  },
  {
    id: 'artifacts',
    name: 'Artifacts',
    description: 'Generate interactive React components and visual artifacts.',
    category: 'design',
    tags: ['react', 'interactive', 'components'],
    author: 'Community',
    repo: 'https://github.com/example/artifacts',
    useCase: 'Use this skill when you need to quickly prototype interactive UI components or create visual demonstrations.',
    howToUse: '1. Add the skill to your project\n2. Describe the component you want\n3. Claude will generate interactive React code',
    skillMd: `# Artifacts Skill

This skill helps create interactive React artifacts.

## Capabilities
- Interactive components
- Data visualizations
- Prototype UIs
- Demo implementations

## Usage
Describe the interactive component you want to create.`,
  },

  // Automation
  {
    id: 'git-workflow',
    name: 'Git Workflow',
    description: 'Streamline Git operations with conventional commits, branching strategies, and PR templates.',
    category: 'automation',
    tags: ['git', 'workflow', 'version-control'],
    author: 'Community',
    repo: 'https://github.com/example/git-workflow',
    useCase: 'Use this skill when you want Claude to follow consistent Git practices, create proper commit messages, and manage branches effectively.',
    howToUse: '1. Add the skill to your project\n2. Claude will follow Git best practices automatically\n3. Ask for specific Git operations when needed',
    skillMd: `# Git Workflow Skill

This skill enforces Git best practices.

## Capabilities
- Conventional commits
- Branch naming conventions
- PR templates
- Changelog generation

## Conventions
- feat: New features
- fix: Bug fixes
- docs: Documentation
- refactor: Code refactoring

## Usage
Claude will automatically follow Git conventions.`,
  },
  {
    id: 'ci-cd',
    name: 'CI/CD',
    description: 'Set up and manage continuous integration and deployment pipelines.',
    category: 'automation',
    tags: ['ci', 'cd', 'devops'],
    author: 'Community',
    repo: 'https://github.com/example/ci-cd',
    useCase: 'Use this skill when setting up GitHub Actions, configuring deployment pipelines, or automating your build process.',
    howToUse: '1. Add the skill to your project\n2. Describe your CI/CD requirements\n3. Claude will generate workflow configurations',
    skillMd: `# CI/CD Skill

This skill helps set up CI/CD pipelines.

## Capabilities
- GitHub Actions workflows
- Build automation
- Test automation
- Deployment scripts

## Supported Platforms
- GitHub Actions
- Vercel
- AWS
- Docker

## Usage
Describe your CI/CD needs for pipeline configuration.`,
  },

  // Communication
  {
    id: 'email-writer',
    name: 'Email Writer',
    description: 'Compose professional emails with appropriate tone and structure.',
    category: 'communication',
    tags: ['email', 'writing', 'professional'],
    author: 'Community',
    repo: 'https://github.com/example/email-writer',
    useCase: 'Use this skill when you need to write professional emails, respond to business communications, or craft important messages.',
    howToUse: '1. Add the skill to your project\n2. Describe the email context and purpose\n3. Claude will draft a professional email',
    skillMd: `# Email Writer Skill

This skill helps compose professional emails.

## Capabilities
- Professional tone
- Clear structure
- Appropriate formatting
- Follow-up suggestions

## Email Types
- Business inquiries
- Project updates
- Client communication
- Internal memos

## Usage
Describe your email needs and context for a draft.`,
  },
  {
    id: 'slack-bot',
    name: 'Slack Bot',
    description: 'Build and manage Slack bot integrations and automated responses.',
    category: 'communication',
    tags: ['slack', 'bot', 'integration'],
    author: 'Community',
    repo: 'https://github.com/example/slack-bot',
    useCase: 'Use this skill when building Slack bots, creating automated Slack messages, or integrating with Slack APIs.',
    howToUse: '1. Add the skill to your project\n2. Describe your Slack bot requirements\n3. Claude will generate bot code and configurations',
    skillMd: `# Slack Bot Skill

This skill helps build Slack bot integrations.

## Capabilities
- Bot message formatting
- Slash command handlers
- Interactive components
- Webhook integrations

## Usage
Describe your Slack bot functionality for implementation.`,
  },

  // Research
  {
    id: 'web-researcher',
    name: 'Web Researcher',
    description: 'Conduct thorough web research with source verification and summary generation.',
    category: 'research',
    tags: ['research', 'web', 'analysis'],
    author: 'Community',
    repo: 'https://github.com/example/web-researcher',
    featured: true,
    useCase: 'Use this skill when you need to research topics, gather information from multiple sources, and synthesize findings.',
    howToUse: '1. Add the skill to your project\n2. Describe your research topic\n3. Claude will gather and synthesize information',
    skillMd: `# Web Researcher Skill

This skill enables thorough web research.

## Capabilities
- Multi-source research
- Source verification
- Summary generation
- Citation formatting

## Research Process
1. Topic analysis
2. Source identification
3. Information gathering
4. Synthesis and summary

## Usage
Describe your research topic for comprehensive analysis.`,
  },
  {
    id: 'competitor-analyst',
    name: 'Competitor Analyst',
    description: 'Analyze competitors with feature comparison, market positioning, and strategic insights.',
    category: 'research',
    tags: ['competitive', 'analysis', 'strategy'],
    author: 'Community',
    repo: 'https://github.com/example/competitor-analyst',
    useCase: 'Use this skill when you need to analyze competitors, compare features, or understand market positioning.',
    howToUse: '1. Add the skill to your project\n2. Provide competitor information\n3. Claude will generate comprehensive analysis',
    skillMd: `# Competitor Analyst Skill

This skill enables competitive analysis.

## Capabilities
- Feature comparison
- Market positioning
- SWOT analysis
- Strategic recommendations

## Analysis Areas
- Product features
- Pricing models
- Target audience
- Market share

## Usage
Provide competitor details for comprehensive analysis.`,
  },
];
