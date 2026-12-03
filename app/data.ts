export type ProjectAccent = 'emerald' | 'blue' | 'amber' | 'red'

export type Project = {
  name: string
  description: string
  bullets: string[]
  headlineMetrics: { value: string; label: string }[]
  link: string
  video: string
  id: string
  techStack: string[]
  githubUrl?: string
  interactiveDemoUrl?: string
}

export type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
  location: string
  highlights?: { value: string; label: string; color: ProjectAccent }[]
  accomplishments: string[]
  logo?: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const IMPACT_HEADLINE_METRICS: {
  value: string
  label: string
  sublabel: string
}[] = [
  {
    value: '165%',
    label: 'Consumption Quota',
    sublabel: 'FY26 Databricks Field Engineering',
  },
  {
    value: '140%',
    label: 'AL Quota Attainment',
    sublabel: 'Greenfield F500 Account Launches',
  },
  {
    value: '21+',
    label: 'Greenfield F500 Accounts',
    sublabel: 'Retail, Travel & Hospitality',
  },
  {
    value: '10+',
    label: 'Fortune 500 Deployments',
    sublabel: 'Multi-Agent, Voice & RAG Systems',
  },
]

export const PROJECTS: Project[] = [
  {
    name: 'everyday-impeccable — Design Skill Suite & Norman-Door Detector',
    description:
      'Impeccable visual craft fused with Don Norman’s The Design of Everyday Things: 27 coding-agent design skills, 8 reference manuals, and a deterministic 16-rule Norman-Door + AI-Slop detector.',
    headlineMetrics: [
      { value: '27 Skills', label: 'Claude · Cursor · Codex' },
      { value: '16 Rules', label: 'Norman + Craft Lint' },
      { value: '8 Manuals', label: 'DOET Psychology' },
    ],
    bullets: [
      'AI coding agents routinely ship **“Beautiful Norman Doors”** (slick gradients with hidden hover actions, mystery icons, and blaming errors) or bland wireframes that fail visceral craft.',
      'Fused **Impeccable visual craft** with **Don Norman’s The Design of Everyday Things** into **27 modular agent skills** (including 6 brand-new Norman superpowers: `/signify`, `/map`, `/constrain`, `/feedback`, `/error-proof`, `/mental-model`), **8 reference manuals**, and a zero-dependency Python **16-rule static detector** (`scripts/detect.py`) with JSON & SARIF CI output.',
      'Turns generic AI UIs into calm, zero-violation interfaces across **Visceral, Behavioral, and Reflective** levels — installable via 1 command for **Claude Code, Cursor, and Codex**.',
    ],
    link: '/everyday-impeccable',
    video: '',
    id: 'project-everyday-impeccable',
    techStack: [
      'Claude Code / Cursor / Codex',
      'Don Norman (DOET)',
      'Design Systems',
      'Python (Zero-Dep)',
      'WCAG 2.1 AA',
      'SARIF / CI',
    ],
    githubUrl: 'https://github.com/KabeerThockchom/everyday-impeccable',
    interactiveDemoUrl: '/everyday-impeccable',
  },
  {
    name: 'Multi-Agent Retail Ops Reference Architecture',
    description:
      'Reusable Lakehouse-native Supervisor + 4 specialized retail ops sub-agents that compressed Fortune 500 retailer evaluation cycles from months to weeks.',
    headlineMetrics: [
      { value: 'Mos → Wks', label: 'Eval Cycle' },
      { value: '4 Agents', label: 'Orchestrated' },
      { value: 'F500', label: 'Reused Blueprint' },
    ],
    bullets: [
      'Greenfield **Fortune 500 retail** accounts needed a production-grade way to evaluate multi-agent AI on live operational data instead of slideware.',
      'Architected a reusable **Supervisor agent** coordinating **4 specialized sub-agents** (forecasting, dynamic pricing, inventory, labor) over a **Delta Lake medallion** pipeline with **Unity Catalog** functions, **Agent Bricks**, and **Genie**.',
      'Cut customer evaluation cycles from **months to weeks**, reused across multiple **Fortune 500** engagements, and helped drive **165% of consumption quota** and **140% of AL quota**.',
    ],
    link: 'https://www.databricks.com/product/artificial-intelligence',
    video: '',
    id: 'project-maops',
    techStack: [
      'Databricks',
      'Unity Catalog',
      'Model Serving',
      'Agent Bricks',
      'Multi-Agent (Supervisor)',
      'Delta Lake',
      'Genie',
    ],
  },
  {
    name: 'Generative-Agents Retail Simulation',
    description:
      'Stanford Smallville-inspired live LLM shopper simulation feeding a streaming multi-agent ops platform with human-in-the-loop executive approvals.',
    headlineMetrics: [
      { value: 'Live Stream', label: 'Real-Time Events' },
      { value: 'HITL', label: 'Approval Loop' },
      { value: 'Re-skinnable', label: 'F500 Demo' },
    ],
    bullets: [
      'C-suite retail buyers were skeptical of static AI demos built on canned prompts rather than live, continuously changing store operations.',
      'Built a **Stanford Smallville-inspired** simulation where autonomous **LLM shopper agents** stream live purchasing events into a **Databricks** multi-agent ops loop (forecasting, pricing, inventory, labor) with **human-in-the-loop** approvals.',
      'Became a flagship, re-skinnable **C-suite discovery demo** across greenfield retail accounts, accelerating executive briefings into **committed multi-month POCs**.',
    ],
    link: 'https://www.databricks.com/product/artificial-intelligence',
    video: '',
    id: 'project-smallville',
    techStack: [
      'Databricks',
      'LLM Agents',
      'Streaming',
      'Multi-Agent',
      'Human-in-the-Loop',
      'Model Serving',
    ],
  },
  {
    name: 'Browser AI Agents on Databricks Apps (CODA)',
    description:
      'Multi-agent coding workbench running Claude Code, Codex, Gemini CLI, and OpenCode inside Databricks Apps with 39 built-in skills and automatic MLflow tracing.',
    headlineMetrics: [
      { value: '4 Agents', label: 'In Browser' },
      { value: '39 Skills', label: 'Built-In' },
      { value: 'MLflow + UC', label: 'Governed' },
    ],
    bullets: [
      'Enterprise engineering teams wanted browser-accessible AI coding agents without giving up **Unity Catalog governance**, **AI Gateway** routing, or full auditability.',
      'Built **CODA** on **Databricks Apps** with **WebSocket terminal I/O**, **4 frontier coding agents** (Claude Code, Codex, Gemini CLI, OpenCode), **39 Databricks skills**, OAuth workspace access, and **MLflow Stop-hook tracing** queryable in **Genie**.',
      'Shipped with 1-command `Makefile` automation as a live customer-facing reference deployment advancing **enterprise agentic discovery**.',
    ],
    link: 'https://github.com/KabeerThockchom/coding-agents-databricks-apps',
    video: '',
    id: 'project-coda',
    techStack: [
      'Databricks Apps',
      'Claude Code / Codex',
      'AI Gateway',
      'MLflow Tracing',
      'Unity Catalog',
      'WebSockets',
      'Python',
    ],
    githubUrl:
      'https://github.com/KabeerThockchom/coding-agents-databricks-apps',
  },
  {
    name: 'EY Voice - Real-Time AI Call Center Platform',
    description:
      'Real-time speech-to-text + LLM call center platform cutting handle time 45% and automating 75% of tickets across 1M+ monthly calls; presented at NVIDIA GTC 2025.',
    headlineMetrics: [
      { value: '1M+ / mo', label: 'Calls Analyzed' },
      { value: '-45%', label: 'Resolution Time' },
      { value: '$1.2M', label: 'Funding Won' },
    ],
    bullets: [
      'Enterprise contact centers across **10+ global clients** faced high average handle times and manual ticket triage across **1M+ monthly calls**.',
      'Engineered an end-to-end streaming **speech-to-text + Azure OpenAI** pipeline with **FastAPI**, **Azure Functions**, and **MSSQL** for live transcription, intent classification, automated ticket routing, and real-time agent-assist.',
      'Cut call resolution time by **45%**, automated **75% of tickets**, presented on stage at **NVIDIA GTC 2025 (500+ attendees)**, and secured **$1.2M in funding**.',
    ],
    link: 'https://genaiccdeploy.azurewebsites.net/',
    video:
      'https://drive.google.com/file/d/156tYjIsuSYuKiqOXkwKdfgZ1l5xfi7S1/view?usp=drive_link',
    id: 'project-eyvoice',
    techStack: [
      'React',
      'Azure OpenAI',
      'Speech-to-Text',
      'FastAPI',
      'Azure Functions',
      'MSSQL',
      'Docker',
    ],
  },
  {
    name: 'EYLAR - Enterprise Agentic RAG Platform',
    description:
      'On-premise, zero-trust Agentic RAG platform deployed at 5 Fortune 500 companies, cutting retrieval latency 60% and lifting answer accuracy 35%.',
    headlineMetrics: [
      { value: '5 F500s', label: 'Deployed' },
      { value: '-60%', label: 'Latency' },
      { value: '+35%', label: 'Accuracy' },
    ],
    bullets: [
      'Regulated **Fortune 500** enterprises needed grounded LLM search over sensitive internal PDFs, decks, and spreadsheets with **zero external data egress**.',
      'Architected an on-premise, zero-trust **Agentic RAG** platform with multi-format parsing, adaptive chunking, **LangGraph** orchestration over **Qdrant** + local **Ollama** inference, and inline source citations.',
      'Deployed across **5 Fortune 500 companies**, cutting query latency by **60%** and lifting response accuracy by **35%**.',
    ],
    link: 'https://www.youtube.com/watch?v=Ra3PvUVTPc4',
    video:
      'https://drive.google.com/file/d/1iYCLIs7553I11xkgzTnHVHdfGPERA6lj/view?usp=drive_link',
    id: 'project-eylar',
    techStack: ['React', 'LangGraph', 'Qdrant', 'Ollama', 'RAG', 'Docker'],
  },
  {
    name: 'BottegaAI - Restaurant Voice Agent',
    description:
      'Multilingual ReAct phone ordering voice agent (50+ languages) integrated with restaurant POS & Stripe, cutting order time 40% and lifting upsells 25%.',
    headlineMetrics: [
      { value: '50+ Langs', label: 'Voice Support' },
      { value: '-40%', label: 'Order Time' },
      { value: '+25%', label: 'Upsell Lift' },
    ],
    bullets: [
      'High-volume restaurants lost phone revenue during peak dinner hours due to missed calls, long hold times, and language barriers.',
      'Built a **ReAct tool-use voice agent** with **Claude**, **Twilio**, and **Stripe** on **AWS EC2** handling menu Q&A, allergen checks, direct POS order entry, and contextual upselling across **50+ languages**.',
      'Reduced average order-processing time by **40%** and lifted upselling revenue by **25%** through real-time personalization.',
    ],
    link: 'https://www.loom.com/share/4ec3f363d5534b7eb55f9b0b804ec361?sid=eaba42a8-56da-454f-b7ea-c187236fbb24',
    video:
      'https://www.loom.com/share/4ec3f363d5534b7eb55f9b0b804ec361?sid=eaba42a8-56da-454f-b7ea-c187236fbb24',
    id: 'project-bottega',
    techStack: [
      'React',
      'Twilio',
      'Claude',
      'ReAct Agents',
      'Stripe',
      'AWS EC2',
      'Docker',
    ],
  },
  {
    name: 'Text2SQL - Natural Language Analytics Engine',
    description:
      'Schema-aware Text-to-SQL engine with 100+ chart types reaching 500+ users and cutting ad-hoc analyst workload by ~70%.',
    headlineMetrics: [
      { value: '500+', label: 'Active Users' },
      { value: '-70%', label: 'Analyst Load' },
      { value: '100+', label: 'Chart Types' },
    ],
    bullets: [
      'Business stakeholders waited days on analysts for repetitive ad-hoc SQL queries and recurring BI charts.',
      'Built an adaptive **Text-to-SQL** engine combining query intent classification, **Qdrant** schema retrieval, **OpenAI + Claude** SQL generation with feedback loops, and **100+ interactive Plotly visualizations** on **FastAPI + Docker**.',
      'Adopted by **500+ users** and reduced ad-hoc analyst workload by **~70%** through instant self-serve analytics.',
    ],
    link: 'https://text2sql.fly.dev',
    video:
      'https://drive.google.com/file/d/1dUvFzEmn0e5xz2SsDUUBPUYxhTH9TyOY/view?usp=drive_link',
    id: 'project-text2sql',
    techStack: [
      'React',
      'OpenAI',
      'Anthropic Claude',
      'Qdrant',
      'SQLite',
      'Plotly',
      'FastAPI',
      'Docker',
    ],
    githubUrl: 'https://github.com/KabeerThockchom/Text2SQLAI',
  },
  {
    name: 'Portfolio AI - Voice-Enabled Financial Assistant',
    description:
      'WebRTC real-time voice financial assistant with 7 live chart views, earnings calendars, and dynamic tool calling over Yahoo Finance market data.',
    headlineMetrics: [
      { value: 'WebRTC', label: 'Live Voice' },
      { value: '7 Charts', label: 'Visualizations' },
      { value: 'GPT-4 RT', label: 'Function Calling' },
    ],
    bullets: [
      'Investors had to click across fragmented tabs to pull real-time stock charts, analyst ratings, and earnings dates.',
      'Wired **Azure OpenAI GPT-4 Realtime API** over **WebRTC** in **Next.js + TypeScript**, using live function calling against **Yahoo Finance** to render **7 interactive ApexCharts views** with swipe-gesture history.',
      'Delivered **sub-second hands-free market analysis**, turning multi-tab equity research into a single spoken prompt.',
    ],
    link: 'https://finprometheus.vercel.app/',
    video:
      'https://drive.google.com/file/d/1oT3xnwTZi8zCe6ZMcJKGuIJqAsPttJKA/view?usp=drive_link',
    id: 'project-portfolioai',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Azure OpenAI Realtime',
      'WebRTC',
      'Yahoo Finance API',
      'ApexCharts',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/KabeerThockchom/portfolio-ai-nxt',
  },
  {
    name: 'ETF AI',
    description:
      'Natural-language ETF intelligence platform on Snowflake processing 10K+ daily queries at 95% accuracy.',
    headlineMetrics: [
      { value: '10K+ / day', label: 'Queries' },
      { value: '95%', label: 'Accuracy' },
      { value: 'Snowflake', label: 'Data Cloud' },
    ],
    bullets: [
      'Investment analysts at an ETF firm spent hours manually writing **Snowflake** SQL to compare fund holdings, flows, and performance.',
      'Architected schema-aware SQL generation, validation, and real-time financial visualization over **Snowflake**, **OpenAI**, **React**, and **Docker**.',
      'Processed **10K+ daily queries** at **95% accuracy**, streamlining daily ETF investment decision-making.',
    ],
    link: 'https://prod.quantie.com/',
    video:
      'https://drive.google.com/file/d/1m6AdQYB-GxmgYwFx4Fp04wxOTGIfVmyP/view?usp=drive_link',
    id: 'project-etfai',
    techStack: ['React', 'Snowflake', 'OpenAI', 'Docker'],
  },
  {
    name: 'Generative UI Banking POC',
    description:
      'Real-time Generative UI banking copilot dynamically streaming tailored financial widgets using LangGraph.js and the Vercel AI SDK.',
    headlineMetrics: [
      { value: 'GenUI', label: 'Dynamic Widgets' },
      { value: 'LangGraph', label: 'State Routing' },
      { value: 'Banking', label: 'Enterprise POC' },
    ],
    bullets: [
      'Plain-text banking chatbots forced customers to parse walls of text when reviewing balances, transfers, and financial comparisons.',
      'Combined **LangGraph.js** stateful routing, **GPT-4o-mini**, and the **Vercel AI SDK** to stream structured tool outputs directly into live interactive React banking widgets.',
      'Demonstrated real-time contextual UI generation for a major **enterprise banking client**, advancing digital advisory prototyping.',
    ],
    link: 'https://res.cloudinary.com/dslghpuru/video/upload/v1745353337/eygenui_hv5rv9.mov',
    video:
      'https://drive.google.com/file/d/1PrIoQKUO4N8YIwn-y2EsHkNyfvm8xgDG/view?usp=drive_link',
    id: 'project-genui',
    techStack: ['React', 'LangGraph.js', 'OpenAI', 'Vercel AI SDK', 'Docker'],
  },
  {
    name: 'AI Monopoly Arena',
    description:
      'Interactive multi-LLM negotiation arena where OpenAI, Anthropic, and Gemini trade, bluff, and strategize head-to-head in real time.',
    headlineMetrics: [
      { value: '3 Models', label: 'GPT · Claude · Gemini' },
      { value: 'Real-Time', label: 'Live Trades' },
      { value: 'Interactive', label: 'Play vs LLMs' },
    ],
    bullets: [
      'Static LLM benchmarks rarely show how frontier models reason, bluff, and negotiate over long multi-turn adversarial horizons.',
      'Built a playable Monopoly arena with structured tool-call trade negotiations and real-time turn orchestration across **OpenAI, Anthropic, and Gemini**.',
      'Created an interactive **multi-model agent evaluation sandbox** exposing emergent bargaining strategies and state management.',
    ],
    link: 'https://res.cloudinary.com/dslghpuru/video/upload/v1745353572/mono_zg8pzk.mov',
    video:
      'https://drive.google.com/file/d/1EHut11qbjjMfP9NFr_PehOyNb5ul_bfK/view?usp=drive_link',
    id: 'project-monopoly',
    techStack: ['JavaScript', 'OpenAI', 'Anthropic', 'Gemini'],
  },
  {
    name: 'Databricks Terraform + DAB Blueprint',
    description:
      'Production-shaped Databricks estate as code: reusable Terraform modules (E2, Unity Catalog, service principals) + config-driven Spark Declarative Pipelines Asset Bundle with GitHub Actions OIDC.',
    headlineMetrics: [
      { value: 'Terraform', label: 'E2 + Unity Catalog' },
      { value: 'DAB + SDP', label: 'Config-Driven' },
      { value: 'OIDC CI/CD', label: 'Branch Promotion' },
    ],
    bullets: [
      'Enterprise data teams needed a clean, repeatable boundary between **cloud/workspace infrastructure** and **workspace data pipelines** without static long-lived tokens.',
      'Architected reusable **Terraform modules** (E2 workspace, **Unity Catalog**, service principals, `streams_config`) paired with a **Databricks Asset Bundle** running config-driven **Spark Declarative Pipelines**, isolated state per environment, and **GitHub Actions OIDC**.',
      'Open-sourced as a **production-shaped reference blueprint** with a bundled **Claude Code skill** so teams can bootstrap governed multi-environment Databricks estates in hours.',
    ],
    link: 'https://github.com/KabeerThockchom/databricks-terraform-dab-blueprint',
    video: '',
    id: 'project-tf-dab',
    techStack: [
      'Terraform',
      'Databricks Asset Bundles',
      'Unity Catalog',
      'Spark Declarative Pipelines',
      'AWS',
      'GitHub Actions OIDC',
    ],
    githubUrl:
      'https://github.com/KabeerThockchom/databricks-terraform-dab-blueprint',
  },
  {
    name: 'WezTerm + Claude Code Kit',
    description:
      'Portable high-velocity terminal setup for AI-native engineering: copy-on-select, Cmd+Click file:line jump straight into Cursor/VS Code, live context/git HUD statusline, and smart pane tiling.',
    headlineMetrics: [
      { value: '1-Command', label: 'Installer' },
      { value: 'Live HUD', label: 'Model · Ctx · Git' },
      { value: 'Cmd+Click', label: 'Jump to Line' },
    ],
    bullets: [
      'Running parallel **Claude Code** sessions across repos creates constant friction around copying output, jumping to edited lines, and tracking remaining context windows.',
      'Built a portable **WezTerm + Claude Code** configuration with **hover/copy-on-select**, `Cmd+Click` path hyperlinks (`file.py:42` → opens directly at line 42), a **live HUD statusline** (model, context %, git branch, session ID), and smart pane tiling.',
      'Packaged into a **single portable installer** so any engineer can replicate the full agentic terminal workflow in under a minute.',
    ],
    link: 'https://github.com/KabeerThockchom/wezterm-claude-kit',
    video: '',
    id: 'project-wezterm-kit',
    techStack: ['Lua', 'WezTerm', 'Claude Code', 'Shell', 'Developer Experience'],
    githubUrl: 'https://github.com/KabeerThockchom/wezterm-claude-kit',
  },
]

