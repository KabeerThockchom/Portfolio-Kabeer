'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AwardIcon,
  BriefcaseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  GithubIcon,
  MapIcon,
  MapPinIcon,
  MessageSquareIcon,
  PlayIcon,
  RadioIcon,
  SendIcon,
  SparklesIcon,
  UserIcon,
  XIcon,
} from 'lucide-react'
import {
  IMPACT_HEADLINE_METRICS,
  PROJECTS,
  RECOGNITION,
  RESUME_PDF_DOWNLOAD,
  WORK_EXPERIENCE,
} from '@/app/data'
import { RichText, WORK_PILL_STYLES } from '@/components/ui/rich-text'
import { PROJECT_BRIEFS, PUBLIC_GITHUB_REPOS } from '@/lib/game/projectBriefs'
import { soundEngine } from '@/lib/game/sound'
import type { DsTab, FeedEvent } from '@/lib/game/types'
import {
  AGENTS_3D,
  BUILDINGS_3D,
  DISTRICTS_3D,
  WORLD_HALF_X,
  WORLD_HALF_Z,
} from '@/lib/game/world3dData'
import type { MiniAgent3DDot, Player3DSnapshot } from './ThreeOverworld'

type ChatMsg = {
  role: 'user' | 'assistant'
  content: string
}

type AgentDexConsoleProps = {
  activeTab: DsTab
  onTabChange: (tab: DsTab) => void
  selectedProjectId: string
  onSelectProject: (projectId: string) => void
  onFastTravel: (x: number, z: number, label: string) => void
  onOpenImpeccableLab: () => void
  player: Player3DSnapshot
  agents: MiniAgent3DDot[]
  feedEvents: FeedEvent[]
  discoveredCount: number
  totalDiscoverables: number
}

const STARTER_PROMPTS = [
  'Tell me about your Databricks FY26 results',
  'How does CODA run 4 coding agents on Databricks Apps?',
  'Walk me through EY Voice at NVIDIA GTC 2025',
  'What is your background and education?',
]

function getEmbedUrl(url: string): string {
  if (url.includes('drive.google.com')) {
    const match =
      url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
      url.match(/id=([a-zA-Z0-9_-]+)/)
    if (match) return `https://drive.google.com/file/d/${match[1]}/preview`
  }
  if (url.includes('loom.com')) {
    const match = url.match(/loom\.com\/share\/([a-zA-Z0-9_-]+)/)
    if (match) return `https://www.loom.com/embed/${match[1]}`
  }
  return url
}

