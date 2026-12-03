import type { DistrictId, DistrictZone } from './types'

export const WORLD_HALF_X = 21
export const WORLD_HALF_Z = 17
export const ROAD_STEP = 2.4

export const PLAYER_START_3D = { x: 0, z: 2.8 }

export type BuildingPropSpec = {
  model: string
  dx: number
  dz: number
  scale: number
  rotY?: number
  yOffset?: number
}

export type Building3DConfig = {
  id: string
  name: string
  shortLabel: string
  billboardTitle: string
  billboardMetric: string
  district: DistrictId
  model: string
  x: number
  z: number
  scale: number
  rotY: number
  colliderHalfW: number
  colliderHalfD: number
  doorPos: { x: number; z: number }
  accent: string
  badgeText: string
  projectIds: string[]
  greeting: string
  props: BuildingPropSpec[]
}

export type Agent3DConfig = {
  id: string
  name: string
  role: string
  model: string
  district: DistrictId
  home: { x: number; z: number }
  patrolRadius: number
  projectId?: string
  isProfessor?: boolean
  accent: string
  idleChatter: string[]
  dialogue: string[]
}

export type Car3DConfig = {
  id: string
  model: string
  axis: 'x' | 'z'
  lane: number
  direction: 1 | -1
  min: number
  max: number
  speed: number
  start: number
}

export const DISTRICTS_3D: Array<
  Omit<DistrictZone, 'bounds' | 'spawn'> & {
    spawn: { x: number; z: number }
    featuredProjectId?: string
  }
> = [
  {
    id: 'square',
    name: 'Central Plaza',
    subtitle: 'Overview · Click any building or agent to inspect',
    accent: '#2563eb',
    spawn: { x: 0, z: 2.8 },
  },
  {
    id: 'lakehouse',
    name: 'Databricks & Agents',
    subtitle: 'Multi-Agent Retail Ops · Smallville Sim · Browser Agents',
    accent: '#ea580c',
    spawn: { x: -8.6, z: -4.2 },
    featuredProjectId: 'project-maops',
  },
  {
    id: 'voice',
    name: 'Voice AI & GTC ’25',
    subtitle: 'EY Voice ($1.2M) · Portfolio AI WebRTC · BottegaAI',
    accent: '#d97706',
    spawn: { x: 8.6, z: -4.2 },
    featuredProjectId: 'project-eyvoice',
  },
  {
    id: 'analytics',
    name: 'Analytics & RAG',
    subtitle: 'Text2SQL (500+ users) · EYLAR (5 F500s) · ETF AI',
    accent: '#0284c7',
    spawn: { x: -8.6, z: 4.6 },
    featuredProjectId: 'project-text2sql',
  },
  {
    id: 'park',
    name: 'Design Studio & Park',
    subtitle: 'everyday-impeccable Studio · Career Pavilion · AI Monopoly',
    accent: '#059669',
    spawn: { x: 8.2, z: 2.6 },
    featuredProjectId: 'project-everyday-impeccable',
  },
]