type Education = {
  school: string
  degree: string
  location: string
  start: string
  end: string
  gpa?: string
  honors?: string[]
  focus?: string
  minors?: string[]
  coursework?: string[]
  logo?: string
  id: string
}

type Skill = {
  category: string
  items: string[]
}

type Certification = {
  name: string
  issuer: string
  year: string
  id: string
}

type Award = {
  name: string
  issuer: string
  date: string
  description?: string
  id: string
}

type Recognition = {
  title: string
  issuer: string
  date: string
  description?: string
  id: string
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Databricks',
    title: 'Field Engineering - Retail, Travel & Hospitality',
    start: 'December 2025',
    end: 'Present',
    location: 'San Francisco, CA',
    link: 'https://www.databricks.com/',
    logo: '/logos/databricks.svg',
    highlights: [
      { value: '165%', label: 'Consumption Quota', color: 'emerald' },
      { value: '140%', label: 'AL Quota', color: 'red' },
      { value: '21+ F500s', label: 'Greenfield Territory', color: 'blue' },
    ],
    accomplishments: [
      '**FY26 Quota Outperformance**: Achieved **165% of consumption quota** and **140% of AL quota** across **21+ greenfield Fortune 500** retail, travel, hospitality, healthcare, and food-distribution accounts with two AEs—building from zero footprint to committed multi-month POCs and production migrations.',
      '**Migration Architecture**: Designed end-to-end Lakehouse migrations off **Snowflake, BigQuery, Domo, Power BI, and AS400**, scoping CDC ingestion, **Unity Catalog** governance, vector search, and production agent deployment patterns.',
      '**Executive Discovery**: Led a multi-day on-site executive workshop with **C-suite and VP leaders** for a Fortune 500 retailer consolidating BI onto a single AI platform—framing value across **AI/BI, Genie, and Agent Bricks** and locking a phased POC with mutual success criteria.',
      '**Flagship Agentic Demos**: Built a re-skinnable streaming retail-operations demo (Smallville-style LLM customer agents + multi-agent ops + human-in-the-loop) and a reusable **Supervisor-agent reference architecture**, cutting customer evaluation cycles from **months to weeks**.',
      '**Customer-Facing Accelerators**: Shipped a markdown-optimization pricing agent, a restaurant-inventory ReAct agent, a **Genie** text-to-SQL layer, and **CODA** (4 browser coding agents on Databricks Apps), directly converting multiple greenfield accounts to POC commit.',
      '**Org-Wide AI Enablement**: Authored a team-wide **Claude Code + MCP** guide and an Obsidian-integrated SA knowledge system (**20+ account dossiers, 30+ custom skills**), adopted across the Solutions Engineering org as a best-practice template.',
    ],
    id: 'work-databricks',
  },
  {
    company: 'Ernst and Young LLP',
    title: 'Senior Applied AI Engineer',
    start: 'July 2025',
    end: 'December 2025',
    location: 'San Francisco, CA',
    link: 'https://www.ey.com/en_us/services/ai',
    logo: '/logos/ey.svg',
    highlights: [
      { value: '20% → 65%', label: 'AI Success Rate', color: 'emerald' },
      { value: '$1.2M', label: 'GTC ’25 Funding', color: 'amber' },
      { value: '-75%', label: 'Deploy Time', color: 'blue' },
    ],
    accomplishments: [
      '**Enterprise MLOps Transformation**: Led AI-platform strategy across **15 engineering teams**, architecting MLOps infrastructure (model registry, feature stores, CI/CD) that lifted AI project success rate from **20% to 65%** and cut deployment time by **75%**.',
      '**$10T AUM Enterprise Search**: Architected a **Qdrant** hybrid retrieval pipeline (cosine similarity, TF-IDF, metadata filtering) across **200+ knowledge systems**—delivering **90% query accuracy**, cutting resolution time from **45 min to 5 min**, and serving **10K+ daily queries** with model distillation.',
      '**EY Voice AI Contact Center**: Engineered the real-time speech-to-text + LLM call-center platform—cutting call resolution **45%**, automating **75% of tickets** across **1M+ monthly calls**, keynoting **NVIDIA GTC 2025**, and securing **$1.2M in funding**.',
      '**Agent Eval Harness**: Defined an automated LLM benchmarking & reliability evaluation framework that boosted agent efficiency **80%** and cut onboarding from **2 weeks to 24 hours**.',
      '**Compliance Automation**: Built an NER-based compliance-extraction pipeline reducing manual effort **90%** and generated **200K+ synthetic datasets** for fine-tuning and evaluation.',
    ],
    id: 'work-ey-senior',
  },
  {
    company: 'Ernst and Young LLP',
    title: 'AI Platform Engineer',
    start: 'October 2023',
    end: 'July 2025',
    location: 'San Francisco, CA',
    link: 'https://www.ey.com/en_us/services/ai',
    logo: '/logos/ey.svg',
    highlights: [
      { value: 'NPS 20 → 75', label: 'Platform Adoption', color: 'emerald' },
      { value: '$3M', label: 'Investment Won', color: 'amber' },
      { value: '+40%', label: 'ML Velocity', color: 'blue' },
    ],
    accomplishments: [
      '**Semantic Search at Scale**: Architected a **Qdrant** semantic retrieval platform (cosine-similarity scoring, TF-IDF ranking, metadata filtering) indexing documents across **200+ enterprise systems**.',
      '**Banking Agent Framework**: Built a ReAct tool-use agent framework with automated evaluation harnesses for banking clients, slashing agent onboarding from **2 weeks to 24 hours**.',
      '**Telemetry & Executive Buy-In**: Built platform observability dashboards tracking latency, retrieval accuracy, and agent success across **200+ hours of analysis**—driving platform NPS from **20 to 75** and securing **$3M in additional investment**.',
      '**Global Engineering Leadership**: Managed **15 engineers across 3 locations**, improving ML-pipeline delivery velocity by **40%** under SAFe Agile.',
    ],
    id: 'work-ey-platform',
  },
  {
    company: 'Stealth Startup',
    title: 'Founder & AI Engineer',
    start: 'January 2024',
    end: 'July 2025',
    location: 'San Francisco, CA',
    link: 'https://trybytes.ai/',
    highlights: [
      { value: '5 F500s', label: 'EYLAR Deployed', color: 'blue' },
      { value: '-60% Lat', label: '+35% Accuracy', color: 'emerald' },
      { value: '10K+/day', label: '95% SQL Acc.', color: 'amber' },
    ],
    accomplishments: [
      '**EYLAR Zero-Trust RAG**: Built an on-premise enterprise RAG platform with multi-format parsing and inline citations—deployed across **5 Fortune 500 companies** with **60% lower latency** and **35% higher accuracy**.',
      '**BottegaAI Voice Agent**: Shipped a multilingual (**50+ languages**) ReAct phone-ordering agent with POS/Stripe integration, achieving **40% faster order processing** and **25% higher upselling**.',
      '**Talk2Data ETF Analytics**: Architected a natural-language Text-to-SQL platform for an ETF firm processing **10K+ daily queries** at **95% accuracy**.',
    ],
    id: 'work-startup',
  },
  {
    company: 'Ernst and Young LLP',
    title: 'AI Engineering Intern',
    start: 'June 2022',
    end: 'August 2022',
    location: 'San Francisco, CA',
    link: 'https://www.ey.com/en_us/services/consulting/financial-services-risk-management',
    logo: '/logos/ey.svg',
    accomplishments: [
      '**CECL Credit-Risk Workflows**: Built data pipelines and **6 risk-controlled workflows** with **30+ stakeholders**, cutting implementation time by **30%** and achieving **100% regulatory compliance**.',
    ],
    id: 'work-ey-intern',
  },
  {
    company: 'UC Davis Graduate School of Management',
    title: 'Research Analyst - NLP',
    start: 'June 2021',
    end: 'August 2022',
    location: 'Davis, CA',
    link: 'https://gsm.ucdavis.edu/',
    logo: '/logos/ucdavis.svg',
    accomplishments: [
      '**BERT NLP Classification**: Led a **10-person team** fine-tuning BERT classification models with structured annotation guidelines and A/B tests, lifting accuracy by **15%** and labeling consistency by **25%**.',
    ],
    id: 'work-gsm',
  },
]

