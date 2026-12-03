export type SkillGroupId =
  | 'hub'
  | 'norman'
  | 'evaluate'
  | 'refine'
  | 'craft'

export type DesignSkill = {
  id: string
  command: string
  group: SkillGroupId
  badge: string
  summary: string
}

export type SkillGroup = {
  id: SkillGroupId
  title: string
  subtitle: string
  count: number
}

export type SymptomChain = {
  id: string
  symptom: string
  chain: string[]
  outcome: string
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'hub',
    title: 'Hub & Double-Diamond',
    subtitle: 'Problem framing, conceptual model, end-to-end build',
    count: 5,
  },
  {
    id: 'norman',
    title: 'Don Norman Superpowers',
    subtitle: '6 brand-new behavioral skills grounded in DOET Ch. 1–5',
    count: 6,
  },
  {
    id: 'evaluate',
    title: 'Evaluate & Diagnose',
    subtitle: 'Scored 7-Principle critique & deterministic 16-rule audit',
    count: 2,
  },
  {
    id: 'refine',
    title: 'Refine & Tame Complexity',
    subtitle: 'Cure Featuritis, sharpen copy, harden edge cases',
    count: 5,
  },
  {
    id: 'craft',
    title: 'Visceral & Reflective Craft',
    subtitle: 'Layout, typography, color, physics motion & Core Web Vitals',
    count: 9,
  },
]

export const ALL_27_SKILLS: DesignSkill[] = [
  // 1. Hub & Double-Diamond (5)
  {
    id: 'everyday-impeccable',
    command: '/everyday-impeccable',
    group: 'hub',
    badge: 'Hub',
    summary:
      'Unified Visceral × Behavioral × Reflective philosophy, 8 reference manuals, and skill routing.',
  },
  {
    id: 'discover',
    command: '/discover',
    group: 'hub',
    badge: 'DOET Ch. 6',
    summary:
      'Double-Diamond Phase 1: Five Whys, root-problem reframing, and Activity-Centered Design.',
  },
  {
    id: 'shape',
    command: '/shape',
    group: 'hub',
    badge: 'Combined',
    summary:
      'Double-Diamond Phase 2: Conceptual Model, System Image, divergent concepts, and confirmed brief.',
  },
  {
    id: 'craft',
    command: '/craft',
    group: 'hub',
    badge: 'Combined',
    summary:
      'End-to-end semantic UI build passing both the Impeccable Craft Floor and Norman Behavioral Floor.',
  },
  {
    id: 'extract',
    command: '/extract',
    group: 'hub',
    badge: 'DOET Ch. 6',
    summary:
      'Extracts design tokens and zero-Norman-Door primitives (standardization as cultural constraint).',
  },
  // 2. Don Norman Interaction Superpowers (6)
  {
    id: 'signify',
    command: '/signify',
    group: 'norman',
    badge: 'DOET Ch. 1 & 4',
    summary:
      'Eliminates Norman Doors: exposes hover-only controls, labels mystery icons, fixes clickable divs.',
  },
  {
    id: 'map',
    command: '/map',
    group: 'norman',
    badge: 'DOET Ch. 1 & 3',
    summary:
      'Solves the "stove burner problem" with spatial correspondence, temporal contiguity, and RTL mapping.',
  },
  {
    id: 'constrain',
    command: '/constrain',
    group: 'norman',
    badge: 'DOET Ch. 4',
    summary:
      'Applies Physical, Cultural, Semantic & Logical constraints + clean Forcing Functions without modal spam.',
  },
  {
    id: 'feedback',
    command: '/feedback',
    group: 'norman',
    badge: 'DOET Ch. 1, 2 & 4',
    summary:
      'Bridges Gulf of Execution (Feedforward) and Evaluation (Feedback) across 100 ms / 1 s / 10 s thresholds.',
  },
  {
    id: 'error-proof',
    command: '/error-proof',
    group: 'norman',
    badge: 'DOET Ch. 5',
    summary:
      'Prevents Capture, Description-Similarity & Mode slips; replaces confirm() spam with Undo & Swiss Cheese defenses.',
  },
  {
    id: 'mental-model',
    command: '/mental-model',
    group: 'norman',
    badge: 'DOET Ch. 1–3',
    summary:
      'Aligns Designer Model → System Image → User Model; balances Knowledge in the World vs. in the Head.',
  },
  // 3. Evaluate & Diagnose (2)
  {
    id: 'critique',
    command: '/critique',
    group: 'evaluate',
    badge: 'Scored /28',
    summary:
      '7 Stages of Action walkthrough + 7 Norman Principles (/28) + 3 Levels + Cognitive Load + 5 Personas.',
  },
  {
    id: 'audit',
    command: '/audit',
    group: 'evaluate',
    badge: '16 Rules',
    summary:
      'Runs scripts/detect.py + WCAG 2.1 AA, Norman-Door mechanics, anti-slop bans & responsive checks (P0–P3).',
  },
  // 4. Refine & Tame Complexity (5)
  {
    id: 'distill',
    command: '/distill',
    group: 'refine',
    badge: 'DOET Ch. 6 & 7',
    summary:
      '"Complexity is good; confusion is bad" — cures Featuritis and noise while protecting real power.',
  },
  {
    id: 'clarify',
    command: '/clarify',
    group: 'refine',
    badge: 'UX Writing',
    summary:
      'Feedforward verb+object CTAs, unified vocabulary, teaching empty states, and non-blaming error dialogues.',
  },
  {
    id: 'onboard',
    command: '/onboard',
    group: 'refine',
    badge: 'World → Head',
    summary:
      'Action-first Conceptual Model seeding & smooth graduation without forced tooltip carousels.',
  },
  {
    id: 'harden',
    command: '/harden',
    group: 'refine',
    badge: 'Resilience',
    summary:
      'Extreme inputs, offline/network failures, concurrency, interrupted gestures, i18n/RTL & 200% zoom.',
  },
  {
    id: 'polish',
    command: '/polish',
    group: 'refine',
    badge: '4-Pass Sweep',
    summary:
      'Final Visceral × Behavioral × Reflective craft sweep before shipping + full detector gate.',
  },
  // 5. Steer Visceral & Reflective Craft (9)
  {
    id: 'layout',
    command: '/layout',
    group: 'craft',
    badge: 'Visceral',
    summary:
      'Gestalt proximity as natural spatial mapping, squint-test hierarchy, zero card soup.',
  },
  {
    id: 'typeset',
    command: '/typeset',
    group: 'craft',
    badge: 'Visceral',
    summary:
      'Expressive pairing, modular scale, 60–75 ch measure, tabular-nums, scannable typographic signifiers.',
  },
  {
    id: 'colorize',
    command: '/colorize',
    group: 'craft',
    badge: 'Visceral',
    summary:
      'Physical-scene theming, 60-30-10 discipline, tinted neutrals, WCAG AA contrast, never color alone.',
  },
  {
    id: 'animate',
    command: '/animate',
    group: 'craft',
    badge: 'Motion',
    summary:
      'Physics-grounded motion as Feedforward, Feedback & Spatial Continuity with mandatory reduced-motion.',
  },
  {
    id: 'bolder',
    command: '/bolder',
    group: 'craft',
    badge: 'Reflective',
    summary:
      'Visceral & Reflective courage scaled to Visitor Mode without breaking Behavioral clarity.',
  },
  {
    id: 'quieter',
    command: '/quieter',
    group: 'craft',
    badge: 'Calm',
    summary:
      'Cuts extraneous cognitive load, sensory overload, and alarm fatigue while preserving contrast.',
  },
  {
    id: 'delight',
    command: '/delight',
    group: 'craft',
    badge: 'Reflective',
    summary:
      'Peak-end mastery moments and quiet anticipatory magic without gimmicks or dark patterns.',
  },
  {
    id: 'adapt',
    command: '/adapt',
    group: 'craft',
    badge: 'Ergonomics',
    summary:
      'Mobile-first reflow, coarse touch ergonomics (>=44 px, thumb zone), keyboard parity, RTL mapping.',
  },
  {
    id: 'optimize',
    command: '/optimize',
    group: 'craft',
    badge: '100 ms Rule',
    summary:
      'Core Web Vitals grounded in human perceptual thresholds (100 ms causality, 1 s flow, 10 s attention).',
  },
]