export const BUILDINGS_3D: Building3DConfig[] = [
  {
    id: 'bldg-lakehouse-hq',
    name: 'Databricks Lakehouse HQ',
    shortLabel: 'Lakehouse HQ',
    billboardTitle: 'LAKEHOUSE HQ',
    billboardMetric: '165% QUOTA · 140% AL',
    district: 'lakehouse',
    model: '/game/models/commercial/hq-tower.glb',
    x: -12.2,
    z: -9.5,
    scale: 3.1,
    rotY: 0,
    colliderHalfW: 2.3,
    colliderHalfD: 2.3,
    doorPos: { x: -12.2, z: -6.2 },
    accent: '#2563eb',
    badgeText: 'DATABRICKS',
    projectIds: ['project-maops', 'project-coda', 'project-tf-dab'],
    greeting:
      'FY26 Databricks Field Engineering (165% of consumption quota, 140% of AL quota): Multi-Agent Retail Ops, CODA Browser Coding Agents (4 agents, 39 skills, MLflow tracing), and the Terraform + DAB Blueprint.',
    props: [
      // Retail supply-chain delivery truck + Delta Lakehouse storage silo
      {
        model: '/game/models/cars/delivery.glb',
        dx: -3.2,
        dz: 2.1,
        scale: 0.62,
        rotY: Math.PI * 0.25,
      },
      {
        model: '/game/models/industrial/tank-large.glb',
        dx: -3.0,
        dz: -1.4,
        scale: 2.1,
        rotY: 0,
      },
    ],
  },
  {
    id: 'bldg-smallville',
    name: 'Smallville Retail Simulation',
    shortLabel: 'Smallville Sim',
    billboardTitle: 'SMALLVILLE SIM',
    billboardMetric: 'LIVE LLM SHOPPERS',
    district: 'lakehouse',
    model: '/game/models/commercial/smallville-lab.glb',
    x: -5.4,
    z: -9.0,
    scale: 3.1,
    rotY: 0,
    colliderHalfW: 1.9,
    colliderHalfD: 1.9,
    doorPos: { x: -5.4, z: -6.0 },
    accent: '#e11d48',
    badgeText: 'RETAIL SIM',
    projectIds: ['project-smallville'],
    greeting:
      'Stanford Smallville-inspired retail simulation: autonomous LLM shoppers generate live purchasing streams into forecasting, dynamic pricing, inventory, and HITL approvals.',
    props: [
      // Real Kenney Mini Shop retail produce/bread/checkout displays right outside!
      {
        model: '/game/models/minishop/display-fruit.glb',
        dx: -1.8,
        dz: 2.1,
        scale: 1.45,
        rotY: 0,
      },
      {
        model: '/game/models/minishop/display-bread.glb',
        dx: 1.8,
        dz: 2.1,
        scale: 1.45,
        rotY: 0,
      },
      {
        model: '/game/models/minishop/shelf-boxes.glb',
        dx: 2.3,
        dz: 0.2,
        scale: 1.35,
        rotY: -Math.PI / 2,
      },
    ],
  },
  {
    id: 'bldg-ey-voice',
    name: 'EY Voice · NVIDIA GTC ’25',
    shortLabel: 'EY Voice · GTC',
    billboardTitle: 'EY VOICE · GTC',
    billboardMetric: '1M+ CALLS/MO · $1.2M',
    district: 'voice',
    model: '/game/models/commercial/voice-arena.glb',
    x: 6.2,
    z: -9.5,
    scale: 3.0,
    rotY: 0,
    colliderHalfW: 2.1,
    colliderHalfD: 2.1,
    doorPos: { x: 6.2, z: -6.2 },
    accent: '#d97706',
    badgeText: 'GTC KEYNOTE',
    projectIds: ['project-eyvoice'],
    greeting:
      'Keynote showcase at NVIDIA GTC 2025: real-time AI call center platform handling 1M+ calls/month across 10+ enterprise clients — 45% faster resolution, 75% ticket automation, $1.2M funded.',
    props: [
      {
        model: '/game/models/commercial/awning-wide.glb',
        dx: 0,
        dz: 2.15,
        scale: 2.2,
        rotY: 0,
        yOffset: 1.0,
      },
      {
        model: '/game/models/retro/bench.glb',
        dx: -2.5,
        dz: 2.1,
        scale: 1.5,
        rotY: 0,
      },
    ],
  },
  {
    id: 'bldg-portfolio-ai',
    name: 'Portfolio AI & BottegaAI Studio',
    shortLabel: 'Voice & Bistro',
    billboardTitle: 'VOICE STUDIO',
    billboardMetric: 'WEBRTC · 50+ LANGS',
    district: 'voice',
    model: '/game/models/commercial/fin-studio.glb',
    x: 13.0,
    z: -9.0,
    scale: 3.1,
    rotY: 0,
    colliderHalfW: 1.9,
    colliderHalfD: 1.9,
    doorPos: { x: 13.0, z: -6.0 },
    accent: '#2563eb',
    badgeText: 'VOICE AGENTS',
    projectIds: ['project-portfolioai', 'project-bottega'],
    greeting:
      'Voice AI duo: Portfolio AI (GPT-4 Realtime WebRTC stock charts & live Vercel app) and BottegaAI (multilingual ReAct restaurant voice agent with +25% upsell lift and 40% faster ordering).',
    props: [
      // Outdoor BottegaAI bistro patio with parasols & floral display
      {
        model: '/game/models/commercial/parasol.glb',
        dx: -2.2,
        dz: 2.2,
        scale: 2.2,
        rotY: 0.3,
      },
      {
        model: '/game/models/commercial/parasol-b.glb',
        dx: 2.3,
        dz: 2.2,
        scale: 2.2,
        rotY: -0.4,
      },
      {
        model: '/game/models/minishop/display-flowers.glb',
        dx: 2.3,
        dz: 0.4,
        scale: 1.4,
        rotY: -Math.PI / 2,
      },
    ],
  },
  {
    id: 'bldg-text2sql',
    name: 'Text2SQL & ETF AI Foundry',
    shortLabel: 'Text2SQL Lab',
    billboardTitle: 'TEXT2SQL & ETF',
    billboardMetric: '500+ USERS · 10K/DAY',
    district: 'analytics',
    model: '/game/models/commercial/text2sql-lab.glb',
    x: -12.2,
    z: 9.2,
    scale: 3.0,
    rotY: Math.PI,
    colliderHalfW: 2.0,
    colliderHalfD: 2.0,
    doorPos: { x: -12.2, z: 6.0 },
    accent: '#0284c7',
    badgeText: 'NL ANALYTICS',
    projectIds: ['project-text2sql', 'project-etfai'],
    greeting:
      'Natural-language analytics engines: Text2SQL (500+ users, 100+ chart types, 70% less analyst workload) and ETF AI (10K+ daily queries at 95% accuracy on Snowflake).',
    props: [
      {
        model: '/game/models/industrial/tank-large.glb',
        dx: -2.9,
        dz: 0.5,
        scale: 1.9,
        rotY: 0,
      },
      {
        model: '/game/models/retro/bench.glb',
        dx: 2.3,
        dz: -2.1,
        scale: 1.5,
        rotY: Math.PI,
      },
    ],
  },
  {
    id: 'bldg-eylar',
    name: 'EYLAR Zero-Trust RAG Vault',
    shortLabel: 'EYLAR RAG',
    billboardTitle: 'EYLAR RAG VAULT',
    billboardMetric: '5 F500s · -60% LATENCY',
    district: 'analytics',
    model: '/game/models/commercial/eylar-vault.glb',
    x: -5.4,
    z: 9.6,
    scale: 3.0,
    rotY: Math.PI,
    colliderHalfW: 2.1,
    colliderHalfD: 2.1,
    doorPos: { x: -5.4, z: 6.2 },
    accent: '#4f46e5',
    badgeText: 'ZERO-TRUST RAG',
    projectIds: ['project-eylar', 'project-genui'],
    greeting:
      'On-premise zero-trust Agentic RAG deployed across 5 Fortune 500 enterprises (-60% latency, +35% accuracy) alongside our real-time Generative UI Banking POC.',
    props: [
      {
        model: '/game/models/industrial/building-vault.glb',
        dx: -2.6,
        dz: 1.4,
        scale: 1.55,
        rotY: Math.PI,
      },
    ],
  },
  {
    id: 'bldg-monopoly',
    name: 'AI Monopoly Arena',
    shortLabel: 'AI Monopoly',
    billboardTitle: 'AI MONOPOLY',
    billboardMetric: 'GPT · CLAUDE · GEMINI',
    district: 'park',
    model: '/game/models/suburban/monopoly-arcade.glb',
    x: 13.4,
    z: 9.6,
    scale: 2.3,
    rotY: Math.PI,
    colliderHalfW: 2.2,
    colliderHalfD: 1.6,
    doorPos: { x: 13.4, z: 6.6 },
    accent: '#059669',
    badgeText: 'LLM ARENA',
    projectIds: ['project-monopoly'],
    greeting:
      'Play Monopoly live against OpenAI, Anthropic, and Gemini models trading, bluffing, and strategizing in real time.',
    props: [
      // Real Kenney Mini Arcade cabinets & prize wheel outside the arcade!
      {
        model: '/game/models/miniarcade/arcade-machine.glb',
        dx: -2.1,
        dz: -2.0,
        scale: 1.45,
        rotY: Math.PI,
      },
      {
        model: '/game/models/miniarcade/prize-wheel.glb',
        dx: 2.1,
        dz: -2.0,
        scale: 1.45,
        rotY: Math.PI,
      },
      {
        model: '/game/models/miniarcade/claw-machine.glb',
        dx: 2.7,
        dz: -0.4,
        scale: 1.4,
        rotY: -Math.PI / 2,
      },
    ],
  },
  {
    id: 'bldg-career-pavilion',
    name: 'Career, Resume & Writing',
    shortLabel: 'Career Pavilion',
    billboardTitle: 'CAREER & RESUME',
    billboardMetric: '165% QUOTA · 140% AL',
    district: 'park',
    model: '/game/models/suburban/park-pavilion.glb',
    x: 6.2,
    z: 11.4,
    scale: 2.1,
    rotY: Math.PI,
    colliderHalfW: 1.8,
    colliderHalfD: 1.5,
    doorPos: { x: 6.2, z: 8.6 },
    accent: '#2563eb',
    badgeText: 'RESUME & BLOG',
    projectIds: ['project-maops'],
    greeting:
      'Databricks Field Engineering (165% of consumption quota, 140% of AL quota across 21+ greenfield F500s), EY Senior Applied AI Engineer, Stealth Startup Founder, UT Austin M.S. Data Science — open the Resume tab for PDF and full experience.',
    props: [],
  },
  {
    id: 'bldg-design-studio',
    name: 'Everyday Impeccable Design Studio',
    shortLabel: 'Design Studio',
    billboardTitle: 'EVERYDAY IMPECCABLE',
    billboardMetric: '27 SKILLS · 16 RULES',
    district: 'park',
    model: '/game/models/commercial/fin-studio.glb',
    x: 8.2,
    z: 5.0,
    scale: 2.6,
    rotY: Math.PI,
    colliderHalfW: 1.7,
    colliderHalfD: 1.7,
    doorPos: { x: 8.2, z: 2.3 },
    accent: '#059669',
    badgeText: 'DESIGN SKILLS',
    projectIds: ['project-everyday-impeccable', 'project-wezterm-kit'],
    greeting:
      'Welcome to the Everyday Impeccable Design Studio — Impeccable visual craft fused with Don Norman’s The Design of Everyday Things (27 coding-agent skills, 8 manuals, 16-rule Norman-Door + AI-Slop detector) plus WezTerm + Claude Code Kit. Click "Try Live Examples" to test Before/After UIs & the live code detector!',
    props: [
      {
        model: '/game/models/minishop/display-flowers.glb',
        dx: -1.8,
        dz: -1.7,
        scale: 1.25,
        rotY: Math.PI,
      },
      {
        model: '/game/models/suburban/planter.glb',
        dx: 1.8,
        dz: -1.7,
        scale: 1.4,
        rotY: 0,
      },
    ],
  },
]