export const EDUCATION: Education[] = [
  {
    school: 'University of Texas, Austin',
    degree: 'M.S. in Data Science',
    location: 'Austin, TX',
    start: 'January 2025',
    end: 'Present',
    focus:
      'Machine Learning Systems, Distributed Computing, Statistical Learning',
    coursework: ['MLOps', 'A/B Testing', 'Experiment Design'],
    logo: '/logos/utaustin.svg',
    id: 'edu1',
  },
  {
    school: 'University of California, Davis',
    degree: 'B.S. Computer Science & Quantitative Economics',
    location: 'Davis, CA',
    start: 'September 2019',
    end: 'June 2023',
    gpa: '3.7/4.0',
    minors: ['Statistics', 'Technology Management'],
    honors: ["Dean's Scholar (2020-2022)", 'March Fund Award (2022)'],
    coursework: [
      'Machine Learning',
      'Database Systems',
      'Statistical Analysis',
      'HCI',
    ],
    logo: '/logos/ucdavis.svg',
    id: 'edu2',
  },
]

export const SKILLS: Skill[] = [
  {
    category: 'Solutions Engineering',
    items: [
      'Greenfield Account Development',
      'Executive Discovery (CIO/CTO/CDO)',
      'POC Scoping & Delivery',
      'Migration Architecture',
      'Demo & Reference Asset Engineering',
      'On-Site Workshops',
      'AE Partnership',
      'Territory Planning',
      'MEDDPICC',
      'Value Framing',
    ],
  },
  {
    category: 'Databricks Platform',
    items: [
      'Unity Catalog',
      'Model Serving',
      'Lakeflow / DLT',
      'Agent Bricks & Agent Framework',
      'Genie',
      'AI/BI Dashboards',
      'Databricks Apps',
      'Asset Bundles (DABs)',
      'Lakebase',
      'MCP',
      'Vector Search',
    ],
  },
  {
    category: 'LLMs & Agents',
    items: [
      'GPT-4',
      'Claude',
      'LLaMA',
      'RAG Architectures',
      'ReAct Agents',
      'Tool-Use Patterns',
      'Multi-Agent Orchestration (Supervisor)',
      'Prompt Engineering',
      'Fine-tuning (LoRA/QLoRA)',
      'Evaluation Frameworks',
    ],
  },
  {
    category: 'Data & ML',
    items: [
      'Python',
      'SQL',
      'Delta Lake',
      'Apache Spark',
      'PyTorch',
      'TensorFlow',
      'Hugging Face Transformers',
      'LangChain',
      'MLflow',
      'Qdrant',
      'Pinecone',
      'FAISS',
    ],
  },
  {
    category: 'Cloud & Infra',
    items: [
      'AWS',
      'Azure',
      'GCP',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Snowflake',
      'BigQuery',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    category: 'MLOps',
    items: [
      'Model Registry',
      'Experiment Tracking',
      'Feature Stores',
      'Model Monitoring',
      'A/B Testing',
      'LLMOps',
    ],
  },
  {
    category: 'Languages',
    items: [
      'English (Native)',
      'Hindi (Native)',
      'Spanish (Conversational)',
      'Punjabi (Conversational)',
    ],
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "What is Genie, Databricks' AI coworker?",
    description:
      'Genie is a family of AI coworkers, one for each persona on a data team - how Genie One, Genie Code, and Genie Agents work together.',
    link: 'https://medium.com/@thockchomkabeer/what-is-genie-databricks-ai-coworker-how-genie-one-genie-code-and-genie-agents-work-together-b57dd6a8aeae',
    uid: 'blog-genie-ai-coworker',
  },
  {
    title: "Every AI Agent Needs a Database. Most of Them Don't Know It Yet.",
    description:
      'Why AI agents need persistent database infrastructure - with branching and governance - to support dev sandboxes, production, A/B testing, and RL training loops.',
    link: 'https://medium.com/@thockchomkabeer/every-ai-agent-needs-a-database-most-of-them-dont-know-it-yet-1fa48ab740cf',
    uid: 'blog-agent-database',
  },
  {
    title:
      'How I Used /goal in Claude Code to Build a Complete Product Demo - and Shoot the Demo Video Itself',
    description:
      "Using Claude Code's goal loop to autonomously build a production Databricks demo app, complete with a self-generated narrated video, in eight days before an executive briefing.",
    link: 'https://medium.com/@thockchomkabeer/how-i-used-goal-in-claude-code-to-make-it-build-a-complete-product-demo-and-shoot-a-demo-video-a6a9b9311833',
    uid: 'blog-goal-claude-code',
  },
  {
    title: 'How to build an enterprise-ready Text-to-SQL application',
    description: 'A deep dive into building a Text-to-SQL application',
    link: 'https://medium.com/@thockchomkabeer/text2sql-transforming-natural-language-into-sql-queries-cc911f11bd78',
    uid: 'blog-1',
  },
  {
    title:
      'How to build an ML model to predict Premier League season & match results',
    description:
      'A deep dive into building an ML model to predict Premier League season & match results',
    link: 'https://docs.google.com/document/d/1U6lkcSmnxW4RwvFIUdSesEVX_bXsSFVm/edit?usp=sharing&ouid=109640699554357737812&rtpof=true&sd=true',
    uid: 'blog-2',
  },
  {
    title: 'Case study on the Wells Fargo "8 is great" scandal',
    description:
      'A deep-dive analysis into the Wells Fargo "8 is great" scandal - what went wrong, and how to prevent it in the future',
    link: 'https://docs.google.com/presentation/d/1eEI_uHqw4Ay_8JOnqOytPtHil2A2VyrR/edit?usp=drive_link&ouid=109640699554357737812&rtpof=true&sd=true',
    uid: 'blog-3',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/KabeerThockchom',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/kabeerthockchom',
  },
]

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Project Management Professional (PMP)',
    issuer: 'Project Management Institute',
    year: '2024',
    id: 'cert1',
  },
  {
    name: 'Microsoft AI-900 Azure AI Fundamentals',
    issuer: 'Microsoft',
    year: '2024',
    id: 'cert2',
  },
  {
    name: 'DeepLearning.AI LLM Fine-tuning Specialization',
    issuer: 'DeepLearning.AI',
    year: '2023',
    id: 'cert3',
  },
]