export const SYMPTOM_CHAINS: SymptomChain[] = [
  {
    id: 'norman-door',
    symptom: 'Looks slick in screenshots, but users hesitate or click the wrong thing',
    chain: ['/critique', '/signify', '/map', '/mental-model'],
    outcome:
      'Exposes hidden actions, pairs controls directly with what they affect, and aligns the System Image.',
  },
  {
    id: 'new-feature',
    symptom: 'Building a new workflow from a vague feature ticket',
    chain: ['/discover', '/shape', '/craft', '/error-proof', '/polish'],
    outcome:
      'Double-Diamond flow from Five Whys to a verified, error-proofed Visceral × Behavioral build.',
  },
  {
    id: 'featuritis',
    symptom: 'Enterprise screen bloated into 40 toggles and competing alerts',
    chain: ['/distill', '/constrain', '/quieter', '/clarify'],
    outcome:
      'Cuts Featuritis to <=4 choices per decision, adds semantic constraints, and restores 60-30-10 calm.',
  },
  {
    id: 'pre-ship',
    symptom: 'Pre-ship production quality gate before merging a UI PR',
    chain: ['/audit', '/feedback', '/harden', '/optimize'],
    outcome:
      'Zero P0/P1 detector findings, <=100 ms tactile response, resilient edge cases, and WCAG 2.1 AA.',
  },
]

export const INSTALL_COMMANDS = [
  {
    id: 'claude-plugin',
    label: 'Claude Code Plugin',
    command:
      '/plugin marketplace add https://github.com/KabeerThockchom/everyday-impeccable\n/plugin install everyday-impeccable',
  },
  {
    id: 'cli-all',
    label: 'Claude Code + Cursor + Codex',
    command:
      'git clone https://github.com/KabeerThockchom/everyday-impeccable.git\ncd everyday-impeccable && chmod +x install.sh && ./install.sh',
  },
  {
    id: 'detector',
    label: 'Run Deterministic Detector',
    command: 'python3 scripts/detect.py src/',
  },
]