export const AGENTS_3D: Agent3DConfig[] = [
  {
    id: 'agent-kabeer',
    name: 'Kabeer',
    role: 'Field Eng @ Databricks',
    model: '/game/models/chars/prof-kabeer.glb',
    district: 'park',
    home: { x: 4.2, z: 3.6 },
    patrolRadius: 1.8,
    isProfessor: true,
    accent: '#2563eb',
    idleChatter: [
      '165% of consumption quota',
      '140% of AL quota in FY26',
      'Drag screen to orbit 360°',
      'Resume PDF in Resume tab',
    ],
    dialogue: [
      "Hey! I'm Kabeer Thockchom — Field Engineering at Databricks covering 21+ greenfield Fortune 500 retail, travel, and hospitality accounts.",
      'This fiscal year I hit 165% of my consumption quota and 140% of my AL quota by shipping real Lakehouse and multi-agent demos instead of slideware.',
      'Drag the screen to orbit 360° around every building, click any tower for details, or check the Resume tab for my PDF and full track record.',
    ],
  },
  {
    id: 'agent-supervisor',
    name: 'Supervisor Agent',
    role: 'Multi-Agent Retail Ops',
    model: '/game/models/chars/supervisor.glb',
    district: 'lakehouse',
    home: { x: -10.5, z: -4.4 },
    patrolRadius: 2.2,
    projectId: 'project-maops',
    accent: '#ea580c',
    idleChatter: [
      'Routing to Pricing Agent...',
      'Unity Catalog governance OK',
      'Eval cycles: months → weeks',
      'Medallion pipeline healthy',
    ],
    dialogue: [
      'I coordinate Forecasting, Dynamic Pricing, Inventory, and Labor sub-agents over Delta Lake, Unity Catalog, and Genie.',
      'This reusable blueprint cut evaluation cycles for Fortune 500 retailers from months to weeks.',
    ],
  },
  {
    id: 'agent-coda',
    name: 'CODA Agent',
    role: 'Browser Coding Agents',
    model: '/game/models/chars/browser-bot.glb',
    district: 'lakehouse',
    home: { x: -4.8, z: -4.4 },
    patrolRadius: 2.0,
    projectId: 'project-coda',
    accent: '#e11d48',
    idleChatter: [
      '4 coding agents in browser',
      '39 Databricks skills loaded',
      'MLflow Stop-hook tracing ON',
      'Smallville shoppers active',
    ],
    dialogue: [
      'CODA runs Claude Code, Codex, Gemini CLI, and OpenCode inside Databricks Apps — wired to AI Gateway, Unity Catalog, and automatic MLflow session tracing.',
      'Check out the Smallville retail storefront right behind me for autonomous LLM shopper streaming too!',
    ],
  },
  {
    id: 'agent-ey-voice',
    name: 'EY Voice Agent',
    role: 'NVIDIA GTC 2025 Keynote',
    model: '/game/models/chars/vox-gtc.glb',
    district: 'voice',
    home: { x: 6.2, z: -4.4 },
    patrolRadius: 2.2,
    projectId: 'project-eyvoice',
    accent: '#d97706',
    idleChatter: [
      '1M+ calls/month analyzed',
      '45% faster call resolution',
      '$1.2M enterprise funding',
      'NVIDIA GTC 2025 Keynote',
    ],
    dialogue: [
      'Presented at NVIDIA GTC 2025! EY Voice powers real-time call transcription, automated routing, and agent-assist across 10+ enterprise clients handling 1M+ calls/month.',
      'Delivered a 45% drop in resolution time, 75% ticket automation, and $1.2M in funding. Click Watch Demo in the inspector!',
    ],
  },
  {
    id: 'agent-bottega',
    name: 'Voice Bistro Agent',
    role: 'BottegaAI & Portfolio AI',
    model: '/game/models/chars/chef-react.glb',
    district: 'voice',
    home: { x: 12.6, z: -4.4 },
    patrolRadius: 2.0,
    projectId: 'project-bottega',
    accent: '#2563eb',
    idleChatter: [
      '50+ languages over phone',
      '+25% upsell via ReAct',
      'WebRTC voice: GPT-4 Realtime',
      '7 live financial chart modes',
    ],
    dialogue: [
      'BottegaAI uses a ReAct tool-use loop with Twilio, Claude, and Stripe to handle restaurant phone orders in 50+ languages (-40% order time, +25% upsell).',
      'Inside the studio behind me is also Portfolio AI — a WebRTC voice financial assistant live on Vercel.',
    ],
  },
  {
    id: 'agent-rag-scout',
    name: 'RAG & SQL Agent',
    role: 'EYLAR & Text2SQL',
    model: '/game/models/chars/rag-scout.glb',
    district: 'analytics',
    home: { x: -8.6, z: 4.8 },
    patrolRadius: 2.4,
    projectId: 'project-eylar',
    accent: '#0284c7',
    idleChatter: [
      '5 Fortune 500 RAG deploys',
      '-60% latency · +35% accuracy',
      '500+ Text2SQL active users',
      '10K+ daily ETF AI queries',
    ],
    dialogue: [
      'EYLAR is an on-premise zero-trust Agentic RAG platform deployed across 5 Fortune 500s (-60% latency, +35% accuracy) with Qdrant & inline citations.',
      'Next door is Text2SQL (500+ users, 100+ charts, 70% less analyst workload) and ETF AI.',
    ],
  },
  {
    id: 'agent-monopoly',
    name: 'Arena Host',
    role: 'AI Monopoly Arena',
    model: '/game/models/chars/monopoly-gm.glb',
    district: 'park',
    home: { x: 12.5, z: 5.0 },
    patrolRadius: 2.0,
    projectId: 'project-monopoly',
    accent: '#059669',
    idleChatter: [
      'Claude offered Boardwalk',
      'Gemini rolled doubles',
      'GPT-4o counter-bid $450',
      'Watch live LLM trades!',
    ],
    dialogue: [
      'In AI Monopoly Arena, you play directly against frontier OpenAI, Anthropic, and Gemini models negotiating trades and strategy in real time.',
      'Watch the gameplay video in the Projects inspector!',
    ],
  },
  {
    id: 'agent-impeccable',
    name: 'Design Craft Agent',
    role: 'everyday-impeccable Studio',
    model: '/game/models/chars/browser-bot.glb',
    district: 'park',
    home: { x: 7.4, z: 2.8 },
    patrolRadius: 1.5,
    projectId: 'project-everyday-impeccable',
    accent: '#059669',
    idleChatter: [
      '0 Norman Doors detected',
      '27 skills · 16 static rules',
      'Fixing stove-burner mapping',
      'Undo toast > window.confirm()',
    ],
    dialogue: [
      'I run everyday-impeccable — 27 design skills fusing Impeccable visual craft with Don Norman’s The Design of Everyday Things, plus a deterministic 16-rule Norman-Door + AI-Slop detector.',
      'Click "Try Live Examples" right below to compare broken Norman-Door UIs vs. everyday-impeccable upgrades and test the 16-rule code scanner live!',
    ],
  },
]