export const AWARDS: Award[] = [
  {
    name: 'EY Wealth Asset Management Hackathon',
    issuer: 'Ernst and Young LLP',
    date: 'February 2025',
    description:
      'Developed a multi-agent platform automating wealth-management workflows',
    id: 'award1',
  },
  {
    name: 'March Fund Award',
    issuer: 'University of California Davis, Letters & Science',
    date: 'June 2022',
    description:
      'Recognition for student achievement in internships and on-campus impact',
    id: 'award2',
  },
  {
    name: "Dean's Scholar List",
    issuer: 'University of California Davis, Letters & Science',
    date: '2020, 2021, 2022',
    description: 'Awarded for a GPA in the top 16% of class level and college',
    id: 'award3',
  },
]

export const RECOGNITION: Recognition[] = [
  {
    title: 'NVIDIA GTC 2025 - Featured Speaker',
    issuer: 'NVIDIA GTC 2025',
    date: 'March 2025',
    description:
      '"EY Voice: AI-Powered Contact Centers" - presented enterprise AI platform architecture to 500+ attendees, demonstrating 45% call-reduction metrics.',
    id: 'rec1',
  },
  {
    title: "Dean's Scholar & March Fund Award",
    issuer: 'University of California, Davis',
    date: '2020-2022',
    description:
      'Top 16% of class for academic excellence and leadership impact.',
    id: 'rec3',
  },
]

