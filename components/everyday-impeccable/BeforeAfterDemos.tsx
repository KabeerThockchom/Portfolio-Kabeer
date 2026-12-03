'use client'

import { useEffect, useState } from 'react'
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  DownloadIcon,
  LayersIcon,
  RotateCcwIcon,
  ShieldAlertIcon,
  SlidersHorizontalIcon,
  Trash2Icon,
  Undo2Icon,
} from 'lucide-react'

type ViewMode = 'before' | 'after' | 'split'

type ScenarioMeta = {
  id: 'invoice' | 'stove' | 'undo' | 'form'
  label: string
  shortTitle: string
  skills: string[]
  beforeScore: string
  afterScore: string
  beforeViolations: number
  afterViolations: number
  tryThis: string
  whatChanged: string[]
}

const SCENARIOS: ScenarioMeta[] = [
  {
    id: 'invoice',
    label: '01 · Norman Door',
    shortTitle: 'Billing Invoice Card',
    skills: ['/signify', '/clarify', '/craft'],
    beforeScore: '9 / 28',
    afterScore: '27 / 28',
    beforeViolations: 7,
    afterViolations: 0,
    tryThis:
      'Click the unlabeled icons, enter a bad PO, or try clicking the silent disabled "Submit" button — then flip to After.',
    whatChanged: [
      'Replaced purple-blue AI-slop gradient + 4px left stripe with calm tinted neutral surface',
      'Exposed hover-only trash icon as a visible "Archive invoice" action with clear focus ring',
      'Explained why "Approve invoice" is disabled inline via aria-describedby',
      'Turned blaming "Invalid input." into calm recovery copy that keeps your text intact',
    ],
  },
  {
    id: 'stove',
    label: '02 · Stove-Burner Mapping',
    shortTitle: 'Analytics Dashboard Controls',
    skills: ['/map', '/distill', '/layout'],
    beforeScore: '11 / 28',
    afterScore: '28 / 28',
    beforeViolations: 4,
    afterViolations: 0,
    tryThis:
      'Click the detached toolbar controls in Before and guess which metric changes — then switch to After for spatial mapping.',
    whatChanged: [
      'Solved the "stove burner problem": controls now sit directly inside the metric card they govern',
      'Cut 9 competing Featuritis toggles down to <=4 clear timeframe choices per card',
      'Applied tabular-nums so figures align vertically and never jitter when switching ranges',
      'Immediate <100ms visual feedback on the exact card you interacted with',
    ],
  },
  {
    id: 'undo',
    label: '03 · Error-Proofing & Undo',
    shortTitle: 'Destructive Pipeline Actions',
    skills: ['/error-proof', '/constrain', '/feedback'],
    beforeScore: '8 / 28',
    afterScore: '27 / 28',
    beforeViolations: 5,
    afterViolations: 0,
    tryThis:
      'Click Delete in Before (habituated "Are you sure?" modal, zero undo) vs. Pause or Purge in After (live 5s Undo toast + blast-radius lockout).',
    whatChanged: [
      'Separated destructive action from routine controls to stop description-similarity slips',
      'Replaced blocking "Are you sure?" dialog with instant reversible Pause + 5-second live Undo toast',
      'Protected irreversible purge behind a calm contextual lockout naming the exact blast radius',
      'Every button states verb + concrete object ("Pause pricing_pipeline", not "OK")',
    ],
  },
  {
    id: 'form',
    label: '04 · Anti-Slop & Ergonomics',
    shortTitle: 'Hero & Touch-Safe Form',
    skills: ['/typeset', '/colorize', '/harden'],
    beforeScore: '10 / 28',
    afterScore: '27 / 28',
    beforeViolations: 6,
    afterViolations: 0,
    tryThis:
      'Start typing in the Before input and watch the placeholder label vanish — then compare persistent labels & calm ink in After.',
    whatChanged: [
      'Replaced decorative gradient text & pure #000 glare with high-contrast solid ink on tinted slate',
      'Paired every input with a persistent <label htmlFor> so context never vanishes while typing',
      'Raised input font size to 16px (text-base) to prevent iOS Safari auto-zoom',
      'Swapped generic "Click here" for specific feedforward copy ("Start 14-day workspace trial")',
    ],
  },
]