export const CARS_3D: Car3DConfig[] = [
  {
    id: 'car-taxi',
    model: '/game/models/cars/taxi.glb',
    axis: 'x',
    lane: -0.58,
    direction: 1,
    min: -19,
    max: 19,
    speed: 3.2,
    start: -14,
  },
  {
    id: 'car-sedan',
    model: '/game/models/cars/sedan-sports.glb',
    axis: 'x',
    lane: 0.58,
    direction: -1,
    min: -19,
    max: 19,
    speed: 3.6,
    start: 12,
  },
  {
    id: 'car-suv',
    model: '/game/models/cars/suv.glb',
    axis: 'z',
    lane: 0.58,
    direction: 1,
    min: -15,
    max: 15,
    speed: 2.8,
    start: -11,
  },
]

export const PROJECT_3D_LOCATIONS: Record<
  string,
  { x: number; z: number; district: string; buildingName: string }
> = {
  'project-everyday-impeccable': {
    x: 8.2,
    z: 2.3,
    district: 'Design Studio & Park',
    buildingName: 'Everyday Impeccable Design Studio',
  },
  'project-maops': {
    x: -12.2,
    z: -5.4,
    district: 'Databricks & Agents',
    buildingName: 'Databricks Lakehouse HQ',
  },
  'project-smallville': {
    x: -5.4,
    z: -5.2,
    district: 'Databricks & Agents',
    buildingName: 'Smallville Retail Simulation',
  },
  'project-coda': {
    x: -4.8,
    z: -4.4,
    district: 'Databricks & Agents',
    buildingName: 'CODA Browser Agents',
  },
  'project-eyvoice': {
    x: 6.2,
    z: -5.4,
    district: 'Voice AI & GTC ’25',
    buildingName: 'EY Voice · NVIDIA GTC ’25',
  },
  'project-portfolioai': {
    x: 13.0,
    z: -5.2,
    district: 'Voice AI & GTC ’25',
    buildingName: 'Portfolio AI & BottegaAI Studio',
  },
  'project-bottega': {
    x: 12.2,
    z: -4.4,
    district: 'Voice AI & GTC ’25',
    buildingName: 'Voice Bistro Patio',
  },
  'project-text2sql': {
    x: -12.2,
    z: 5.2,
    district: 'Analytics & RAG',
    buildingName: 'Text2SQL & ETF AI Foundry',
  },
  'project-etfai': {
    x: -11.4,
    z: 5.2,
    district: 'Analytics & RAG',
    buildingName: 'Text2SQL & ETF AI Foundry',
  },
  'project-eylar': {
    x: -5.4,
    z: 5.4,
    district: 'Analytics & RAG',
    buildingName: 'EYLAR Zero-Trust RAG Vault',
  },
  'project-genui': {
    x: -6.3,
    z: 5.4,
    district: 'Analytics & RAG',
    buildingName: 'EYLAR & GenUI Studio',
  },
  'project-monopoly': {
    x: 13.4,
    z: 5.8,
    district: 'Design Studio & Park',
    buildingName: 'AI Monopoly Arena',
  },
  'project-tf-dab': {
    x: -12.2,
    z: -5.4,
    district: 'Databricks & Agents',
    buildingName: 'Databricks Lakehouse HQ',
  },
  'project-wezterm-kit': {
    x: 8.2,
    z: 2.3,
    district: 'Design Studio & Park',
    buildingName: 'Everyday Impeccable Design Studio',
  },
}

export function getDistrict3DAt(x: number, z: number) {
  if (Math.abs(x) < 3.4 && Math.abs(z) < 3.4) {
    return DISTRICTS_3D[0]
  }
  if (x < 0 && z < 0) return DISTRICTS_3D[1]
  if (x >= 0 && z < 0) return DISTRICTS_3D[2]
  if (x < 0 && z >= 0) return DISTRICTS_3D[3]
  return DISTRICTS_3D[4]
}
