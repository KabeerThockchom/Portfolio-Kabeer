export type ProjectMetric = {
  value: string
  label: string
}

export type ProjectBrief = {
  id: string
  category: string
  tagline: string
  metrics: ProjectMetric[]
  bullets: string[]
  readmeNote?: string
}

export type OpenSourceRepo = {
  name: string
  url: string
  summary: string
  metrics: string
  stack: string[]
}

export const PROJECT_BRIEFS: Record<string, ProjectBrief> = {
  'project-everyday-impeccable': {
    id: 'project-everyday-impeccable',
    category: 'Open Source · Agentic Design Systems',
    tagline:
      '27 coding-agent design skills + 16-rule Norman-Door & AI-Slop detector',
    metrics: [
      { value: '27 Skills', label: 'Claude/Cursor/Codex' },
      { value: '16 Rules', label: '9 DOET + 7 Craft' },
      { value: '8 Manuals', label: 'Design Psychology' },
    ],
    bullets: [
      'AI coding agents frequently generate **Beautiful Norman Doors** (mystery icons, hover-only controls, blaming errors) or dull wireframes that miss visual craft.',
      'Fused **Impeccable visual craft** with **Don Norman’s The Design of Everyday Things** into **27 skills** (6 new Norman interaction superpowers), **8 deep manuals**, and a zero-dependency **16-rule static detector** (`scripts/detect.py`) with JSON/SARIF CI output.',
      'Try the **interactive Before/After demos & live 16-rule code scanner** right here to feel how it upgrades real interfaces across Visceral, Behavioral, and Reflective levels.',
    ],
    readmeNote: 'Open-source Apache 2.0 · github.com/KabeerThockchom/everyday-impeccable',
  },
  'project-maops': {
    id: 'project-maops',
    category: 'Databricks · Field Engineering',
    tagline: 'Lakehouse-native Supervisor + 4 specialized retail ops sub-agents',
    metrics: [
      { value: '165%', label: 'Consumption Quota' },
      { value: '140%', label: 'AL Quota' },
      { value: 'Mos → Wks', label: 'Eval Cycle' },
    ],
    bullets: [
      'Greenfield **Fortune 500 retail** accounts struggled to evaluate multi-agent AI on real operational data instead of slideware.',
      'Architected a reusable **Supervisor agent** coordinating **4 sub-agents** (Forecasting, Pricing, Inventory, Labor) over a **Delta Lake medallion** pipeline with **Unity Catalog** functions, **Agent Bricks**, and **Genie**.',
      'Compressed customer evaluation cycles from **months to weeks** across multiple **Fortune 500** engagements, helping drive **165% of consumption quota** and **140% of AL quota**.',
    ],
  },
  'project-smallville': {
    id: 'project-smallville',
    category: 'Databricks · Generative Simulation',
    tagline: 'Live Smallville-style LLM shopper agents feeding streaming retail ops',
    metrics: [
      { value: 'Live Stream', label: 'Real-Time Events' },
      { value: 'HITL', label: 'Approval Loop' },
      { value: 'Re-skinnable', label: 'F500 Demo' },
    ],
    bullets: [
      'C-suite retail buyers were skeptical of static AI demos built on canned prompts rather than live store dynamics.',
      'Built a **Stanford Smallville-inspired** simulation where autonomous **LLM shopper agents** stream live purchasing events into **Databricks** multi-agent ops loops with **human-in-the-loop** approvals.',
      'Adopted as a flagship **C-suite discovery demo** converting greenfield retail briefings into **committed multi-month POCs**.',
    ],
  },
  'project-coda': {
    id: 'project-coda',
    category: 'Databricks Apps · Open-Source Blueprint',
    tagline: 'CODA: 4 AI coding agents in the browser with 39 skills & MLflow tracing',
    metrics: [
      { value: '4 Agents', label: 'Claude/Codex/Gemini' },
      { value: '39 Skills', label: 'Built-In Databricks' },
      { value: 'MLflow + UC', label: 'Auto-Traced' },
    ],
    bullets: [
      'Enterprise engineering teams wanted browser-accessible AI coding agents without sacrificing **Unity Catalog governance** or auditability.',
      'Built **CODA** on **Databricks Apps** running **4 coding agents** (Claude Code, Codex, Gemini CLI, OpenCode) over **WebSocket I/O**, **39 pre-installed Databricks skills**, **AI Gateway** routing, and **MLflow Stop-hook tracing** queryable in **Genie**.',
      'Shipped with 1-command `Makefile` deployment to advance live **enterprise agentic discovery** conversations.',
    ],
    readmeNote: 'Verified from local README (coding-agents-databricks-apps)',
  },
  'project-portfolioai': {
    id: 'project-portfolioai',
    category: 'Real-Time Voice · FinTech',
    tagline: 'WebRTC conversational market intelligence powered by GPT-4 Realtime',
    metrics: [
      { value: 'WebRTC', label: 'Low-Latency Voice' },
      { value: '7 Charts', label: 'Live Visual Views' },
      { value: 'GPT-4 RT', label: 'Tool Calling' },
    ],
    bullets: [
      'Investors had to jump across multiple tabs to compare live charts, analyst ratings, and earnings calendars.',
      'Integrated **Azure OpenAI GPT-4 Realtime** over **WebRTC** in **Next.js + TypeScript**, using live function calling on **Yahoo Finance** to render **7 interactive ApexCharts views** with swipe history.',
      'Turned multi-tab equity lookups into **sub-second hands-free voice commands**.',
    ],
  },
  'project-text2sql': {
    id: 'project-text2sql',
    category: 'Self-Serve BI · Text-to-SQL',
    tagline: 'Schema-aware NL-to-SQL engine with 100+ charts & continuous learning',
    metrics: [
      { value: '500+', label: 'Active Users' },
      { value: '-70%', label: 'Analyst Workload' },
      { value: '100+', label: 'Chart Types' },
    ],
    bullets: [
      'Business teams waited days on data analysts for repetitive ad-hoc SQL queries and custom BI visualizations.',
      'Engineered intent classification, **Qdrant** schema retrieval, **OpenAI + Claude** SQL synthesis with continuous feedback loops, and **100+ Plotly chart types** on **FastAPI + Docker**.',
      'Adopted by **500+ active users**, cutting ad-hoc analyst workload by **~70%** through instant self-serve insights.',
    ],
  },
  'project-eyvoice': {
    id: 'project-eyvoice',
    category: 'NVIDIA GTC 2025 Keynote · Enterprise Voice AI',
    tagline: 'Real-time speech-to-text + LLM call center automation at 1M+ calls/mo',
    metrics: [
      { value: '1M+ / mo', label: 'Calls Analyzed' },
      { value: '-45%', label: 'Resolution Time' },
      { value: '$1.2M', label: 'Funding Won' },
    ],
    bullets: [
      'Enterprise contact centers across **10+ clients** faced high handle times and manual triage across **1M+ monthly calls**.',
      'Built a real-time **speech-to-text + Azure OpenAI** pipeline with **FastAPI**, **Azure Functions**, and **MSSQL** for live agent-assist and automated ticket routing.',
      'Reduced call resolution time by **45%**, automated **75% of tickets**, keynoted **NVIDIA GTC 2025 (500+ attendees)**, and secured **$1.2M in funding**.',
    ],
  },
  'project-bottega': {
    id: 'project-bottega',
    category: 'Startup Founder · Multilingual Voice AI',
    tagline: 'ReAct phone ordering & upsell agent integrated with restaurant POS',
    metrics: [
      { value: '50+ Langs', label: 'Voice Support' },
      { value: '-40%', label: 'Order Time' },
      { value: '+25%', label: 'Upsell Lift' },
    ],
    bullets: [
      'Busy restaurants lost revenue during peak hours due to missed phone orders, long holds, and multilingual callers.',
      'Engineered a **ReAct tool-use voice agent** using **Claude**, **Twilio**, and **Stripe** on **AWS EC2** for menu Q&A, direct POS order entry, and contextual upselling across **50+ languages**.',
      'Cut order-processing time by **40%** and lifted upselling revenue by **25%** via real-time personalization.',
    ],
  },
  'project-eylar': {
    id: 'project-eylar',
    category: 'Startup Founder · Zero-Trust Enterprise RAG',
    tagline: 'On-premise Agentic RAG with inline citations across 5 Fortune 500s',
    metrics: [
      { value: '5 F500s', label: 'Deployed' },
      { value: '-60%', label: 'Latency' },
      { value: '+35%', label: 'Accuracy' },
    ],
    bullets: [
      'Regulated **Fortune 500** enterprises needed grounded LLM search across internal PDFs, decks, and sheets with **zero external data egress**.',
      'Built an on-premise, zero-trust **Agentic RAG** platform with multi-format parsing and **LangGraph + Qdrant + Ollama** local retrieval with inline citations.',
      'Deployed across **5 Fortune 500 companies**, cutting retrieval latency by **60%** and lifting answer accuracy by **35%**.',
    ],
  },
  'project-genui': {
    id: 'project-genui',
    category: 'Banking POC · Generative UI',
    tagline: 'Context-aware AI banking copilot rendering dynamic UI widgets live',
    metrics: [
      { value: 'GenUI', label: 'Dynamic Widgets' },
      { value: 'LangGraph', label: 'Agent Routing' },
      { value: 'Banking', label: 'Enterprise POC' },
    ],
    bullets: [
      'Text-only banking chatbots made reviewing accounts, transfers, and product comparisons slow and error-prone.',
      'Combined **LangGraph.js**, **GPT-4o-mini**, and the **Vercel AI SDK** to dynamically stream interactive React banking widgets mid-conversation.',
      'Delivered a working **enterprise banking POC** turning plain chat into rich interactive advisory workflows.',
    ],
  },
  'project-monopoly': {
    id: 'project-monopoly',
    category: 'Multi-Agent Sandbox',
    tagline: 'Multi-LLM negotiation arena: OpenAI vs Anthropic vs Gemini',
    metrics: [
      { value: '3 Models', label: 'GPT/Claude/Gemini' },
      { value: 'Real-Time', label: 'Live Trades' },
      { value: 'Interactive', label: 'Play vs LLMs' },
    ],
    bullets: [
      'Static LLM benchmarks rarely show how frontier models negotiate, bluff, and adapt over multi-turn game horizons.',
      'Implemented full Monopoly state rules and structured tool-calling trade negotiations across **OpenAI, Anthropic, and Gemini**.',
      'Created an interactive **3-model agentic negotiation arena** showcasing emergent bargaining strategy.',
    ],
  },
  'project-etfai': {
    id: 'project-etfai',
    category: 'FinTech Analytics · Snowflake',
    tagline: 'Natural-language ETF intelligence handling 10K+ daily queries',
    metrics: [
      { value: '10K+ / day', label: 'Queries' },
      { value: '95%', label: 'Accuracy' },
      { value: 'Snowflake', label: 'Data Cloud' },
    ],
    bullets: [
      'ETF analysts spent hours writing manual **Snowflake** SQL to analyze fund flows, holdings, and benchmarks.',
      'Built schema-aware SQL generation and interactive financial visualizations over **Snowflake**, **OpenAI**, and **React**.',
      'Sustained **10K+ daily queries** at **95% accuracy**, streamlining daily investment research.',
    ],
  },
  'project-tf-dab': {
    id: 'project-tf-dab',
    category: 'Databricks · Production IaC Blueprint',
    tagline:
      'Reusable Terraform modules (E2, UC, SPs) + config-driven SDP Asset Bundle + OIDC CI/CD',
    metrics: [
      { value: 'Terraform', label: 'E2 + Unity Catalog' },
      { value: 'DAB + SDP', label: 'Config-Driven' },
      { value: 'OIDC CI/CD', label: 'Zero Static Keys' },
    ],
    bullets: [
      'Enterprise teams needed a clean separation between **Terraform infrastructure** and **Databricks Asset Bundle** pipelines with branch-based promotion.',
      'Built reusable Terraform modules (E2 workspace, **Unity Catalog**, service principals) paired with a config-driven **Spark Declarative Pipelines** DAB, per-env state, and **GitHub Actions OIDC**.',
      'Includes a bundled **Claude Code skill** so teams can stand up governed multi-environment estates cleanly from day one.',
    ],
  },
  'project-wezterm-kit': {
    id: 'project-wezterm-kit',
    category: 'Open Source · AI Engineering DevEx',
    tagline:
      'Portable WezTerm + Claude Code setup with live context HUD & Cmd+Click line jump',
    metrics: [
      { value: '1-Command', label: 'Installer' },
      { value: 'Live HUD', label: 'Model · Ctx · Git' },
      { value: 'Cmd+Click', label: 'Open at Line' },
    ],
    bullets: [
      'High-velocity **Claude Code** workflows lose time to repetitive copying, locating edited lines, and tracking context usage across panes.',
      'Packaged **copy-on-select**, `Cmd+Click` file:line jump straight into Cursor/VS Code, a **live HUD statusline** (model, context %, branch, session ID), and smart pane tiling into a single installer.',
      'Shareable across teams so any engineer can replicate an agentic terminal workflow in under 60 seconds.',
    ],
  },
}

