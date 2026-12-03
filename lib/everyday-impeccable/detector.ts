export type RuleCategory = 'norman' | 'craft'
export type RuleSeverity = 'P0' | 'P1' | 'P2'

export type RuleMeta = {
  ruleId: string
  category: RuleCategory
  severity: RuleSeverity
  principle: string
  description: string
  remediation: string
}

export type Finding = {
  ruleId: string
  category: RuleCategory
  severity: RuleSeverity
  principle: string
  line: number
  message: string
  remediation: string
  snippet: string
}

export type DetectorPreset = {
  id: string
  title: string
  subtitle: string
  filename: string
  skillsApplied: string[]
  beforeCode: string
  afterCode: string
}

export const ALL_RULES: RuleMeta[] = [
  // 9 Don Norman (DOET) Behavioral Rules — matches scripts/rules_norman.py
  {
    ruleId: 'norman-div-click-no-role',
    category: 'norman',
    severity: 'P0',
    principle: 'Affordances & Keyboard Accessibility (Ch. 1 & 4)',
    description:
      'Clickable <div> or <span> without semantic button/link element or keyboard role.',
    remediation:
      "Replace with <button type='button'> for actions or <a href> for navigation.",
  },
  {
    ruleId: 'norman-outline-none',
    category: 'norman',
    severity: 'P0',
    principle: 'Signifiers & Discoverability (Ch. 1 & 4)',
    description:
      'Removes focus outline without providing an explicit :focus-visible replacement.',
    remediation:
      'Never suppress focus rings; style a >=3:1 contrast :focus-visible outline.',
  },
  {
    ruleId: 'norman-icon-only-no-label',
    category: 'norman',
    severity: 'P0',
    principle: 'Signifiers & Accessibility (Ch. 1 & 4)',
    description:
      'Icon-only <button> with no accessible name (aria-label/aria-labelledby/title).',
    remediation:
      'Add a visible text label (preferred) or at minimum aria-label for universal icons.',
  },
  {
    ruleId: 'norman-hover-only-action',
    category: 'norman',
    severity: 'P1',
    principle: 'Discoverability & Signifiers (Ch. 1)',
    description:
      'Action hidden at opacity-0 until pointer hover; invisible on touch and keyboard.',
    remediation:
      'Keep primary actions visible or reveal on :focus-within as well as hover.',
  },
  {
    ruleId: 'norman-placeholder-only-label',
    category: 'norman',
    severity: 'P1',
    principle: 'Knowledge in the World & Memory-Lapse Prevention (Ch. 3 & 5)',
    description:
      'Input with placeholder attribute but no visible <label> or aria-label.',
    remediation:
      'Pair every input with a persistent <label htmlFor> so signifiers stay while typing.',
  },
  {
    ruleId: 'norman-generic-cta',
    category: 'norman',
    severity: 'P1',
    principle: 'Feedforward & Gulf of Execution (Ch. 2)',
    description:
      "Generic button copy ('OK', 'Submit', 'Yes', 'Click here') lacking feedforward.",
    remediation:
      "Use an imperative verb + concrete object (e.g. 'Save draft', 'Delete 3 items').",
  },
  {
    ruleId: 'norman-blaming-error',
    category: 'norman',
    severity: 'P1',
    principle: 'Non-Blaming Error Dialogue (Ch. 2 & 5)',
    description:
      "Vague or blaming error copy ('Invalid input', 'User error', 'Something went wrong').",
    remediation:
      'State what happened plainly, reassure work is preserved, and suggest recovery.',
  },
  {
    ruleId: 'norman-blocking-browser-dialog',
    category: 'norman',
    severity: 'P1',
    principle: 'Undo Over Habituated Modals & Forcing Functions (Ch. 4 & 5)',
    description:
      'Uses native window.alert(), confirm(), or prompt() blocking browser dialogs.',
    remediation:
      'Use instant execution + Undo toast for reversible actions, or a contextual lockout.',
  },
  {
    ruleId: 'norman-disabled-no-reason',
    category: 'norman',
    severity: 'P2',
    principle: 'Honest Anti-Affordances (Ch. 1 & 4)',
    description:
      'Disabled control with no aria-describedby or title explaining why it is unavailable.',
    remediation:
      'Explain the prerequisite via aria-describedby + inline helper or validate on click.',
  },
  // 7 Impeccable Visual Craft & Anti-Slop Rules — matches scripts/rules_craft.py
  {
    ruleId: 'craft-side-stripe-border',
    category: 'craft',
    severity: 'P1',
    principle: 'Impeccable Craft Floor — Anti-Slop Ban',
    description:
      'Thick single-sided border-left/border-right (>1px) accent stripe on cards or alerts.',
    remediation:
      'Replace with a full subtle border, soft background tint, or leading icon/label.',
  },
  {
    ruleId: 'craft-gradient-text',
    category: 'craft',
    severity: 'P1',
    principle: 'Impeccable Craft Floor — Anti-Slop Ban',
    description: 'Uses background-clip: text gradient styling.',
    remediation:
      'Use solid high-contrast ink with typographic scale and weight for emphasis.',
  },
  {
    ruleId: 'craft-missing-reduced-motion',
    category: 'craft',
    severity: 'P1',
    principle: 'Accessible Motion & Physical Comfort',
    description:
      'Defines @keyframes animations without a @media (prefers-reduced-motion: reduce) guard.',
    remediation:
      'Add @media (prefers-reduced-motion: reduce) to replace travel/motion safely.',
  },
  {
    ruleId: 'craft-tiny-mobile-input',
    category: 'craft',
    severity: 'P1',
    principle: 'Responsive Ergonomics & Affordances',
    description:
      'Input styled under 16px (text-xs/text-sm), triggering iOS Safari auto-zoom.',
    remediation:
      'Set form input font-size to at least 16px (1rem / text-base) on touch viewports.',
  },
  {
    ruleId: 'craft-purple-blue-gradient',
    category: 'craft',
    severity: 'P2',
    principle: 'Impeccable Craft Floor — Visceral Originality',
    description: 'Clichéd purple-to-blue / indigo-to-violet AI-slop gradient.',
    remediation:
      'Commit to an intentional, product-grounded palette and solid surface hierarchy.',
  },
  {
    ruleId: 'craft-transition-all',
    category: 'craft',
    severity: 'P2',
    principle: 'Impeccable Motion & Temporal Contiguity',
    description:
      'Uses transition: all / transition-all, risking layout-thrashing animations.',
    remediation:
      'Animate only explicit GPU-composited properties (transform, opacity, colors).',
  },
  {
    ruleId: 'craft-pure-black-background',
    category: 'craft',
    severity: 'P2',
    principle: 'Impeccable Color Craft — Tinted Neutrals',
    description:
      'Pure #000 / #000000 background or text creates harsh glare vs. tinted neutrals.',
    remediation:
      'Use a subtly tinted deep ink/surface neutral (e.g. #0d1117 or #111315).',
  },
]

