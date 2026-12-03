'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  CheckIcon,
  Code2Icon,
  CopyIcon,
  ExternalLinkIcon,
  GithubIcon,
  LayersIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TerminalIcon,
  Wand2Icon,
  XIcon,
} from 'lucide-react'
import {
  ALL_27_SKILLS,
  INSTALL_COMMANDS,
  SKILL_GROUPS,
  SYMPTOM_CHAINS,
  type SkillGroupId,
} from '@/lib/everyday-impeccable/catalog'
import {
  ALL_RULES,
  DETECTOR_PRESETS,
  scanSnippet,
  type RuleSeverity,
} from '@/lib/everyday-impeccable/detector'
import { BeforeAfterDemos } from './BeforeAfterDemos'

type LabTab = 'demos' | 'detector' | 'skills'

const SEVERITY_BADGE: Record<RuleSeverity, string> = {
  P0: 'bg-red-100 text-red-800 ring-1 ring-red-200 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-800/60',
  P1: 'bg-amber-100 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/60',
  P2: 'bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700',
}

function DetectorPlayground() {
  const [presetId, setPresetId] = useState(DETECTOR_PRESETS[0].id)
  const [code, setCode] = useState(DETECTOR_PRESETS[0].beforeCode)
  const [fixedMode, setFixedMode] = useState(false)

  const activePreset =
    DETECTOR_PRESETS.find((p) => p.id === presetId) ?? DETECTOR_PRESETS[0]

  const findings = useMemo(() => scanSnippet(code), [code])
  const normanCount = findings.filter((f) => f.category === 'norman').length
  const craftCount = findings.filter((f) => f.category === 'craft').length

  const selectPreset = (id: string) => {
    const next = DETECTOR_PRESETS.find((p) => p.id === id) ?? DETECTOR_PRESETS[0]
    setPresetId(next.id)
    setCode(next.beforeCode)
    setFixedMode(false)
  }

  const toggleFix = () => {
    if (fixedMode) {
      setCode(activePreset.beforeCode)
      setFixedMode(false)
    } else {
      setCode(activePreset.afterCode)
      setFixedMode(true)
    }
  }

  return (
    <div className="space-y-4">
      {/* Preset Picker + Apply Fix CTA */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {DETECTOR_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPreset(p.id)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
                presetId === p.id
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              {p.filename}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleFix}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
            fixedMode
              ? 'border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <Wand2Icon className="h-3.5 w-3.5" />
          {fixedMode
            ? 'Reset to Before code'
            : `Apply ${activePreset.skillsApplied.join(' ')} fix`}
        </button>
      </div>

      {/* Live Split Editor + Diagnostic Feed */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <Code2Icon className="h-3.5 w-3.5 text-zinc-500" />
              <label
                htmlFor="detector-code-editor"
                className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200"
              >
                {activePreset.filename} — paste or edit JSX / CSS live
              </label>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              scripts/detect.py (16 rules)
            </span>
          </div>
          <textarea
            id="detector-code-editor"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setFixedMode(false)
            }}
            spellCheck={false}
            rows={15}
            className="w-full flex-1 resize-none rounded-b-xl bg-[#0d1117] p-3.5 font-mono text-xs leading-relaxed text-slate-100 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          />
        </div>

        <div className="flex flex-col rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-3.5 py-2.5 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              {findings.length === 0 ? (
                <ShieldCheckIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangleIcon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              )}
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {findings.length === 0
                  ? 'Exit 0 · Clean (0 Norman Doors · 0 AI-Slop tells)'
                  : `Exit 2 · ${findings.length} violation${findings.length === 1 ? '' : 's'} detected`}
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px]">
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                Norman: {normanCount}/9
              </span>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                Craft: {craftCount}/7
              </span>
            </div>
          </div>

          <div className="max-h-[340px] flex-1 space-y-2 overflow-y-auto p-3">
            {findings.length === 0 ? (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-6 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
                <CheckCircle2Icon className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                <div className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Zero Norman Doors &amp; Zero AI-Slop Tells
                </div>
                <p className="mt-1 max-w-sm text-xs text-zinc-600 dark:text-zinc-400">
                  Passes all 9 Don Norman behavioral rules and all 7 Impeccable visual craft rules. Try introducing{' '}
                  <code className="font-mono text-zinc-800 dark:text-zinc-200">
                    &lt;button&gt;OK&lt;/button&gt;
                  </code>{' '}
                  or{' '}
                  <code className="font-mono text-zinc-800 dark:text-zinc-200">
                    bg-clip-text
                  </code>{' '}
                  in the editor to watch it catch it live.
                </p>
              </div>
            ) : (
              findings.map((f, idx) => (
                <div
                  key={`${f.ruleId}-${f.line}-${idx}`}
                  className="rounded-lg border border-zinc-200/90 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${SEVERITY_BADGE[f.severity]}`}
                      >
                        {f.severity}
                      </span>
                      <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {f.ruleId}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">
                      Line {f.line} · {f.category === 'norman' ? 'DOET' : 'Craft'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-700 dark:text-zinc-300">
                    {f.message}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <strong className="font-medium text-zinc-700 dark:text-zinc-300">
                      Fix:
                    </strong>{' '}
                    {f.remediation}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Compact 16-Rule Coverage Reference */}
      <details className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
        <summary className="cursor-pointer text-xs font-semibold text-zinc-800 dark:text-zinc-200">
          Inspect all 16 deterministic rules (9 Don Norman + 7 Impeccable Craft)
        </summary>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ALL_RULES.map((r) => (
            <div
              key={r.ruleId}
              className="rounded-lg border border-zinc-200/70 bg-zinc-50/60 p-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                  {r.ruleId}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${SEVERITY_BADGE[r.severity]}`}
                >
                  {r.severity}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-zinc-600 dark:text-zinc-400">
                {r.description}
              </p>
            </div>
          ))}
        </div>
      </details>
    </div>
  )
}

function SkillsAndInstallTab() {
  const [groupFilter, setGroupFilter] = useState<'all' | SkillGroupId>('all')
  const [query, setQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_27_SKILLS.filter((s) => {
      if (groupFilter !== 'all' && s.group !== groupFilter) return false
      if (!q) return true
      return (
        s.command.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.badge.toLowerCase().includes(q)
      )
    })
  }, [groupFilter, query])

  const copyCommand = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000)
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <div className="space-y-5">
      {/* Symptom -> Skill Chain Recommender */}
      <div>
        <h4 className="mb-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          Real-World Workflows (Symptom → Skill Chain)
        </h4>
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {SYMPTOM_CHAINS.map((wf) => (
            <div
              key={wf.id}
              className="rounded-xl border border-zinc-200/90 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                “{wf.symptom}”
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {wf.chain.map((cmd, idx) => (
                  <span key={cmd} className="inline-flex items-center gap-1">
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 ring-1 ring-blue-200/60 dark:bg-blue-950/40 dark:text-blue-300 dark:ring-blue-800/50">
                      {cmd}
                    </span>
                    {idx < wf.chain.length - 1 && (
                      <ArrowRightIcon className="h-3 w-3 text-zinc-400" />
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                {wf.outcome}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable 27-Skill Explorer */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setGroupFilter('all')}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                groupFilter === 'all'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              All 27
            </button>
            {SKILL_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupFilter(g.id)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  groupFilter === g.id
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {g.title} ({g.count})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-56">
            <label htmlFor="skill-search" className="sr-only">
              Filter 27 skills
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              id="skill-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. undo, map)…"
              className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pr-3 pl-8 text-base sm:text-xs text-zinc-900 placeholder:text-zinc-400 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30 focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((s) => (
            <div
              key={s.id}
              className="rounded-xl border border-zinc-200/80 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                  {s.command}
                </span>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  {s.badge}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {s.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 1-Click Install Snippets */}
      <div>
        <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          <TerminalIcon className="h-3.5 w-3.5" />
          Install for Claude Code, Cursor &amp; Codex
        </h4>
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
          {INSTALL_COMMANDS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#0d1117] p-3 text-slate-100 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-300">
                  {item.label}
                </span>
                <button
                  type="button"
                  onClick={() => void copyCommand(item.id, item.command)}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none"
                >
                  {copiedId === item.id ? (
                    <>
                      <CheckIcon className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-200">
                {item.command}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function EverydayImpeccableLab({
  compactHeader = false,
  initialTab = 'demos',
}: {
  compactHeader?: boolean
  initialTab?: LabTab
}) {
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab)

  return (
    <div className="space-y-4">
      {/* Clean Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-700 ring-1 ring-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700">
              Apache 2.0 · Open Source
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Claude Code · Cursor · Codex
            </span>
          </div>
          <h2
            className={`mt-1.5 font-bold tracking-tight text-zinc-900 dark:text-zinc-50 ${
              compactHeader ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            everyday-impeccable
          </h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
            Impeccable visual craft fused with Don Norman’s{' '}
            <em>The Design of Everyday Things</em> —{' '}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              27 design skills
            </strong>
            ,{' '}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              8 psychology &amp; craft manuals
            </strong>
            , and a deterministic{' '}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              16-rule Norman-Door + AI-Slop detector
            </strong>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://github.com/KabeerThockchom/everyday-impeccable"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            View on GitHub
            <ExternalLinkIcon className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Three Levels of Processing Strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {[
          {
            level: '1. Visceral',
            desc: 'First-glance calm, typography, 60-30-10 tinted neutrals & zero AI-slop tells.',
          },
          {
            level: '2. Behavioral',
            desc: 'Signifiers, natural mapping, constraints, <100 ms feedback & Undo over confirm().',
          },
          {
            level: '3. Reflective',
            desc: 'Coherent System Image, earned mastery moments & honest non-blaming trust.',
          },
        ].map((item) => (
          <div
            key={item.level}
            className="rounded-xl border border-zinc-200/80 bg-zinc-50/75 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/55"
          >
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {item.level}
            </div>
            <p className="mt-0.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Primary Lab Tabs */}
      <div
        role="tablist"
        aria-label="everyday-impeccable interactive sections"
        className="flex flex-wrap gap-1.5 border-b border-zinc-200 pb-2.5 dark:border-zinc-800"
      >
        {(
          [
            {
              id: 'demos',
              label: 'Live Before / After (4 Demos)',
              icon: <LayersIcon className="h-3.5 w-3.5" />,
            },
            {
              id: 'detector',
              label: 'Live 16-Rule Detector',
              icon: <ShieldCheckIcon className="h-3.5 w-3.5" />,
            },
            {
              id: 'skills',
              label: '27 Skills & Install',
              icon: <BookOpenIcon className="h-3.5 w-3.5" />,
            },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
                active
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Active Tab Content */}
      {activeTab === 'demos' && <BeforeAfterDemos />}
      {activeTab === 'detector' && <DetectorPlayground />}
      {activeTab === 'skills' && <SkillsAndInstallTab />}
    </div>
  )
}

/**
 * Full-screen accessible modal overlay so visitors can launch the interactive
 * Before/After & 16-Rule Detector Lab from either the Projects tab or /world.
 */
export function EverydayImpeccableModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="everyday-impeccable Interactive Lab"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/90 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
            <SparklesIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            Interactive Showcase · Don Norman + Impeccable Craft
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/everyday-impeccable"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-blue-400"
            >
              Full Page
              <ExternalLinkIcon className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close interactive showcase"
              className="rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <XIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <EverydayImpeccableLab compactHeader />
        </div>
      </div>
    </div>
  )
}

/**
 * Compact interactive Before/After preview embedded directly inside the
 * everyday-impeccable project card on the Projects tab.
 */
export function EverydayImpeccableCardPreview({
  onOpenLab,
}: {
  onOpenLab: () => void
}) {
  const [upgraded, setUpgraded] = useState(true)

  return (
    <div className="flex aspect-video w-full flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/90">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
          {upgraded ? 'AFTER · /signify + /craft' : 'BEFORE · NORMAN DOOR'}
        </span>
        <div className="flex rounded-md bg-zinc-200/80 p-0.5 dark:bg-zinc-800">
          <button
            type="button"
            onClick={() => setUpgraded(false)}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
              !upgraded
                ? 'bg-white text-red-700 shadow-2xs dark:bg-zinc-950 dark:text-red-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setUpgraded(true)}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
              upgraded
                ? 'bg-white text-emerald-700 shadow-2xs dark:bg-zinc-950 dark:text-emerald-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            After
          </button>
        </div>
      </div>

      {/* Mini Live UI Comparison */}
      {upgraded ? (
        <div className="my-1.5 rounded-lg border border-zinc-200 bg-white p-2.5 shadow-2xs dark:border-zinc-700 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
              October Invoice · $14,200
            </span>
            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              0 issues
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
              PO format preserved · Undo ready
            </span>
            <span className="rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
              Approve invoice
            </span>
          </div>
        </div>
      ) : (
        <div
          className="my-1.5 rounded-lg p-2.5 text-white"
          style={{
            borderLeft: '3px solid #c084fc',
            background: 'linear-gradient(110deg, #4f46e5, #7c3aed)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold">Invoice #10</span>
            <span className="rounded bg-red-500/40 px-1.5 py-0.5 font-mono text-[9px] font-bold text-red-100">
              7 violations
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-[10px] text-red-200">“Invalid input.”</span>
            <span className="rounded bg-white/30 px-2 py-0.5 text-[10px] font-semibold text-white/70">
              Submit
            </span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
          {upgraded ? 'Norman 27/28 · Craft clean' : 'Norman 9/28 · AI Slop'}
        </span>
        <button
          type="button"
          onClick={onOpenLab}
          className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          Try 4 Live Demos
          <ArrowRightIcon className="h-3 w-3" />
        </button>
      </div>
    </div>
  )
}