/** Public repositories verified directly from GitHub (`gh repo list KabeerThockchom`) */
export const PUBLIC_GITHUB_REPOS: OpenSourceRepo[] = [
  {
    name: 'everyday-impeccable',
    url: 'https://github.com/KabeerThockchom/everyday-impeccable',
    summary:
      'Impeccable visual craft fused with Don Norman’s The Design of Everyday Things — 27 agent skills, 8 manuals, and a 16-rule Norman-Door + AI-Slop detector.',
    metrics: '27 Skills · 16 Rules',
    stack: ['Claude Code', 'Cursor', 'Codex', 'Python'],
  },
  {
    name: 'databricks-terraform-dab-blueprint',
    url: 'https://github.com/KabeerThockchom/databricks-terraform-dab-blueprint',
    summary:
      'Production IaC blueprint: Terraform (E2, Unity Catalog, SPs) + Spark Declarative Pipelines Asset Bundle + GitHub Actions OIDC.',
    metrics: 'Terraform + DAB + OIDC',
    stack: ['Terraform', 'Databricks DAB', 'Unity Catalog', 'SDP'],
  },
  {
    name: 'personalPortfolioDeepAgent',
    url: 'https://github.com/KabeerThockchom/personalPortfolioDeepAgent',
    summary:
      'Multi-agent financial advisory system on DeepAgents & LangGraph orchestrating 74+ tools across 8 specialized sub-agents.',
    metrics: '74+ Tools · 8 Agents',
    stack: ['LangGraph', 'DeepAgents', 'Python', 'FinTech'],
  },
  {
    name: 'contextforge',
    url: 'https://github.com/KabeerThockchom/contextforge',
    summary:
      'Multi-provider context engineering library for LLM memory, RAG retrieval, and structured context window orchestration.',
    metrics: 'Python Library · RAG',
    stack: ['Python', 'Context Engineering', 'RAG', 'Memory'],
  },
  {
    name: 'wezterm-claude-kit',
    url: 'https://github.com/KabeerThockchom/wezterm-claude-kit',
    summary:
      'Portable WezTerm + Claude Code status HUD & terminal ergonomics kit for high-velocity AI engineering.',
    metrics: 'DevEx · Claude Code',
    stack: ['Lua', 'WezTerm', 'Claude Code'],
  },
  {
    name: 'GuidetoLLMevals',
    url: 'https://github.com/KabeerThockchom/GuidetoLLMevals',
    summary:
      "Hitchhiker's guide to LLM evaluations covering rubrics, judges, datasets, and production agent testing.",
    metrics: 'LLM Evals Guide',
    stack: ['LLMOps', 'Evaluations', 'Benchmarks'],
  },
]