export function AgentDexConsole({
  activeTab,
  onTabChange,
  selectedProjectId,
  onSelectProject,
  onFastTravel,
  onOpenImpeccableLab,
  player,
  agents,
  feedEvents,
  discoveredCount,
  totalDiscoverables,
}: AgentDexConsoleProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      content:
        'Hi! I’m Kabeer’s AI assistant. Ask me about my FY26 Databricks results (165% of consumption quota, 140% of AL quota), multi-agent architectures, NVIDIA GTC 2025 talk, or any project in this 3D campus.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showVideo, setShowVideo] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0]
  const selectedBrief = PROJECT_BRIEFS[selectedProject.id]
  const selectedBuilding = BUILDINGS_3D.find((b) =>
    b.projectIds.includes(selectedProject.id),
  )

  useEffect(() => {
    setShowVideo(false)
  }, [selectedProjectId])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (text?: string) => {
    const body = (text ?? input).trim()
    if (!body || loading) return
    soundEngine.play('select', 0.14)
    setMessages((prev) => [...prev, { role: 'user', content: body }])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: body }),
      })
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.response || 'Sorry, I could not generate a response.',
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Could not reach /api/chat right now. Check the Projects or Resume tabs for full details.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const tabs: { id: DsTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dex', label: 'Projects', icon: <BriefcaseIcon className="h-3.5 w-3.5" /> },
    { id: 'map', label: 'Map', icon: <MapIcon className="h-3.5 w-3.5" /> },
    { id: 'feed', label: 'Agents', icon: <RadioIcon className="h-3.5 w-3.5" /> },
    { id: 'chat', label: 'Ask AI', icon: <MessageSquareIcon className="h-3.5 w-3.5" /> },
    { id: 'card', label: 'Resume', icon: <UserIcon className="h-3.5 w-3.5" /> },
  ]

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white/95 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-100">
      {/* Clean Portfolio Navigation Tabs */}
      <div className="border-b border-zinc-200/80 bg-zinc-50/90 p-1.5 dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="grid grid-cols-5 gap-1">
          {tabs.map((t) => {
            const active = activeTab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEngine.play('click', 0.14)
                  onTabChange(t.id)
                }}
                className={`flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-white text-zinc-950 shadow-xs ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-white dark:ring-zinc-700'
                    : 'text-zinc-500 hover:bg-white/60 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
                }`}
              >
                {t.icon}
                <span className="truncate">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* === TAB 1: CLEAN RECRUITER PROJECT INSPECTOR === */}
        {activeTab === 'dex' && (
          <div className="space-y-3">
            {/* Selected Project Detail Card */}
            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/75 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/75">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {selectedBrief?.category ?? 'Featured Project'}
                    </span>
                    {selectedBuilding && (
                      <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                        {selectedBuilding.district}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-zinc-900 dark:text-zinc-50">
                    {selectedProject.name}
                  </h3>
                  {selectedBrief?.tagline && (
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {selectedBrief.tagline}
                    </p>
                  )}
                </div>

                {selectedBuilding && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('confirm', 0.2)
                      onFastTravel(
                        selectedBuilding.doorPos.x,
                        selectedBuilding.doorPos.z,
                        selectedBuilding.shortLabel,
                      )
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
                    title="Jump to this building in 3D"
                  >
                    <MapPinIcon className="h-3.5 w-3.5" />
                    Visit
                  </button>
                )}
              </div>

              {/* Clean Monochrome KPI Tiles */}
              {selectedBrief && selectedBrief.metrics.length > 0 && (
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {selectedBrief.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-zinc-200/80 bg-white px-2 py-1.5 text-center dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <div className="text-xs font-bold text-zinc-900 dark:text-white">
                        {m.value}
                      </div>
                      <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Natural STAR-Structured Bullets with Bold Numbers */}
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {(selectedBrief?.bullets ?? selectedProject.bullets).map(
                  (bullet, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                      <span>
                        <RichText text={bullet} />
                      </span>
                    </li>
                  ),
                )}
              </ul>

              {selectedBrief?.readmeNote && (
                <p className="mt-2 text-[10px] text-zinc-500 dark:text-zinc-400">
                  {selectedBrief.readmeNote}
                </p>
              )}

              {/* Clean Tech Stack Pills */}
              <div className="mt-2.5 flex flex-wrap gap-1">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 ring-1 ring-blue-200/60 dark:bg-blue-950/35 dark:text-blue-300 dark:ring-blue-800/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Embedded Demo Video Toggle */}
              {showVideo && selectedProject.video && (
                <div className="relative mt-2.5 overflow-hidden rounded-lg border border-zinc-200 bg-black dark:border-zinc-700">
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className="absolute top-1.5 right-1.5 z-10 rounded-full bg-zinc-900/80 p-1 text-white hover:bg-zinc-800"
                    title="Close video"
                  >
                    <XIcon className="h-3.5 w-3.5" />
                  </button>
                  <iframe
                    src={getEmbedUrl(selectedProject.video)}
                    className="aspect-video w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {/* Primary CTAs */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedProject.id === 'project-everyday-impeccable' && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('confirm', 0.16)
                      onOpenImpeccableLab()
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
                  >
                    <SparklesIcon className="h-3.5 w-3.5" />
                    Try Live Examples
                  </button>
                )}
                {selectedProject.video && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('select', 0.14)
                      setShowVideo((v) => !v)
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <PlayIcon className="h-3.5 w-3.5" />
                    {showVideo ? 'Hide Demo' : 'Watch Demo'}
                  </button>
                )}
                <a
                  href={selectedProject.link}
                  target={selectedProject.link.startsWith('/') ? undefined : '_blank'}
                  rel={selectedProject.link.startsWith('/') ? undefined : 'noreferrer'}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-blue-600 transition hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-blue-400 dark:hover:bg-zinc-800"
                >
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                  {selectedProject.link.startsWith('/') ? 'Full Showcase' : 'Live / Overview'}
                </a>
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            </div>

            {/* Project Directory (11 Showcase Projects) */}
            <div>
              <div className="mb-1.5 flex items-center justify-between px-0.5">
                <span className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  All Showcase Projects ({PROJECTS.length})
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {discoveredCount}/{totalDiscoverables} explored
                </span>
              </div>
              <div className="space-y-1">
                {PROJECTS.map((p, idx) => {
                  const selected = p.id === selectedProject.id
                  const brief = PROJECT_BRIEFS[p.id]
                  const bldg = BUILDINGS_3D.find((b) =>
                    b.projectIds.includes(p.id),
                  )
                  return (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 transition ${
                        selected
                          ? 'border-blue-500/70 bg-blue-50/70 dark:border-blue-500/50 dark:bg-blue-950/35'
                          : 'border-zinc-200/70 bg-white hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.play('click', 0.12)
                          onSelectProject(p.id)
                        }}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      >
                        <span className="font-mono text-[10px] font-semibold text-zinc-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                            {p.name}
                          </div>
                          {brief && (
                            <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                              <strong className="font-semibold text-zinc-700 dark:text-zinc-300">
                                {brief.metrics[0]?.value}
                              </strong>{' '}
                              · {brief.metrics[1]?.value}
                            </div>
                          )}
                        </div>
                      </button>
                      <div className="ml-2 flex shrink-0 items-center gap-1.5">
                        {bldg && (
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play('confirm', 0.18)
                              onSelectProject(p.id)
                              onFastTravel(
                                bldg.doorPos.x,
                                bldg.doorPos.z,
                                bldg.shortLabel,
                              )
                            }}
                            className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white dark:bg-zinc-800 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white"
                          >
                            Visit
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Verified Public Open-Source Repos on GitHub */}
            <div className="pt-1">
              <div className="mb-1.5 flex items-center justify-between px-0.5">
                <span className="flex items-center gap-1 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  <GithubIcon className="h-3 w-3" />
                  Open-Source Blueprints (GitHub)
                </span>
                <a
                  href="https://github.com/KabeerThockchom"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  All repos →
                </a>
              </div>
              <div className="space-y-1.5">
                {PUBLIC_GITHUB_REPOS.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg border border-zinc-200/80 bg-white p-2.5 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {repo.name}
                      </span>
                      <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        {repo.metrics}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                      {repo.summary}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === TAB 2: INTERACTIVE 3D CAMPUS MAP === */}
        {activeTab === 'map' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                  Interactive Campus Map
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Click any district or building to jump directly there
                </div>
              </div>
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {player.districtName}
              </span>
            </div>

            <div className="relative aspect-[1.25/1] w-full overflow-hidden rounded-xl border border-zinc-200 bg-sky-100 dark:border-zinc-800 dark:bg-slate-900">
              <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-slate-500/80" />
              <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-slate-500/80" />

              {BUILDINGS_3D.map((b) => {
                const left = `${((b.x + WORLD_HALF_X) / (WORLD_HALF_X * 2)) * 100}%`
                const top = `${((b.z + WORLD_HALF_Z) / (WORLD_HALF_Z * 2)) * 100}%`
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      soundEngine.play('confirm', 0.2)
                      if (b.projectIds[0]) onSelectProject(b.projectIds[0])
                      onFastTravel(b.doorPos.x, b.doorPos.z, b.shortLabel)
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-md border border-zinc-300 bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-zinc-900 shadow-sm transition hover:z-20 hover:scale-110 hover:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100"
                    title={`${b.name} — ${b.billboardMetric}`}
                  >
                    <span className="block whitespace-nowrap">{b.shortLabel}</span>
                  </button>
                )
              })}

              {agents.map((a) => (
                <div
                  key={a.id}
                  style={{
                    left: `${((a.x + WORLD_HALF_X) / (WORLD_HALF_X * 2)) * 100}%`,
                    top: `${((a.z + WORLD_HALF_Z) / (WORLD_HALF_Z * 2)) * 100}%`,
                  }}
                  className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-700 ring-2 ring-white dark:bg-zinc-300 dark:ring-zinc-900"
                  title={a.name}
                />
              ))}

              <div
                style={{
                  left: `${((player.x + WORLD_HALF_X) / (WORLD_HALF_X * 2)) * 100}%`,
                  top: `${((player.z + WORLD_HALF_Z) / (WORLD_HALF_Z * 2)) * 100}%`,
                }}
                className="pointer-events-none absolute z-30 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600 shadow ring-2 ring-white"
                title="You"
              />
            </div>

            <div className="space-y-1.5">
              {DISTRICTS_3D.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    soundEngine.play('confirm', 0.2)
                    if (d.featuredProjectId) onSelectProject(d.featuredProjectId)
                    onFastTravel(d.spawn.x, d.spawn.z, d.name)
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-zinc-200/80 bg-white px-3 py-2 text-left transition hover:border-blue-300 hover:bg-blue-50/40 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-700"
                >
                  <div>
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {d.name}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {d.subtitle}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:bg-zinc-800 dark:text-blue-400">
                    <MapPinIcon className="h-3 w-3" />
                    Go
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* === TAB 3: LIVE AGENT ACTIVITY FEED === */}
        {activeTab === 'feed' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                  Live Agent Activity
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Real-time telemetry from the {AGENTS_3D.length} roaming showcase agents
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            {feedEvents.length === 0 ? (
              <div className="rounded-xl border border-dashed border-zinc-200 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                Agents are warming up across the campus...
              </div>
            ) : (
              <div className="space-y-1.5">
                {feedEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      if (ev.projectId) {
                        soundEngine.play('click', 0.12)
                        onSelectProject(ev.projectId)
                        onTabChange('dex')
                      }
                    }}
                    className="block w-full rounded-lg border border-zinc-200/80 bg-white p-2.5 text-left transition hover:border-blue-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-700"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {ev.agentName}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">
                        {ev.timestamp}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                      {ev.message}
                    </p>
                    <div className="mt-1 text-[10px] text-zinc-400">
                      {ev.district}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* === TAB 4: ASK KABEER AI === */}
        {activeTab === 'chat' && (
          <div className="flex h-full min-h-[340px] flex-col">
            <div className="mb-2 flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-2 dark:border-zinc-800 dark:bg-zinc-900">
              <SparklesIcon className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div className="text-[11px] leading-tight text-zinc-700 dark:text-zinc-300">
                Ask about Kabeer’s <strong>165% consumption quota</strong>,{' '}
                <strong>140% AL quota</strong>, architectures, or GTC 2025 talk.
              </div>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="mt-2 flex flex-wrap gap-1">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[10px] font-medium text-zinc-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-blue-700 dark:hover:text-blue-300"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                void sendMessage()
              }}
              className="mt-2 flex gap-1.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Databricks results, projects, skills..."
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-1.5 text-white transition hover:bg-blue-700 disabled:opacity-40"
              >
                <SendIcon className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}

        {/* === TAB 5: RECRUITER RESUME & EXPERIENCE === */}
        {activeTab === 'card' && (
          <div className="space-y-3">
            {/* Executive Header with Databricks Fleece Photo */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center gap-3">
                <img
                  src="/kabeer-databricks.png"
                  alt="Kabeer Thockchom"
                  className="h-14 w-14 rounded-full border border-zinc-300 object-cover shadow-sm dark:border-zinc-700"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-zinc-900 dark:text-white">
                    Kabeer Singh Thockchom
                  </div>
                  <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Field Engineering @ Databricks
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    San Francisco, CA · M.S. Data Science, UT Austin
                  </div>
                </div>
              </div>

              {/* Clean Monochrome Impact Grid */}
              <div className="mt-3 grid grid-cols-2 gap-1.5">
                {IMPACT_HEADLINE_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-zinc-200/80 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="text-sm font-bold text-zinc-900 dark:text-white">
                      {m.value}
                    </div>
                    <div className="text-[11px] font-medium text-zinc-700 dark:text-zinc-200">
                      {m.label}
                    </div>
                    <div className="text-[9.5px] text-zinc-500 dark:text-zinc-400">
                      {m.sublabel}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <a
                  href={RESUME_PDF_DOWNLOAD}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  Download Resume PDF
                </a>
                <a
                  href="https://www.linkedin.com/in/kabeerthockchom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-blue-400"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/KabeerThockchom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Recognition */}
            <div>
              <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Recognition &amp; Speaking
              </div>
              <div className="space-y-1.5">
                {RECOGNITION.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-start gap-2 rounded-lg border border-zinc-200/80 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <AwardIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {r.title}
                      </div>
                      <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                        {r.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience Snapshot (keeping tasteful attainment pills) */}
            <div>
              <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Experience
              </div>
              <div className="space-y-2">
                {WORK_EXPERIENCE.slice(0, 4).map((w) => (
                  <div
                    key={w.id}
                    className="rounded-lg border border-zinc-200/80 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <div className="flex items-center gap-2.5">
                      {w.logo && (
                        <span className="flex h-7 w-12 shrink-0 items-center justify-center rounded border border-zinc-200 bg-white p-1">
                          <img
                            src={w.logo}
                            alt={w.company}
                            className="max-h-4 max-w-full object-contain"
                          />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {w.title}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {w.company} · {w.start} – {w.end}
                        </div>
                      </div>
                    </div>
                    {w.highlights && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {w.highlights.map((h) => (
                          <span
                            key={h.label}
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${WORK_PILL_STYLES[h.color]}`}
                          >
                            {h.value} {h.label}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      <RichText text={w.accomplishments[0]} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
