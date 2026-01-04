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

  // ==================== More Data ====================
  {
    id: 'csv-analyzer',
    name: 'CSV Analyzer',
    description: 'Analyze CSV files: summarize columns, detect patterns, clean data, and generate insights.',
    category: 'data',
    tags: ['csv', 'analysis', 'pandas'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when analyzing CSV data, generating summary statistics, cleaning datasets, or identifying data quality issues.',
    howToUse: '1. Load CSV with pandas\n2. Generate column statistics\n3. Identify missing/duplicate values\n4. Create visualizations',
    skillMd: `# CSV Analysis

Comprehensive CSV data analysis.

## Quick Analysis
\`\`\`python
import pandas as pd
df = pd.read_csv('data.csv')
print(df.describe())
print(df.info())
\`\`\`

## Data Quality Checks
- Missing values per column
- Duplicate rows
- Data type mismatches
- Outlier detection

## Output
- Summary statistics
- Distribution plots
- Correlation matrix
- Data quality report`,
  },
  {
    id: 'hf-dataset-creator',
    name: 'HF Dataset Creator',
    description: 'Create structured training datasets for Hugging Face with proper formatting and validation.',
    category: 'data',
    tags: ['huggingface', 'datasets', 'ml', 'training'],
    author: 'Hugging Face',
    repo: 'https://github.com/huggingface/skills',
    official: false,
    useCase: 'Use when creating datasets for ML training, formatting data for Hugging Face Hub, or preparing fine-tuning data.',
    howToUse: '1. Define dataset schema\n2. Format data to required structure\n3. Validate with datasets library\n4. Push to Hugging Face Hub',
    skillMd: `# HF Dataset Creation

Create training datasets for Hugging Face.

## Dataset Formats
- JSON Lines (.jsonl)
- Parquet for large datasets
- CSV for simple structures

## Schema Definition
\`\`\`python
from datasets import Dataset, Features, Value

features = Features({
    'text': Value('string'),
    'label': Value('int32')
})
\`\`\`

## Validation
- Check for missing values
- Verify data types
- Validate against schema
- Test loading with datasets`,
  },
  {
    id: 'd3-visualization',
    name: 'D3.js Visualization',
    description: 'Create interactive data visualizations with D3.js: charts, graphs, maps, and custom diagrams.',
    category: 'data',
    tags: ['d3', 'visualization', 'charts', 'interactive'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when creating custom data visualizations, interactive charts, or complex diagrams that go beyond standard charting libraries.',
    howToUse: '1. Select data and visualization type\n2. Set up SVG canvas with margins\n3. Create scales and axes\n4. Binddata and render elements',
    skillMd: `# D3.js Visualization

Create custom interactive visualizations.

## Setup
\`\`\`javascript
const svg = d3.select('#chart')
  .append('svg')
  .attr('width', width + margin.left + margin.right)
  .attr('height', height + margin.top + margin.bottom);
\`\`\`

## Common Patterns
- Scales: scaleLinear, scaleTime, scaleBand
- Axes: axisBottom, axisLeft
- Shapes: line, area, arc

## Interactions
- Tooltips on hover
- Zoom and pan
- Brush selection
- Transitions`,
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

  // ==================== More Coding ====================
  {
    id: 'code-review',
    name: 'Code Review',
    description: 'Automated PR review with security checks, performance analysis, and best practice validation.',
    category: 'coding',
    tags: ['review', 'security', 'best-practices'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when reviewing pull requests, checking code quality, identifying security issues, or enforcing coding standards.',
    howToUse: '1. Analyze PR diff\n2. Check for security vulnerabilities\n3. Validate coding standards\n4. Provide actionable feedback',
    skillMd: `# Code Review Automation

Comprehensive PR review and analysis.

## Review Checklist
- Security vulnerabilities (OWASP Top 10)
- Performance bottlenecks
- Code style consistency
- Test coverage
- Documentation completeness

## Security Checks
- SQL injection patterns
- XSS vulnerabilities
- Hardcoded secrets
- Insecure dependencies

## Output
- Line-by-line comments
- Summary of issues by severity
- Suggested improvements`,
  },
  {
    id: 'python-dev',
    name: 'Python Development',
    description: 'Modern Python 3.12+ patterns: type hints, async/await, dataclasses, and package management.',
    category: 'coding',
    tags: ['python', 'typing', 'async'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when writing Python code, setting up projects with uv/poetry, or implementing modern Python patterns.',
    howToUse: '1. Use type hints everywhere\n2. Prefer dataclasses over dicts\n3. Use async for I/O operations\n4. Manage deps with uv or poetry',
    skillMd: `# Modern Python Development

Python 3.12+ best practices and patterns.

## Type Hints
\`\`\`python
def process(items: list[str]) -> dict[str, int]:
    return {item: len(item) for item in items}
\`\`\`

## Dataclasses
\`\`\`python
@dataclass
class User:
    name: str
    email: str
    active: bool = True
\`\`\`

## Package Management
- uv for fast dependency resolution
- pyproject.toml for configuration
- Virtual environments via uv venv`,
  },
  {
    id: 'typescript-dev',
    name: 'TypeScript Development',
    description: 'TypeScript best practices: strict mode, generics, utility types, and Node.js patterns.',
    category: 'coding',
    tags: ['typescript', 'nodejs', 'types'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when writing TypeScript, configuring tsconfig, or building Node.js applications with strong typing.',
    howToUse: '1. Enable strict mode\n2. Use utility types (Partial, Pick, Omit)\n3. Prefer interfaces for objects\n4. Use generics for reusability',
    skillMd: `# TypeScript Best Practices

Strict TypeScript for robust applications.

## Configuration
\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
\`\`\`

## Utility Types
- Partial<T> - All properties optional
- Required<T> - All properties required
- Pick<T, K> - Select properties
- Omit<T, K> - Exclude properties

## Patterns
- Discriminated unions for state
- Branded types for IDs
- const assertions for literals`,
  },
  {
    id: 'database-design',
    name: 'Database Design',
    description: 'Schema design, indexing strategies, query optimization for SQL and NoSQL databases.',
    category: 'coding',
    tags: ['database', 'sql', 'schema'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when designing database schemas, optimizing queries, or choosing between SQL and NoSQL solutions.',
    howToUse: '1. Normalize to 3NF for OLTP\n2. Denormalize for read-heavy workloads\n3. Index foreign keys and WHERE columns\n4. Use EXPLAIN to analyze queries',
    skillMd: `# Database Design

Schema design and optimization patterns.

## Normalization
- 1NF: Atomic values, no repeating groups
- 2NF: No partial dependencies
- 3NF: No transitive dependencies

## Indexing Strategy
- Primary keys (clustered)
- Foreign keys
- Frequently filtered columns
- Composite indexes for multi-column queries

## Query Optimization
- Use EXPLAIN ANALYZE
- Avoid SELECT *
- Limit result sets
- Use appropriate JOIN types`,
  },
  {
    id: 'llm-app-dev',
    name: 'LLM Application Dev',
    description: 'Build LLM-powered applications: prompt engineering, RAG, fine-tuning, and production deployment.',
    category: 'coding',
    tags: ['llm', 'ai', 'rag', 'prompts'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    featured: true,
    official: false,
    useCase: 'Use when building AI applications, implementing RAG pipelines, or deploying LLM-based features.',
    howToUse: '1. Design effective prompts\n2. Implement RAG for knowledge\n3. Add guardrails and validation\n4. Monitor and evaluate outputs',
    skillMd: `# LLM Application Development

Build production-grade AI applications.

## Architecture
- Prompt templates with variables
- RAG: Embed → Retrieve → Generate
- Tool calling for actions
- Streaming for UX

## Best Practices
- Validate inputs and outputs
- Implement rate limiting
- Cache common queries
- Log for debugging

## Evaluation
- Human evaluation samples
- Automated metrics (BLEU, ROUGE)
- A/B testing in production`,
  },
  {
    id: 'playwright-testing',
    name: 'Playwright Testing',
    description: 'End-to-end browser testing with Playwright: selectors, assertions, visual testing, and CI integration.',
    category: 'coding',
    tags: ['testing', 'e2e', 'playwright', 'automation'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when writing E2E tests, automating browser interactions, or setting up visual regression testing.',
    howToUse: '1. Use role-based selectors\n2. Wait for network idle\n3. Use page object pattern\n4. Run in CI with traces',
    skillMd: `# Playwright Testing

Modern end-to-end browser testing.

## Selectors (Priority Order)
1. getByRole() - Accessibility
2. getByText() - User-visible
3. getByTestId() - Stable IDs
4. CSS/XPath - Last resort

## Best Practices
\`\`\`typescript
await page.goto(url);
await page.waitForLoadState('networkidle');
await expect(page.getByRole('button')).toBeVisible();
\`\`\`

## CI Integration
- Parallel execution
- Trace on failure
- Screenshot comparison`,
  },
  {
    id: 'changelog-gen',
    name: 'Changelog Generator',
    description: 'Generate changelogs from git commits following Keep a Changelog and Semantic Versioning.',
    category: 'coding',
    tags: ['changelog', 'git', 'documentation'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when generating release notes, maintaining CHANGELOG.md, or automating version documentation.',
    howToUse: '1. Parse git log since last tag\n2. Categorize by commit type\n3. Generate markdown sections\n4. Follow Keep a Changelog format',
    skillMd: `# Changelog Generation

Automate release documentation.

## Format (Keep a Changelog)
### [1.2.0] - 2025-01-04
#### Added
- New feature X

#### Changed
- Updated behavior Y

#### Fixed
- Bug fix Z

## Categories
- Added: New features
- Changed: Changes in existing functionality
- Deprecated: Soon-to-be removed
- Removed: Removed features
- Fixed: Bug fixes
- Security: Vulnerability fixes`,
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

  // ==================== Automation ====================
  {
    id: 'aws-skills',
    name: 'AWS CDK',
    description: 'Build AWS infrastructure with CDK patterns, Lambda functions, API Gateway, and cloud best practices.',
    category: 'automation',
    tags: ['aws', 'cdk', 'infrastructure', 'cloud'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when deploying AWS infrastructure, creating Lambda functions, setting up API Gateway, or managing cloud resources with CDK.',
    howToUse: '1. Define infrastructure as code with CDK\n2. Use TypeScript or Python CDK constructs\n3. Deploy with cdk deploy\n4. Follow AWS Well-Architected patterns',
    skillMd: `# AWS CDK Development

Build cloud infrastructure with AWS CDK.

## Core Patterns
- Lambda function deployment
- API Gateway REST/HTTP APIs
- DynamoDB tables and indexes
- S3 buckets with lifecycle policies
- IAM roles and policies

## Best Practices
- Use L2/L3 constructs over L1
- Implement least-privilege IAM
- Enable CloudWatch logging
- Use environment-specific stacks`,
  },
  {
    id: 'git-workflow',
    name: 'Git Workflow',
    description: 'Automated git operations: branching strategies, commit conventions, PR workflows, and repository analysis.',
    category: 'automation',
    tags: ['git', 'version-control', 'workflow'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when managing git repositories, creating branches, writing commits, or analyzing repository history.',
    howToUse: '1. Follow conventional commit format\n2. Use feature branch workflow\n3. Create descriptive PR titles\n4. Squash commits before merge',
    skillMd: `# Git Workflow Automation

Streamlined git operations and best practices.

## Commit Convention
- feat: New feature
- fix: Bug fix
- docs: Documentation
- refactor: Code restructuring
- test: Adding tests

## Branch Strategy
- main: Production-ready
- develop: Integration branch
- feature/*: New features
- hotfix/*: Emergency fixes

## PR Best Practices
- Clear title and description
- Link related issues
- Request appropriate reviewers`,
  },
  {
    id: 'file-organizer',
    name: 'File Organizer',
    description: 'Organize files by type, date, or content. Find duplicates, rename in bulk, and clean up directories.',
    category: 'automation',
    tags: ['files', 'organization', 'cleanup'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when organizing messy directories, finding duplicate files, batch renaming, or archiving old files.',
    howToUse: '1. Scan directory structure\n2. Categorize files by type/date\n3. Identify duplicates via hash\n4. Execute reorganization plan',
    skillMd: `# File Organization

Intelligent file organization and cleanup.

## Capabilities
- Sort files by extension, date, size
- Find duplicate files via MD5/SHA hash
- Batch rename with patterns
- Archive old files automatically

## Organization Patterns
- By date: YYYY/MM/DD structure
- By type: Documents, Images, Code, etc.
- By project: Group related files

## Safety
- Preview changes before execution
- Create backup before major reorganization`,
  },
  {
    id: 'sheets-cli',
    name: 'Google Sheets CLI',
    description: 'Read, write, and manipulate Google Sheets programmatically via command line and scripts.',
    category: 'automation',
    tags: ['google-sheets', 'spreadsheet', 'api'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when automating Google Sheets operations, syncing data, or building spreadsheet-based workflows.',
    howToUse: '1. Authenticate with Google API\n2. Use sheets-cli commands\n3. Read/write ranges\n4. Apply formulas programmatically',
    skillMd: `# Google Sheets CLI

Programmatic Google Sheets manipulation.

## Commands
- sheets read <spreadsheet_id> <range>
- sheets write <spreadsheet_id> <range> <data>
- sheets append <spreadsheet_id> <data>
- sheets format <spreadsheet_id> <range> <format>

## Authentication
- Service account JSON key
- OAuth2 user credentials

## Use Cases
- Data pipeline integration
- Report generation
- Form response processing`,
  },
  {
    id: 'invoice-organizer',
    name: 'Invoice Organizer',
    description: 'Extract data from invoices, organize by vendor/date, and prepare tax documentation.',
    category: 'automation',
    tags: ['invoices', 'tax', 'ocr', 'organization'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when organizing invoices for accounting, preparing tax documentation, or extracting invoice data.',
    howToUse: '1. Scan invoice PDFs/images\n2. Extract vendor, amount, date via OCR\n3. Categorize by expense type\n4. Generate summary reports',
    skillMd: `# Invoice Organization

Automate invoice processing and tax prep.

## Extraction
- Vendor name and address
- Invoice number and date
- Line items and totals
- Tax amounts

## Organization
- By vendor
- By date/quarter
- By expense category
- By tax deductibility

## Output
- CSV export for accounting software
- Summary reports by category
- Tax preparation worksheets`,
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

  // ==================== Research ====================
  {
    id: 'competitive-analysis',
    name: 'Competitive Analysis',
    description: 'Analyze competitors: product features, pricing, market positioning, and strategic insights.',
    category: 'research',
    tags: ['competitive', 'market', 'analysis'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when researching competitors, analyzing market positioning, or preparing competitive intelligence reports.',
    howToUse: '1. Identify key competitors\n2. Analyze product features\n3. Compare pricing models\n4. Synthesize strategic insights',
    skillMd: `# Competitive Analysis

Research and analyze market competitors.

## Research Areas
- Product features comparison
- Pricing and packaging
- Target audience
- Market positioning
- Strengths and weaknesses

## Data Sources
- Company websites
- Review sites (G2, Capterra)
- Social media
- Press releases
- Job postings (for strategy hints)

## Output
- Feature comparison matrix
- SWOT analysis
- Positioning map
- Strategic recommendations`,
  },
  {
    id: 'lead-research',
    name: 'Lead Research',
    description: 'Research and qualify leads: company info, decision makers, pain points, and engagement opportunities.',
    category: 'research',
    tags: ['leads', 'sales', 'research'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when researching potential customers, qualifying leads, or preparing for sales outreach.',
    howToUse: '1. Research company background\n2. Identify decision makers\n3. Find pain points and triggers\n4. Suggest engagement approach',
    skillMd: `# Lead Research

Research and qualify sales leads.

## Company Research
- Industry and size
- Recent news and funding
- Technology stack
- Growth indicators

## Contact Research
- Decision makers
- Organizational structure
- LinkedIn profiles
- Email patterns

## Qualification
- Budget indicators
- Authority level
- Need signals
- Timeline hints`,
  },
  {
    id: 'hf-model-eval',
    name: 'HF Model Evaluation',
    description: 'Evaluate ML models on Hugging Face: benchmarks, metrics, and comparison reports.',
    category: 'research',
    tags: ['huggingface', 'evaluation', 'ml', 'benchmarks'],
    author: 'Hugging Face',
    repo: 'https://github.com/huggingface/skills',
    official: false,
    useCase: 'Use when evaluating ML models, running benchmarks, or comparing model performance.',
    howToUse: '1. Select evaluation metrics\n2. Prepare test datasets\n3. Run evaluation pipeline\n4. Generate comparison reports',
    skillMd: `# HF Model Evaluation

Evaluate and benchmark ML models.

## Metrics
- Accuracy, Precision, Recall, F1
- BLEU, ROUGE for text
- Perplexity for language models
- Custom metrics

## Evaluation Pipeline
\`\`\`python
from evaluate import load
metric = load("accuracy")
results = metric.compute(
    predictions=preds,
    references=labels
)
\`\`\`

## Comparison
- Model A vs Model B
- Before/after fine-tuning
- Cross-dataset evaluation`,
  },
  {
    id: 'context-engineering',
    name: 'Context Engineering',
    description: 'Master context management for AI agents: compression, memory systems, and multi-agent patterns.',
    category: 'research',
    tags: ['context', 'agents', 'memory', 'architecture'],
    author: 'Murat Can Koylan',
    repo: 'https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering',
    featured: true,
    official: false,
    useCase: 'Use when building AI agents, designing memory systems, or optimizing context usage in LLM applications.',
    howToUse: '1. Understand context fundamentals\n2. Apply compression strategies\n3. Design memory architecture\n4. Implement multi-agent patterns',
    skillMd: `# Context Engineering

Master context management for AI agents.

## Core Concepts
- Context window limits
- Progressive disclosure
- Context degradation patterns

## Compression Strategies
- Summarization
- Selective retrieval
- Hierarchical memory

## Multi-Agent Patterns
- Orchestrator pattern
- Peer-to-peer
- Hierarchical delegation

## Memory Systems
- Short-term (conversation)
- Long-term (persistent)
- Graph-based (relationships)`,
  },
  {
    id: 'content-researcher',
    name: 'Content Researcher',
    description: 'Research topics thoroughly and write content with proper citations and source verification.',
    category: 'research',
    tags: ['content', 'writing', 'citations', 'research'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when writing research-backed content, blog posts with citations, or technical articles requiring source verification.',
    howToUse: '1. Define research scope\n2. Gather and verify sources\n3. Synthesize information\n4. Write with proper citations',
    skillMd: `# Content Research & Writing

Research-backed content creation.

## Research Process
1. Define topic and scope
2. Identify authoritative sources
3. Verify claims across sources
4. Note conflicting information

## Source Types
- Academic papers
- Official documentation
- Reputable news outlets
- Industry reports

## Citation Format
- Inline links for web content
- Footnotes for formal documents
- Bibliography for papers

## Quality Checks
- Fact verification
- Source credibility
- Recency of information`,
  },
  {
    id: 'meeting-analyzer',
    name: 'Meeting Analyzer',
    description: 'Analyze meeting transcripts: extract action items, decisions, key points, and follow-ups.',
    category: 'research',
    tags: ['meetings', 'transcripts', 'analysis', 'productivity'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when processing meeting recordings, extracting action items, or creating meeting summaries.',
    howToUse: '1. Load meeting transcript\n2. Identify speakers\n3. Extract key information\n4. Generate structured summary',
    skillMd: `# Meeting Analysis

Extract insights from meeting transcripts.

## Extraction
- Action items with owners
- Decisions made
- Questions raised
- Follow-up topics

## Summary Structure
1. Meeting overview
2. Key decisions
3. Action items (who, what, when)
4. Open questions
5. Next steps

## Output Formats
- Executive summary
- Detailed notes
- Action item list
- Follow-up email draft`,
  },
];