const RULE_BY_ID = new Map<string, RuleMeta>(ALL_RULES.map((r) => [r.ruleId, r]))

const DIV_CLICK_RE = /<(?:div|span)\b[^>]*\bonClick\s*=/i
const OUTLINE_NONE_RE = /outline\s*:\s*(?:none|0)\b|outline-none\b/i
const HOVER_ONLY_RE =
  /opacity-0\s+[^"'`]*group-hover:opacity-100|group-hover:opacity-100\s+[^"'`]*opacity-0/
const INPUT_PLACEHOLDER_RE = /<input\b[^>]*\bplaceholder\s*=/i
const DISABLED_BUTTON_RE = /<button\b[^>]*\bdisabled(?:\s*=|\s|>)/i
const GENERIC_CTA_RE =
  /<button\b[^>]*>\s*(?:OK|Submit|Yes|Confirm|Click\s+here)\s*<\/button>/i
const BLAMING_ERROR_RE =
  /["'](?:Invalid\s+input|User\s+error|Something\s+went\s+wrong|Bad\s+request|Operation\s+failed)[.!]*["']/i
const BROWSER_DIALOG_RE = /\b(?:window\.)?(?:alert|confirm|prompt)\s*\(/
const ICON_ONLY_BTN_RE =
  /<button\b(?![^>]*(?:aria-label|aria-labelledby|title)\s*=)[^>]*>\s*(?:<svg\b[\s\S]*?<\/svg>|<[A-Z][A-Za-z0-9]*Icon\b[^>]*\/?>)\s*<\/button>/gi

const SIDE_STRIPE_CSS_RE =
  /border-(?:left|right|inline-start|inline-end)\s*:\s*([2-9]|\d{2,})px\b/i
const SIDE_STRIPE_TW_RE = /\bborder-[lr]-(?:[248]|\[[2-9]\d*px\])\b/
const GRADIENT_TEXT_RE =
  /(?:-webkit-)?background-clip\s*:\s*text\b|\bbg-clip-text\b/i
const PURPLE_GRADIENT_RE =
  /(?:from-(?:purple|violet|indigo)-\d+\s+to-(?:blue|indigo|purple|pink)-\d+)|(?:linear-gradient\([^)]*(?:#6366f1|#8b5cf6|#a855f7)[^)]*(?:#3b82f6|#6366f1|#8b5cf6))/i
const TRANSITION_ALL_RE = /transition\s*:\s*all\b|\btransition-all\b/i
const PURE_BLACK_RE =
  /(?:background(?:-color)?|color)\s*:\s*#000(?:000)?\b|\bbg-black\b/i
const TINY_INPUT_RE =
  /<input\b[^>]*class(?:Name)?=["'][^"']*\btext-(?:xs|sm)\b/

function makeFinding(
  ruleId: string,
  line: number,
  message: string,
  snippet: string,
): Finding {
  const meta = RULE_BY_ID.get(ruleId)!
  return {
    ruleId: meta.ruleId,
    category: meta.category,
    severity: meta.severity,
    principle: meta.principle,
    line,
    message,
    remediation: meta.remediation,
    snippet: snippet.trim().slice(0, 120),
  }
}

function lineNumberAt(content: string, offset: number): number {
  let count = 1
  for (let i = 0; i < offset; i++) {
    if (content.charCodeAt(i) === 10) count++
  }
  return count
}

function isSuppressed(lines: string[], lineIndex: number, ruleId: string): boolean {
  const prevLine = lineIndex > 0 ? lines[lineIndex - 1] : ''
  return (
    prevLine.includes('everyday-disable-next-line') &&
    prevLine.includes(ruleId)
  )
}

/**
 * Runs all 16 deterministic rules (9 Don Norman + 7 Impeccable visual craft)
 * against a JSX/TSX/HTML/CSS snippet, mirroring scripts/detect.py.
 */
export function scanSnippet(content: string): Finding[] {
  const lines = content.split('\n')
  const findings: Finding[] = []

  const hasFocusVisible =
    content.includes(':focus-visible') || content.includes('focus-visible:')
  const hasLabelTag = content.toLowerCase().includes('<label')

  lines.forEach((line, idx) => {
    const lineNo = idx + 1
    const lower = line.toLowerCase()

    // --- 9 Don Norman Behavioral Rules ---
    if (
      DIV_CLICK_RE.test(line) &&
      !lower.includes('role=') &&
      !isSuppressed(lines, idx, 'norman-div-click-no-role')
    ) {
      findings.push(
        makeFinding(
          'norman-div-click-no-role',
          lineNo,
          'Clickable <div>/<span> breaks keyboard and screen-reader affordance.',
          line,
        ),
      )
    }

    if (
      HOVER_ONLY_RE.test(line) &&
      !line.includes('focus-within:opacity-100') &&
      !isSuppressed(lines, idx, 'norman-hover-only-action')
    ) {
      findings.push(
        makeFinding(
          'norman-hover-only-action',
          lineNo,
          'Hover-only control hides signifiers on touch and keyboard.',
          line,
        ),
      )
    }

    if (
      INPUT_PLACEHOLDER_RE.test(line) &&
      !lower.includes('aria-label=') &&
      !lower.includes('aria-labelledby=') &&
      !(hasLabelTag && lower.includes('id=')) &&
      !isSuppressed(lines, idx, 'norman-placeholder-only-label')
    ) {
      findings.push(
        makeFinding(
          'norman-placeholder-only-label',
          lineNo,
          'Input relies on placeholder without <label> or aria-label (signifier vanishes on type).',
          line,
        ),
      )
    }

    if (
      DISABLED_BUTTON_RE.test(line) &&
      !lower.includes('aria-describedby=') &&
      !lower.includes('title=') &&
      !isSuppressed(lines, idx, 'norman-disabled-no-reason')
    ) {
      findings.push(
        makeFinding(
          'norman-disabled-no-reason',
          lineNo,
          'Disabled <button> lacks aria-describedby or title explaining why.',
          line,
        ),
      )
    }

    if (
      GENERIC_CTA_RE.test(line) &&
      !isSuppressed(lines, idx, 'norman-generic-cta')
    ) {
      findings.push(
        makeFinding(
          'norman-generic-cta',
          lineNo,
          'Generic button label gives zero feedforward on what will happen.',
          line,
        ),
      )
    }

    if (
      BLAMING_ERROR_RE.test(line) &&
      !isSuppressed(lines, idx, 'norman-blaming-error')
    ) {
      findings.push(
        makeFinding(
          'norman-blaming-error',
          lineNo,
          'Vague or blaming error copy violates collaborative error recovery.',
          line,
        ),
      )
    }

    if (
      BROWSER_DIALOG_RE.test(line) &&
      !isSuppressed(lines, idx, 'norman-blocking-browser-dialog')
    ) {
      findings.push(
        makeFinding(
          'norman-blocking-browser-dialog',
          lineNo,
          'Native alert()/confirm()/prompt() interrupts flow and trains dismissal.',
          line,
        ),
      )
    }

    if (OUTLINE_NONE_RE.test(line)) {
      const hasInlineRing =
        line.includes('focus-visible:ring') ||
        line.includes('focus-visible:outline')
      if (
        !hasInlineRing &&
        !hasFocusVisible &&
        !isSuppressed(lines, idx, 'norman-outline-none')
      ) {
        findings.push(
          makeFinding(
            'norman-outline-none',
            lineNo,
            'Focus outline removed with no visible :focus-visible replacement.',
            line,
          ),
        )
      }
    }

    // --- 7 Impeccable Visual Craft & Anti-Slop Rules ---
    if (
      (SIDE_STRIPE_CSS_RE.test(line) || SIDE_STRIPE_TW_RE.test(line)) &&
      !isSuppressed(lines, idx, 'craft-side-stripe-border')
    ) {
      findings.push(
        makeFinding(
          'craft-side-stripe-border',
          lineNo,
          'Thick side-stripe border (>1px) detected — classic AI-slop card/alert tell.',
          line,
        ),
      )
    }

    if (
      GRADIENT_TEXT_RE.test(line) &&
      !isSuppressed(lines, idx, 'craft-gradient-text')
    ) {
      findings.push(
        makeFinding(
          'craft-gradient-text',
          lineNo,
          'Gradient text (background-clip: text) hurts legibility and feels templated.',
          line,
        ),
      )
    }

    if (
      PURPLE_GRADIENT_RE.test(line) &&
      !isSuppressed(lines, idx, 'craft-purple-blue-gradient')
    ) {
      findings.push(
        makeFinding(
          'craft-purple-blue-gradient',
          lineNo,
          'Purple-to-blue default AI-slop gradient detected.',
          line,
        ),
      )
    }

    if (
      TRANSITION_ALL_RE.test(line) &&
      !isSuppressed(lines, idx, 'craft-transition-all')
    ) {
      findings.push(
        makeFinding(
          'craft-transition-all',
          lineNo,
          'transition: all animates layout properties unpredictably.',
          line,
        ),
      )
    }

    if (
      PURE_BLACK_RE.test(line) &&
      !isSuppressed(lines, idx, 'craft-pure-black-background')
    ) {
      findings.push(
        makeFinding(
          'craft-pure-black-background',
          lineNo,
          'Pure #000 black detected; prefer softly tinted deep neutrals.',
          line,
        ),
      )
    }

    if (
      TINY_INPUT_RE.test(line) &&
      !isSuppressed(lines, idx, 'craft-tiny-mobile-input')
    ) {
      findings.push(
        makeFinding(
          'craft-tiny-mobile-input',
          lineNo,
          'Input text smaller than 16px triggers iOS Safari auto-zoom.',
          line,
        ),
      )
    }
  })

  // Multi-line icon-only button check
  ICON_ONLY_BTN_RE.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = ICON_ONLY_BTN_RE.exec(content)) !== null) {
    const lineNo = lineNumberAt(content, match.index)
    if (!isSuppressed(lines, lineNo - 1, 'norman-icon-only-no-label')) {
      findings.push(
        makeFinding(
          'norman-icon-only-no-label',
          lineNo,
          'Icon-only <button> lacks label or aria-label (mystery-meat signifier).',
          lines[lineNo - 1] ?? '',
        ),
      )
    }
  }

  // @keyframes without prefers-reduced-motion
  if (
    content.includes('@keyframes') &&
    !content.includes('prefers-reduced-motion')
  ) {
    const kfIdx = lines.findIndex((l) => l.includes('@keyframes'))
    if (
      kfIdx >= 0 &&
      !isSuppressed(lines, kfIdx, 'craft-missing-reduced-motion')
    ) {
      findings.push(
        makeFinding(
          'craft-missing-reduced-motion',
          kfIdx + 1,
          '@keyframes animation defined without prefers-reduced-motion support.',
          lines[kfIdx] ?? '',
        ),
      )
    }
  }

  const order: Record<RuleSeverity, number> = { P0: 0, P1: 1, P2: 2 }
  return findings.sort((a, b) => order[a.severity] - order[b.severity] || a.line - b.line)
}

export const DETECTOR_PRESETS: DetectorPreset[] = [
  {
    id: 'norman-invoice',
    title: 'Beautiful Norman Door (Invoice Card)',
    subtitle: 'Hover-only delete, mystery icon, blaming error, side-stripe slop',
    filename: 'InvoiceCard.tsx',
    skillsApplied: ['/signify', '/clarify', '/craft'],
    beforeCode: `export function InvoiceCard({ onDelete, error }) {
  const errMsg = error ? "Invalid input" : null
  return (
    <div className="group border-l-4 border-purple-500 bg-gradient-to-r from-purple-600 to-blue-600 p-4">
      <div onClick={onDelete} className="opacity-0 group-hover:opacity-100 transition-all">
        <button className="outline-none"><TrashIcon /></button>
      </div>
      <input placeholder="PO Number" className="text-xs px-2 py-1" />
      <button disabled>Submit</button>
    </div>
  )
}`,
    afterCode: `export function InvoiceCard({ onArchive, error, poNumber }) {
  const errMsg = error
    ? "PO number must start with PO- followed by 4 digits. Your draft is saved."
    : null
  return (
    <section className="rounded-xl border border-zinc-200 bg-zinc-50 p-5">
      <div className="flex items-center justify-between">
        <label htmlFor="po-number" className="text-sm font-medium text-zinc-900">
          Purchase Order Number
        </label>
        <button
          type="button"
          onClick={onArchive}
          aria-label="Archive October invoice"
          className="rounded-lg px-2.5 py-1.5 text-sm text-zinc-700 transition-colors focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Archive invoice
        </button>
      </div>
      <input
        id="po-number"
        placeholder="e.g. PO-4821"
        className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-base focus-visible:ring-2 focus-visible:ring-blue-600"
      />
      <p id="approve-hint" className="mt-1 text-xs text-zinc-600">
        {errMsg ?? "Enter a PO number above to enable invoice approval."}
      </p>
      <button
        type="button"
        disabled={!poNumber}
        aria-describedby="approve-hint"
        className="mt-3 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        Approve October invoice
      </button>
    </section>
  )
}`,
  },
  {
    id: 'ai-slop-hero',
    title: 'AI-Slop Hero & Form Ergonomics',
    subtitle: 'Gradient text, #000 glare, tiny input, missing reduced-motion',
    filename: 'SignupHero.tsx',
    skillsApplied: ['/typeset', '/colorize', '/harden'],
    beforeCode: `/* @keyframes floatIn { from { transform: translateY(16px); } to { transform: none; } } */
export function SignupHero() {
  return (
    <section className="bg-black p-8 text-white">
      <h1 className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
        Supercharge Your AI Workflow
      </h1>
      <input placeholder="Work email" className="text-sm outline-none" />
      <button className="transition-all">Click here</button>
    </section>
  )
}`,
    afterCode: `/* @media (prefers-reduced-motion: reduce) { .hero-reveal { animation: none; } } */
export function SignupHero() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-[#0d1117] p-8 text-slate-100">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-50">
        Ship interfaces people understand on the first try
      </h1>
      <div className="mt-5">
        <label htmlFor="work-email" className="block text-sm font-medium text-slate-200">
          Work email
        </label>
        <input
          id="work-email"
          type="email"
          placeholder="you@company.com"
          className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-base text-slate-50 focus-visible:ring-2 focus-visible:ring-blue-400"
        />
      </div>
      <button
        type="button"
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        Start 14-day workspace trial
      </button>
    </section>
  )
}`,
  },
  {
    id: 'destructive-pipeline',
    title: 'Destructive Pipeline Controls',
    subtitle: 'Habituated window.confirm(), generic OK, blaming failure copy',
    filename: 'PipelineActions.tsx',
    skillsApplied: ['/error-proof', '/constrain', '/feedback'],
    beforeCode: `export function PipelineActions({ deletePipeline }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure?")) {
      deletePipeline().catch(() => alert("Something went wrong"))
    }
  }
  return (
    <div className="flex gap-2">
      <button onClick={handleDelete}>OK</button>
      <div onClick={handleDelete}>Delete</div>
    </div>
  )
}`,
    afterCode: `export function PipelineActions({ onArchiveWithUndo, onOpenPurgeLockout }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onArchiveWithUndo}
        className="rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        Pause pipeline (Undo available)
      </button>
      <button
        type="button"
        onClick={onOpenPurgeLockout}
        className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-600"
      >
        Review permanent deletion…
      </button>
    </div>
  )
}`,
  },
]