/* =========================================================================
   SCENARIO 1: BILLING INVOICE CARD (Beautiful Norman Door -> Impeccable)
   ========================================================================= */
function InvoiceBefore() {
  const [po, setPo] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [deleted, setDeleted] = useState(false)

  if (deleted) {
    return (
      <div className="rounded-lg bg-zinc-900 p-4 text-xs text-zinc-400">
        Row removed. (No undo available.)
        <button
          type="button"
          onClick={() => setDeleted(false)}
          className="ml-2 underline text-zinc-200"
        >
          Reset demo
        </button>
      </div>
    )
  }

  return (
    <div
      className="group relative rounded-xl p-4 text-white shadow-md"
      style={{
        borderLeft: '4px solid #c084fc',
        background: 'linear-gradient(110deg, #4f46e5 0%, #7c3aed 55%, #2563eb 100%)',
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] tracking-widest uppercase text-indigo-200">
            INV-2026-10
          </span>
          <h4 className="text-base font-bold">October Platform Invoice</h4>
          <p className="text-xs text-indigo-100/80">$14,200.00 · Due in 5 days</p>
        </div>

        {/* Deliberate Norman Door: hover-only mystery icon buttons */}
        <div className="flex items-center gap-1 opacity-20 transition-opacity duration-200 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => setMsg('Mystery icon #1 clicked — wait, did that download or sync?')}
            className="rounded p-1.5 hover:bg-white/15"
            style={{ outline: 'none' }}
          >
            <DownloadIcon className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleted(true)}
            className="rounded p-1.5 hover:bg-white/15"
            style={{ outline: 'none' }}
          >
            <Trash2Icon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <input
          type="text"
          value={po}
          onChange={(e) => setPo(e.target.value)}
          placeholder="PO Number"
          className="w-full rounded bg-white/15 px-2.5 py-1.5 text-xs text-white placeholder:text-indigo-200/80"
          style={{ outline: 'none' }}
        />
        {msg && (
          <p className="rounded bg-red-500/30 px-2.5 py-1.5 text-xs text-red-100">
            {msg}
          </p>
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!po.trim()}
            onClick={() => {
              if (!/^PO-\d{4}$/i.test(po.trim())) {
                setPo('')
                setMsg('Invalid input.')
              } else {
                setMsg('Done.')
              }
            }}
            className="rounded bg-white/90 px-3 py-1.5 text-xs font-semibold text-indigo-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit
          </button>
          <span className="text-[11px] text-indigo-200/75">
            (Hover card to find hidden icons)
          </span>
        </div>
      </div>
    </div>
  )
}

function InvoiceAfter() {
  const [po, setPo] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'approved' | 'archived'>('idle')

  const valid = /^PO-\d{4}$/i.test(po.trim())

  if (status === 'archived') {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="text-xs text-zinc-700 dark:text-zinc-300">
          <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
            October invoice archived.
          </strong>{' '}
          No funds were charged.
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
        >
          <Undo2Icon className="h-3.5 w-3.5" />
          Undo archive
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-xs dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              INV-2026-10
            </span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800/60">
              Due in 5 days
            </span>
          </div>
          <h4 className="mt-1 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            October Platform Invoice
          </h4>
          <p className="font-mono text-sm font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
            $14,200.00
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            PDF
          </button>
          <button
            type="button"
            onClick={() => setStatus('archived')}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Trash2Icon className="h-3.5 w-3.5" />
            Archive
          </button>
        </div>
      </div>

      <div className="mt-3.5 space-y-2">
        <div>
          <label
            htmlFor="demo-po-after"
            className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Purchase Order Number
          </label>
          <input
            id="demo-po-after"
            type="text"
            value={po}
            onChange={(e) => {
              setPo(e.target.value)
              if (status !== 'idle') setStatus('idle')
            }}
            placeholder="e.g. PO-4821"
            aria-describedby="demo-po-helper"
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        {status === 'error' ? (
          <div
            id="demo-po-helper"
            role="alert"
            className="flex items-start justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-2 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <span className="flex items-start gap-1.5">
              <AlertCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Your entry <strong>“{po}”</strong> was kept — use format{' '}
                <code className="font-mono font-semibold">PO-4821</code>.
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                setPo('PO-4821')
                setStatus('idle')
              }}
              className="shrink-0 font-semibold text-blue-700 underline dark:text-blue-300"
            >
              Fill sample
            </button>
          </div>
        ) : status === 'approved' ? (
          <div
            role="status"
            className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200"
          >
            <CheckCircle2Icon className="h-3.5 w-3.5 shrink-0" />
            Approved October invoice with {po.toUpperCase()} — receipt emailed.
          </div>
        ) : (
          <p
            id="demo-po-helper"
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            {po.trim()
              ? 'Format looks ready — click Approve to confirm.'
              : 'Enter a PO number (e.g. PO-4821) above to enable approval.'}
          </p>
        )}

        <div className="pt-0.5">
          <button
            type="button"
            disabled={!po.trim()}
            aria-describedby="demo-po-helper"
            onClick={() => setStatus(valid ? 'approved' : 'error')}
            className="rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500"
          >
            Approve October invoice ($14,200)
          </button>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   SCENARIO 2: STOVE-BURNER DASHBOARD MAPPING
   ========================================================================= */
const REV_DATA = {
  '7d': { value: '$48,920', delta: '+6.4%', bars: [42, 55, 48, 66, 72, 64, 84] },
  '30d': { value: '$194,310', delta: '+14.2%', bars: [52, 61, 59, 70, 76, 82, 91] },
  '90d': { value: '$541,800', delta: '+28.9%', bars: [38, 49, 62, 68, 79, 86, 95] },
} as const

const LAT_DATA = {
  '7d': { value: '84 ms', delta: '-11%', bars: [78, 70, 65, 60, 58, 52, 48] },
  '30d': { value: '96 ms', delta: '-18%', bars: [86, 80, 74, 70, 62, 58, 54] },
  '90d': { value: '112 ms', delta: '-31%', bars: [95, 88, 82, 76, 68, 60, 52] },
} as const

type RangeKey = keyof typeof REV_DATA

function StoveBefore() {
  const [revRange, setRevRange] = useState<RangeKey>('7d')
  const [latRange, setLatRange] = useState<RangeKey>('7d')
  const [noiseCount, setNoiseCount] = useState(0)

  return (
    <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/70">
      {/* Detached cluttered toolbar: classic stove-burner problem */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-zinc-200 bg-white p-2 text-[11px] dark:border-zinc-700 dark:bg-zinc-950">
        <SlidersHorizontalIcon className="h-3.5 w-3.5 text-zinc-400" />
        <select
          aria-label="Filter A"
          value={revRange}
          onChange={(e) => setRevRange(e.target.value as RangeKey)}
          className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[11px] dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="7d">Range A: 7d</option>
          <option value="30d">Range A: 30d</option>
          <option value="90d">Range A: 90d</option>
        </select>
        <select
          aria-label="Filter B"
          value={latRange}
          onChange={(e) => setLatRange(e.target.value as RangeKey)}
          className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[11px] dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="7d">Range B: 7d</option>
          <option value="30d">Range B: 30d</option>
          <option value="90d">Range B: 90d</option>
        </select>
        {['Sync', 'Raw', 'CSV', 'Auto', 'Log', 'Compare'].map((btn) => (
          <button
            key={btn}
            type="button"
            onClick={() => setNoiseCount((c) => c + 1)}
            className="rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-500 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400"
          >
            {btn}
          </button>
        ))}
        {noiseCount > 0 && (
          <span className="text-[10px] text-amber-600">
            ({noiseCount} toolbar clicks — unclear effect)
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-[11px] text-zinc-500">Metric #1</div>
          <div className="mt-0.5 text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {REV_DATA[revRange].value}
          </div>
          <div className="mt-2 flex h-10 items-end gap-1">
            {REV_DATA[revRange].bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-zinc-300 dark:bg-zinc-700"
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-[11px] text-zinc-500">Metric #2</div>
          <div className="mt-0.5 text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {LAT_DATA[latRange].value}
          </div>
          <div className="mt-2 flex h-10 items-end gap-1">
            {LAT_DATA[latRange].bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-zinc-300 dark:bg-zinc-700"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StoveAfter() {
  const [revRange, setRevRange] = useState<RangeKey>('30d')
  const [latRange, setLatRange] = useState<RangeKey>('30d')

  const ranges: RangeKey[] = ['7d', '30d', '90d']

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {/* Co-located controls directly on Revenue card */}
      <div className="rounded-xl border border-zinc-200 bg-white p-3.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
            Net Revenue
          </span>
          <div
            role="group"
            aria-label="Net Revenue timeframe"
            className="flex rounded-md bg-zinc-100 p-0.5 dark:bg-zinc-900"
          >
            {ranges.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRevRange(r)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
                  revRange === r
                    ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-mono text-xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
            {REV_DATA[revRange].value}
          </span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {REV_DATA[revRange].delta}
          </span>
        </div>
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {REV_DATA[revRange].bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t bg-blue-600/85 transition-[height] duration-150 dark:bg-blue-500"
            />
          ))}
        </div>
      </div>

      {/* Co-located controls directly on Latency card */}
      <div className="rounded-xl border border-zinc-200 bg-white p-3.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
            P95 Latency
          </span>
          <div
            role="group"
            aria-label="P95 Latency timeframe"
            className="flex rounded-md bg-zinc-100 p-0.5 dark:bg-zinc-900"
          >
            {ranges.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setLatRange(r)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
                  latRange === r
                    ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-mono text-xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
            {LAT_DATA[latRange].value}
          </span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {LAT_DATA[latRange].delta}
          </span>
        </div>
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {LAT_DATA[latRange].bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t bg-zinc-800/80 transition-[height] duration-150 dark:bg-zinc-300/80"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   SCENARIO 3: DESTRUCTIVE ACTION & LIVE 5s UNDO
   ========================================================================= */
function UndoBefore() {
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleted, setDeleted] = useState(false)

  if (deleted) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-xs text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
        <strong>retail_pricing_prod</strong> was permanently dropped. 3 downstream jobs just failed.
        <button
          type="button"
          onClick={() => setDeleted(false)}
          className="ml-2 font-semibold underline"
        >
          Reset demo
        </button>
      </div>
    )
  }

  return (
    <div className="relative rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            retail_pricing_prod
          </div>
          <div className="text-[11px] text-zinc-500">Status: Running</div>
        </div>
        {/* Description-similarity slip trap: identical buttons flush together */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="rounded border border-zinc-300 bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="rounded border border-zinc-300 bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            Delete
          </button>
        </div>
      </div>

      {showConfirm && (
        <div className="mt-3 rounded-lg border border-zinc-300 bg-zinc-100 p-3 shadow-md dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
            Are you sure?
          </p>
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowConfirm(false)}
              className="rounded border border-zinc-300 bg-white px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setShowConfirm(false)
                setDeleted(true)
              }}
              className="rounded bg-blue-600 px-2.5 py-1 text-xs font-medium text-white"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function UndoAfter() {
  const [state, setState] = useState<'running' | 'paused' | 'lockout' | 'purged'>('running')
  const [secondsLeft, setSecondsLeft] = useState(5)

  useEffect(() => {
    if (state !== 'paused') return
    setSecondsLeft(5)
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [state])

  if (state === 'purged') {
    return (
      <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
        <span>
          <strong>retail_pricing_prod</strong> permanently deleted (3 downstream jobs notified).
        </span>
        <button
          type="button"
          onClick={() => setState('running')}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1 font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
        >
          <RotateCcwIcon className="h-3 w-3" />
          Reset demo
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              retail_pricing_prod
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                state === 'paused'
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              }`}
            >
              {state === 'paused' ? 'Paused' : 'Running · 3 downstream jobs'}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Reversible actions run immediately with Undo; irreversible purge requires blast-radius review.
          </p>
        </div>
      </div>

      {/* Spatially separated safe vs. destructive controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
        <button
          type="button"
          onClick={() => setState('paused')}
          className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:bg-zinc-100 dark:text-zinc-900"
        >
          Pause pipeline (reversible)
        </button>

        <button
          type="button"
          onClick={() => setState(state === 'lockout' ? 'running' : 'lockout')}
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          Delete permanently…
        </button>
      </div>

      {/* Live 5-second Undo toast */}
      {state === 'paused' && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-lg bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
        >
          <span>
            Paused <strong className="font-mono">retail_pricing_prod</strong>
            {secondsLeft > 0 ? ` · Undo window ${secondsLeft}s` : ' · Paused cleanly'}
          </span>
          <button
            type="button"
            onClick={() => setState('running')}
            className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 font-semibold text-white transition-colors hover:bg-white/25 dark:bg-zinc-900/15 dark:text-zinc-900"
          >
            <Undo2Icon className="h-3.5 w-3.5" />
            Undo pause
          </button>
        </div>
      )}

      {/* Calm blast-radius lockout for irreversible purge */}
      {state === 'lockout' && (
        <div className="rounded-lg border border-red-200 bg-red-50/70 p-3 dark:border-red-900/60 dark:bg-red-950/30">
          <div className="flex items-start gap-2">
            <ShieldAlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div className="text-xs text-red-900 dark:text-red-200">
              <strong className="font-semibold">Blast-radius check:</strong> Deleting{' '}
              <code className="font-mono">retail_pricing_prod</code> will pause{' '}
              <strong>3 downstream jobs</strong> (Markdown Pricing, Margin Alerts, Daily Forecast).
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setState('running')}
              className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              Keep pipeline
            </button>
            <button
              type="button"
              onClick={() => setState('purged')}
              className="rounded-lg bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
            >
              Delete pipeline + 3 jobs
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* =========================================================================
   SCENARIO 4: AI-SLOP HERO & TOUCH-SAFE FORM
   ========================================================================= */
function FormBefore() {
  const [email, setEmail] = useState('')
  const [team, setTeam] = useState('')
  return (
    <div className="rounded-xl p-4 text-white" style={{ backgroundColor: '#000000' }}>
      <h4
        className="text-lg font-extrabold tracking-tight"
        style={{
          backgroundImage: 'linear-gradient(90deg, #818cf8, #c084fc, #38bdf8)',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        }}
      >
        Supercharge Your Next-Gen AI Workflow
      </h4>
      <p className="mt-1 text-[11px] text-zinc-500">
        Start typing below — notice the field labels disappear completely.
      </p>
      <div className="mt-3 space-y-2">
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email (must be company domain)"
          className="w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500"
          style={{ outline: 'none' }}
        />
        <input
          type="text"
          value={team}
          onChange={(e) => setTeam(e.target.value)}
          placeholder="Monthly active seats (e.g. 25)"
          className="w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500"
          style={{ outline: 'none' }}
        />
        <button
          type="button"
          className="w-full rounded px-3 py-1.5 text-xs font-semibold text-white"
          style={{
            background: 'linear-gradient(90deg, #6366f1, #a855f7)',
          }}
        >
          Click here
        </button>
      </div>
    </div>
  )
}

function FormAfter() {
  const [email, setEmail] = useState('')
  const [seats, setSeats] = useState('25')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div
      className="rounded-xl border border-slate-800 p-4 text-slate-100"
      style={{ backgroundColor: '#0d1117' }}
    >
      <h4 className="text-lg font-semibold tracking-tight text-slate-50">
        Ship interfaces people understand on the first try
      </h4>
      <p className="mt-1 text-xs text-slate-400">
        Persistent labels stay visible while typing, 16px inputs avoid mobile zoom, and solid ink maximizes contrast.
      </p>

      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="trial-email"
            className="block text-xs font-medium text-slate-200"
          >
            Work email
          </label>
          <input
            id="trial-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setSubmitted(false)
            }}
            placeholder="you@company.com"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-base text-slate-50 placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-400/40 focus-visible:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="trial-seats"
            className="block text-xs font-medium text-slate-200"
          >
            Team seats
          </label>
          <input
            id="trial-seats"
            type="number"
            min={1}
            max={500}
            value={seats}
            onChange={(e) => {
              setSeats(e.target.value)
              setSubmitted(false)
            }}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-base tabular-nums text-slate-50 focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-400/40 focus-visible:outline-none"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none"
        >
          Start 14-day workspace trial
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </button>
        {submitted && (
          <span role="status" className="text-xs font-medium text-emerald-400">
            Workspace ready for {seats || '1'} seats.
          </span>
        )}
      </div>
    </div>
  )
}

function renderScenarioPair(id: ScenarioMeta['id']) {
  switch (id) {
    case 'invoice':
      return { before: <InvoiceBefore />, after: <InvoiceAfter /> }
    case 'stove':
      return { before: <StoveBefore />, after: <StoveAfter /> }
    case 'undo':
      return { before: <UndoBefore />, after: <UndoAfter /> }
    case 'form':
      return { before: <FormBefore />, after: <FormAfter /> }
  }
}

export function BeforeAfterDemos() {
  const [activeId, setActiveId] = useState<ScenarioMeta['id']>('invoice')
  const [viewMode, setViewMode] = useState<ViewMode>('split')

  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0]
  const pair = renderScenarioPair(scenario.id)

  return (
    <div className="space-y-4">
      {/* Scenario Selector + Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Before and After Scenarios"
          className="flex flex-wrap gap-1.5"
        >
          {SCENARIOS.map((s) => {
            const active = s.id === scenario.id
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveId(s.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {s.label}
              </button>
            )
          })}
        </div>

        <div
          role="group"
          aria-label="Comparison view mode"
          className="flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {(
            [
              { id: 'before', label: 'Before' },
              { id: 'split', label: 'Compare' },
              { id: 'after', label: 'After' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setViewMode(m.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
                viewMode === m.id
                  ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Context Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {scenario.shortTitle}
            </span>
            {scenario.skills.map((sk) => (
              <span
                key={sk}
                className="rounded-full bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 ring-1 ring-blue-200/60 dark:bg-blue-950/40 dark:text-blue-300 dark:ring-blue-800/50"
              >
                {sk}
              </span>
            ))}
          </div>
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            <strong className="font-medium text-zinc-800 dark:text-zinc-200">
              Try it:
            </strong>{' '}
            {scenario.tryThis}
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <div className="text-right">
            <div className="text-[10px] text-zinc-500 uppercase">
              Norman Score
            </div>
            <div>
              <span className="text-red-600 dark:text-red-400">
                {scenario.beforeScore}
              </span>
              <span className="mx-1 text-zinc-400">→</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {scenario.afterScore}
              </span>
            </div>
          </div>
          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800" />
          <div className="text-right">
            <div className="text-[10px] text-zinc-500 uppercase">
              Detector Issues
            </div>
            <div>
              <span className="text-red-600 dark:text-red-400">
                {scenario.beforeViolations}
              </span>
              <span className="mx-1 text-zinc-400">→</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {scenario.afterViolations}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Interactive Comparison Stage */}
      <div
        className={`grid gap-4 ${
          viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {(viewMode === 'before' || viewMode === 'split') && (
          <div className="flex flex-col rounded-xl border border-red-200/80 bg-red-50/30 p-3.5 dark:border-red-900/40 dark:bg-red-950/15">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-300">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                Before · AI Slop &amp; Norman Doors
              </span>
              <span className="rounded-full bg-red-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                {scenario.beforeViolations} violations
              </span>
            </div>
            <div className="flex-1">{pair.before}</div>
          </div>
        )}

        {(viewMode === 'after' || viewMode === 'split') && (
          <div className="flex flex-col rounded-xl border border-emerald-200/80 bg-emerald-50/30 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/15">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                After · everyday-impeccable
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                0 violations · {scenario.afterScore}
              </span>
            </div>
            <div className="flex-1">{pair.after}</div>
          </div>
        )}
      </div>

      {/* What Improved Breakdown */}
      <div className="rounded-xl border border-zinc-200/80 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          <LayersIcon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          Why this feels calmer and works on the first try
        </div>
        <ul className="grid grid-cols-1 gap-1.5 text-xs text-zinc-600 sm:grid-cols-2 dark:text-zinc-400">
          {scenario.whatChanged.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