export const EMAIL = 'thockchomkabeer@gmail.com'

export const LAST_UPDATED = '2026-12-02'

// Resume-tab PDF: self-hosted download + Google Drive preview.
export const RESUME_PDF_DOWNLOAD = '/Kabeer_Thockchom_Resume.pdf'
export const RESUME_PDF_PREVIEW =
  'https://drive.google.com/file/d/1o0xc-DgIRA8UTWNnnv0t3p1YyjT-vuGp/preview'

/**
 * Builds the chatbot's knowledge base from the structured data above so there is
 * a single source of truth. Editing the arrays here automatically updates both the
 * visible site and what the resume chatbot knows - no second copy to keep in sync.
 */
export function buildKnowledgeBase(): string {
  const experience = WORK_EXPERIENCE.map((job) => {
    const bullets = job.accomplishments
      .map((a) => `  - ${a.replace(/\*\*/g, '')}`)
      .join('\n')
    return `${job.title} at ${job.company} (${job.start} - ${job.end}, ${job.location}):\n${bullets}`
  }).join('\n\n')

  const projects = PROJECTS.map((p) => {
    const gh = p.githubUrl ? ` [GitHub: ${p.githubUrl}]` : ''
    const detail = p.bullets.join(' ').replace(/\*\*/g, '')
    return `- ${p.name}: ${detail} Tech: ${p.techStack.join(', ')}.${gh}`
  }).join('\n')

  const education = EDUCATION.map((e) => {
    const parts = [
      `${e.degree}, ${e.school} (${e.start} - ${e.end}, ${e.location})`,
    ]
    if (e.focus) parts.push(`Focus: ${e.focus}`)
    if (e.gpa) parts.push(`GPA: ${e.gpa}`)
    if (e.minors?.length) parts.push(`Minors: ${e.minors.join(', ')}`)
    if (e.honors?.length) parts.push(`Honors: ${e.honors.join(', ')}`)
    return `- ${parts.join('. ')}`
  }).join('\n')

  const skills = SKILLS.map(
    (s) => `- ${s.category}: ${s.items.join(', ')}`,
  ).join('\n')
  const certs = CERTIFICATIONS.map(
    (c) => `- ${c.name} (${c.issuer}, ${c.year})`,
  ).join('\n')
  const recognition = RECOGNITION.map(
    (r) => `- ${r.title} (${r.issuer}, ${r.date}): ${r.description ?? ''}`,
  ).join('\n')

  return `About Kabeer Singh Thockchom:
Kabeer is part of the Field Engineering team at Databricks (Retail, Travel & Hospitality), based in San Francisco, CA. In FY26 he achieved 165% of consumption quota and 140% of AL quota. He has 4+ years of customer-facing AI experience and drives greenfield account strategy across 21+ Fortune 500 retail, travel, and hospitality accounts on the Databricks Lakehouse - running technical discovery with C-suite buyers, architecting migrations off Snowflake / BigQuery / Domo / Power BI / AS400, and shipping customer-facing demos and reusable reference assets. He is a hands-on builder of multi-agent platforms, LLM-powered demos, and RAG architectures shipped to 10+ Fortune 500 customers and was a featured speaker at NVIDIA GTC 2025. Contact: ${EMAIL}.

Work Experience:
${experience}

Key Projects & Demos:
${projects}

Education:
${education}

Technical Skills:
${skills}

Certifications:
${certs}

Recognition & Speaking:
${recognition}

Mission: Bridge the gap between cutting-edge AI technology and practical business solutions, creating products that showcase technical excellence and solve real-world problems.

Personal Interests: AI/ML, Economics, Product Development/Management, Dogs, Tea, Hiking, Movies. Fascinated by the intersection of AI, business, and human-centered design; believes in building technology that enhances human capabilities rather than replacing them.`
}
