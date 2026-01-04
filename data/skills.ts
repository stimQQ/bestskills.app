import { Skill } from '@/lib/types';

export const skills: Skill[] = [
  // ==================== Documents ====================
  {
    id: 'pdf',
    name: 'PDF',
    description: 'Comprehensive PDF manipulation: extract text, tables, merge, split, OCR, watermarks, and form filling.',
    category: 'documents',
    tags: ['official', 'pdf', 'extraction', 'ocr'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/pdf',
    featured: true,
    official: true,
    useCase: 'Use when you need to read PDFs, extract text/tables, merge documents, split pages, apply OCR to scanned docs, add watermarks, or fill PDF forms.',
    howToUse: '1. Add the skill to your project\n2. Use pypdf for merging/splitting, pdfplumber for text/table extraction\n3. Use pytesseract for OCR on scanned documents\n4. Use reportlab for creating new PDFs',
    skillMd: `# PDF Processing Skill

Comprehensive PDF manipulation using Python libraries and CLI tools.

## Key Libraries
- **pypdf**: Merge, split, rotate, extract metadata
- **pdfplumber**: Text and table extraction with layout preservation
- **reportlab**: Create PDFs (Canvas for drawing, Platypus for documents)

## CLI Tools
- **pdftotext**: Extract text with layout preservation
- **qpdf**: Merge, split, rotate, decrypt
- **pdftk**: Alternative for merging/splitting

## Advanced Features
- OCR with pytesseract for scanned documents
- Watermark application
- Image extraction via pdfimages
- Password protection
- Form filling (see forms.md)`,
  },
  {
    id: 'docx',
    name: 'DOCX',
    description: 'Create, edit, and analyze Word documents with tracked changes, formatting, and OOXML manipulation.',
    category: 'documents',
    tags: ['official', 'word', 'docx', 'ooxml'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/docx',
    featured: true,
    official: true,
    useCase: 'Use when creating Word documents, editing existing .docx files, implementing tracked changes (redlining), or accessing document metadata and comments.',
    howToUse: '1. Convert to markdown via pandoc for reading\n2. Use docx-js (TypeScript) for creating new documents\n3. Use Python Document library for editing\n4. Unpack/pack OOXML for advanced manipulation',
    skillMd: `# DOCX Skill

Create, edit, and analyze Word documents through multiple workflows.

## Core Capabilities
- **Reading**: Convert to markdown via pandoc, or access raw XML
- **Creating**: Use docx-js with Document, Paragraph, TextRun components
- **Editing**: Python Document library for OOXML manipulation
- **Redlining**: Tracked changes with systematic batch editing

## Key Commands
\`\`\`bash
# Unpack for editing
python ooxml/scripts/unpack.py <file.docx> <directory>

# Repack after changes
python ooxml/scripts/pack.py <directory> <output.docx>
\`\`\`

## Important
Read reference docs (ooxml.md ~600 lines) before major operations.`,
  },
  {
    id: 'doc-coauthoring',
    name: 'Doc Co-Authoring',
    description: 'Structured collaborative document creation with context gathering, refinement, and reader testing.',
    category: 'documents',
    tags: ['official', 'collaboration', 'writing', 'workflow'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring',
    official: true,
    useCase: 'Use when writing docs, drafting proposals, creating specs, PRDs, design docs, or RFCs that need structured collaboration.',
    howToUse: '1. Stage 1: Context gathering - close knowledge gaps\n2. Stage 2: Refinement - brainstorm, curate, draft sections\n3. Stage 3: Reader testing - validate with fresh perspective',
    skillMd: `# Doc Co-Authoring Workflow

Structured collaborative document creation in three stages.

## Stage 1: Context Gathering
- Understand document type, audience, desired impact
- Close knowledge gaps through questions
- Handle templates and shared documents

## Stage 2: Refinement & Structure
- Clarifying questions → Brainstorm 5-20 options
- Curate selections → Draft → Iterate
- Use str_replace for edits, not full reprints

## Stage 3: Reader Testing
- Test with fresh readers (sub-agents or manual)
- Check for ambiguity and false assumptions
- Validate comprehension

## Trigger Words
"write a doc", "draft a proposal", "create a spec", PRD, RFC`,
  },

  // ==================== Presentations ====================
  {
    id: 'pptx',
    name: 'PPTX',
    description: 'Create and edit PowerPoint presentations with templates, themes, and Office Open XML manipulation.',
    category: 'presentations',
    tags: ['official', 'powerpoint', 'slides', 'ooxml'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/pptx',
    featured: true,
    official: true,
    useCase: 'Use when creating slide decks, editing existing presentations, extracting content, or working with PowerPoint templates.',
    howToUse: '1. Extract text with markitdown\n2. Use html2pptx for new presentations\n3. Unpack PPTX to edit XML directly\n4. Use scripts for thumbnail grids and slide rearrangement',
    skillMd: `# PPTX Skill

Create and edit PowerPoint presentations.

## Reading & Analysis
\`\`\`bash
python -m markitdown file.pptx  # Extract text
python ooxml/scripts/unpack.py  # Access XML
\`\`\`

## Creating New Presentations
- Use html2pptx workflow
- 17 example color palettes available
- Web-safe fonts: Arial, Helvetica, Georgia
- 16:9 aspect ratio (720pt × 405pt)

## Template-Based Creation
\`\`\`bash
python scripts/thumbnail.py presentation.pptx
python scripts/rearrange.py input.pptx output.pptx 0,34,50
python scripts/replace.py working.pptx replacements.json output.pptx
\`\`\`

## Important
- 0-based slide indexing
- Validate after each XML edit
- Two-column layouts preferred for charts/tables`,
  },
  {
    id: 'theme-factory',
    name: 'Theme Factory',
    description: '10 professional themes with cohesive color palettes and font pairings for presentations and documents.',
    category: 'presentations',
    tags: ['official', 'themes', 'styling', 'colors'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/theme-factory',
    official: true,
    useCase: 'Use when you need professional, cohesive theming for presentations, documents, or web pages.',
    howToUse: '1. View theme showcase document\n2. Select from 10 pre-built themes\n3. Confirm selection\n4. Theme is applied with colors and typography',
    skillMd: `# Theme Factory

Professional styling toolkit with 10 curated themes.

## Available Themes
1. Ocean Depths
2. Sunset Boulevard
3. Forest Canopy
4. Modern Minimalist
5. Golden Hour
6. Arctic Frost
7. Desert Rose
8. Tech Innovation
9. Botanical Garden
10. Midnight Galaxy

## Each Theme Includes
- Cohesive color palette with hex codes
- Complementary font pairings (headers + body)
- Consistent styling across artifacts

## Custom Themes
Request custom themes based on descriptions - generated following same specifications as pre-built options.`,
  },

  // ==================== Data ====================
  {
    id: 'xlsx',
    name: 'XLSX',
    description: 'Create Excel spreadsheets with formulas, charts, financial formatting, and zero-error validation.',
    category: 'data',
    tags: ['official', 'excel', 'spreadsheet', 'formulas'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/xlsx',
    featured: true,
    official: true,
    useCase: 'Use when creating Excel files, building financial models, analyzing data, or generating spreadsheets with formulas and charts.',
    howToUse: '1. Use pandas for data analysis and bulk operations\n2. Use openpyxl for formatting and formulas\n3. Run recalc.py before delivery to verify formulas\n4. Follow color coding standards for financial models',
    skillMd: `# XLSX Skill

Create Excel spreadsheets with professional standards.

## Key Requirements
- **Zero Formula Errors**: No #REF!, #DIV/0!, #VALUE!, #N/A, #NAME?
- **Use Formulas**: Never hardcode calculated values

## Color Coding (Financial Models)
- **Blue text**: Hardcoded inputs
- **Black text**: Formulas/calculations
- **Green text**: Cross-sheet links
- **Red text**: External file links
- **Yellow background**: Key assumptions

## Number Formatting
- Currency: $#,##0 with units in headers
- Zeros display as "-"
- Percentages: 0.0%
- Negatives: (parentheses)

## Tools
- **pandas**: Analysis, visualization, bulk ops
- **openpyxl**: Formatting, formulas
- **recalc.py**: Validate formulas before delivery`,
  },

  // ==================== Coding ====================
  {
    id: 'mcp-builder',
    name: 'MCP Builder',
    description: 'Build high-quality Model Context Protocol servers with a four-phase development process.',
    category: 'coding',
    tags: ['official', 'mcp', 'integration', 'api'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/mcp-builder',
    featured: true,
    official: true,
    useCase: 'Use when building MCP servers to extend LLM capabilities, creating tool integrations, or connecting AI to external services.',
    howToUse: '1. Research: Study MCP design principles and target API\n2. Implement: Build with TypeScript SDK (recommended)\n3. Review: Test with MCP Inspector\n4. Evaluate: Create 10 complex test questions',
    skillMd: `# MCP Server Development

Build Model Context Protocol servers for LLM integrations.

## Four-Phase Process

### Phase 1: Research & Planning
- Study MCP design principles
- Review modelcontextprotocol.io docs
- Choose stack (TypeScript recommended)
- Plan API endpoint implementation

### Phase 2: Implementation
- Set up project structure
- Build API client, error handling
- Implement tools with schemas
- Use async operations + pagination

### Phase 3: Review & Test
- Verify code quality
- Test with MCP Inspector
- Run quality checks

### Phase 4: Evaluation
- Create 10 complex test questions
- Independent, read-only, verifiable

## Key Principles
- Clear, action-oriented tool names
- Actionable error messages
- Include tool annotations (readOnlyHint, etc.)`,
  },
  {
    id: 'web-artifacts-builder',
    name: 'Web Artifacts Builder',
    description: 'Create sophisticated Claude.ai HTML artifacts with React 18, TypeScript, Tailwind, and shadcn/ui.',
    category: 'coding',
    tags: ['official', 'react', 'artifacts', 'frontend'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder',
    official: true,
    useCase: 'Use when creating interactive React artifacts for Claude.ai, building self-contained HTML demos, or prototyping UIs.',
    howToUse: '1. Run scripts/init-artifact.sh to initialize\n2. Develop with React + TypeScript + Tailwind\n3. Bundle with scripts/bundle-artifact.sh\n4. Share the single bundle.html file',
    skillMd: `# Web Artifacts Builder

Create sophisticated HTML artifacts for Claude.ai.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS 3.4.1 + shadcn/ui
- Parcel for bundling
- 40+ pre-installed shadcn/ui components

## Workflow
\`\`\`bash
# 1. Initialize project
scripts/init-artifact.sh

# 2. Develop your artifact
# Modify generated code

# 3. Bundle to single HTML
scripts/bundle-artifact.sh
\`\`\`

## Output
Single \`bundle.html\` with all JS, CSS, and dependencies inlined.

## Design Note
Avoid AI-generated aesthetics: excessive centered layouts, purple gradients, uniform rounded corners, Inter font.`,
  },
  {
    id: 'webapp-testing',
    name: 'Web App Testing',
    description: 'Test local web applications through Python Playwright scripts with server lifecycle management.',
    category: 'coding',
    tags: ['official', 'testing', 'playwright', 'automation'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/webapp-testing',
    official: true,
    useCase: 'Use when testing local web applications, automating browser interactions, or validating dynamic web apps.',
    howToUse: '1. For static HTML: Read file, find selectors, write Playwright script\n2. For dynamic apps: Use with_server.py to manage servers\n3. Wait for networkidle before inspection\n4. Run scripts with --help first',
    skillMd: `# Web Application Testing

Test local web apps with Python Playwright.

## Decision Tree
1. **Static HTML**: Read file → find selectors → write script
2. **Dynamic (no server)**: Use helper script to manage servers
3. **Dynamic (server running)**: Reconnaissance-then-action pattern

## Key Script
\`\`\`bash
scripts/with_server.py  # Manages server lifecycle
\`\`\`

## Best Practices
- Run scripts with \`--help\` first
- Wait for \`page.wait_for_load_state('networkidle')\`
- Use synchronous Playwright patterns
- Select by text, role, CSS, or IDs

## Multi-Server Support
Handles backend + frontend servers through single command.`,
  },
  {
    id: 'skill-creator',
    name: 'Skill Creator',
    description: 'Guide for creating effective skills that extend Claude with specialized knowledge and workflows.',
    category: 'coding',
    tags: ['official', 'meta', 'development'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/skill-creator',
    official: true,
    useCase: 'Use when creating new skills or updating existing skills to extend Claude\'s capabilities.',
    howToUse: '1. Define YAML frontmatter (name + description)\n2. Write markdown body with instructions\n3. Optionally bundle resources (scripts/, references/, assets/)\n4. Test and iterate',
    skillMd: `# Skill Creator

Guide for building effective skills.

## SKILL.md Structure
\`\`\`yaml
name: my-skill
description: What this skill does and when to use it.
license: Complete terms in LICENSE.txt
\`\`\`

## Markdown Body
- Implementation instructions
- Workflow guidance
- Examples and best practices

## Optional Resources
- \`scripts/\` - Helper scripts
- \`references/\` - Documentation
- \`assets/\` - Images, templates

## Best Practices
- Clear, specific descriptions
- Actionable instructions
- Include examples
- Test with real scenarios`,
  },

  // ==================== Design ====================
  {
    id: 'frontend-design',
    name: 'Frontend Design',
    description: 'Create distinctive, production-grade frontend interfaces that avoid generic aesthetics.',
    category: 'design',
    tags: ['official', 'ui', 'frontend', 'css'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/frontend-design',
    featured: true,
    official: true,
    useCase: 'Use when building user interfaces that need distinctive design, not generic templates. For production-grade frontends with strong visual identity.',
    howToUse: '1. Establish purpose, tone, and constraints first\n2. Choose a clear conceptual direction\n3. Select characterful fonts and cohesive palettes\n4. Prioritize CSS animations and intentional composition',
    skillMd: `# Frontend Design Skill

Create distinctive, production-grade interfaces.

## Design Thinking Process
1. Understand context before coding
2. Establish purpose, tone, constraints
3. Choose clear conceptual direction
4. Execute with precision

## Aesthetic Execution
- **Typography**: Characterful fonts, not defaults
- **Color**: Cohesive palettes via CSS variables
- **Motion**: CSS animations, staggered reveals
- **Composition**: Asymmetry, overlap, grid-breaking

## What to Avoid
- Predictable layouts
- Overused fonts (Inter, Roboto, Arial)
- Clichéd color schemes
- Cookie-cutter patterns

## Principle
Match implementation complexity to aesthetic vision.`,
  },
  {
    id: 'algorithmic-art',
    name: 'Algorithmic Art',
    description: 'Create generative art with p5.js by developing an algorithmic philosophy, then expressing it in code.',
    category: 'design',
    tags: ['official', 'generative', 'p5js', 'creative'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/algorithmic-art',
    official: true,
    useCase: 'Use when creating generative/algorithmic art, interactive visualizations, or exploring computational aesthetics.',
    howToUse: '1. Create algorithmic philosophy (.md) - name the movement, articulate the worldview\n2. Implement in p5.js - self-contained HTML with seed controls\n3. Include parameter controls for exploration',
    skillMd: `# Algorithmic Art

Create generative art through computational philosophy.

## Two-Step Process

### 1. Algorithmic Philosophy (.md)
- Name the movement (1-2 words)
- Write 4-6 paragraphs on computational worldview
- Emphasize noise functions, particle behaviors
- Focus on emergent complexity

### 2. p5.js Implementation
- Self-contained HTML from templates/viewer.html
- Seeded randomness for reproducibility
- Parameter controls for real-time exploration
- Seed navigation (prev/next/random/jump)

## Key Principle
"The algorithm flows from the philosophy, not from a menu of options."

## Output
Interactive viewer with regenerate, reset, and download buttons.`,
  },
  {
    id: 'canvas-design',
    name: 'Canvas Design',
    description: 'Create museum-quality visual art in PNG and PDF formats using design philosophy as foundation.',
    category: 'design',
    tags: ['official', 'art', 'visual', 'canvas'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/canvas-design',
    official: true,
    useCase: 'Use when creating high-quality visual designs, posters, or artwork that prioritizes visual communication over text.',
    howToUse: '1. Develop visual philosophy manifesto (4-6 paragraphs)\n2. Express it visually on canvas\n3. Focus on form, space, color, composition\n4. Refine rather than add elements',
    skillMd: `# Canvas Design

Create museum-quality visual art.

## Two-Step Process
1. **Philosophy** (.md): 4-6 paragraphs on form, space, color
2. **Canvas** (.pdf/.png): Visual expression

## Standards
- Work should appear "as if it took countless hours"
- "Painstaking attention" from "top of field"
- Professional-grade typography and spacing

## Critical Requirements
- Information communicates visually, not through text
- Nothing overlaps; proper margins
- Refinement over addition
- Never cartoonish or amateur

## Output
Single downloadable .pdf or .png with philosophy .md`,
  },
  {
    id: 'brand-guidelines',
    name: 'Brand Guidelines',
    description: 'Apply Anthropic brand identity with official colors, typography, and visual formatting standards.',
    category: 'design',
    tags: ['official', 'branding', 'anthropic', 'styling'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/brand-guidelines',
    official: true,
    useCase: 'Use when creating Anthropic-branded artifacts, applying official brand colors and typography.',
    howToUse: '1. Skill auto-applies fonts based on text size\n2. Headings 24pt+ use Poppins\n3. Body text uses Lora\n4. Colors selected relative to backgrounds',
    skillMd: `# Anthropic Brand Styling

Apply official Anthropic brand identity.

## Color Palette
- **Core**: Dark (#141413), Light (#faf9f5)
- **Gray**: Mid (#b0aea5), Light (#e8e6dc)
- **Accents**: Orange (#d97757), Blue (#6a9bcc), Green (#788c5d)

## Typography
- **Headings**: Poppins (Arial fallback)
- **Body**: Lora (Georgia fallback)

## Auto-Application
- 24pt+ text → Poppins
- Body content → Lora
- Colors via RGBColor class
- Accent colors cycle for shapes

## Note
Works without font installation; pre-installing optimizes results.`,
  },

  // ==================== Communication ====================
  {
    id: 'internal-comms',
    name: 'Internal Comms',
    description: 'Create internal communications: 3P updates, newsletters, FAQs, status reports, and incident reports.',
    category: 'communication',
    tags: ['official', 'writing', 'business', 'templates'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/internal-comms',
    official: true,
    useCase: 'Use when writing 3P updates (Progress/Plans/Problems), company newsletters, FAQ responses, status reports, or incident reports.',
    howToUse: '1. Identify communication type\n2. Load matching guideline from examples/\n3. Follow template for formatting, tone, content',
    skillMd: `# Internal Communications

Create professional internal comms.

## Communication Types
- 3P updates (Progress, Plans, Problems)
- Company newsletters
- FAQ responses
- Status reports
- Leadership updates
- Project updates
- Incident reports

## Available Templates
- \`3p-updates.md\` - Team progress reports
- \`company-newsletter.md\` - Org-wide messaging
- \`faq-answers.md\` - Common questions
- \`general-comms.md\` - Other internal comms

## Usage
Identify category → Load guideline → Follow template.

If request doesn't fit templates, ask for clarification.`,
  },
  {
    id: 'slack-gif-creator',
    name: 'Slack GIF Creator',
    description: 'Create animated GIFs optimized for Slack with validation tools and animation concepts.',
    category: 'communication',
    tags: ['official', 'gif', 'slack', 'animation'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator',
    official: true,
    useCase: 'Use when creating animated GIFs for Slack - emoji reactions or message GIFs with proper dimensions and optimization.',
    howToUse: '1. Choose dimensions: 128x128 (emoji) or 480x480 (message)\n2. Use GIFBuilder to assemble frames\n3. Validate with Slack requirements checker\n4. Apply easing functions for smooth motion',
    skillMd: `# Slack GIF Creator

Create optimized animated GIFs for Slack.

## Technical Requirements
- **Emoji GIFs**: 128x128px, under 3 seconds
- **Message GIFs**: 480x480px
- **Frame rate**: 10-30 FPS
- **Colors**: 48-128 palette

## Core Tools
1. **GIFBuilder** - Assemble and optimize frames
2. **Validators** - Check Slack requirements
3. **Easing Functions** - ease_out, bounce_out, elastic_out
4. **Frame Helpers** - Gradients, circles, text, stars

## Animation Patterns
- Shake/vibrate (oscillation)
- Pulse/heartbeat (scaling)
- Bounce physics
- Rotation, fade, slide, zoom
- Particle bursts

## Philosophy
Use PIL primitives creatively, not rigid templates.`,
  },
];
