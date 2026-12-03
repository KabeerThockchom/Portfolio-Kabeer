'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  FootprintsIcon,
  MoonIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SparklesIcon,
  SunIcon,
  SunsetIcon,
  Volume2Icon,
  VolumeXIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from 'lucide-react'
import { EverydayImpeccableModal } from '@/components/everyday-impeccable/EverydayImpeccableLab'
import { soundEngine } from '@/lib/game/sound'
import type {
  ActiveDialogue,
  Direction,
  DsTab,
  FeedEvent,
  TimeOfDay,
} from '@/lib/game/types'
import {
  AGENTS_3D,
  BUILDINGS_3D,
  DISTRICTS_3D,
  PLAYER_START_3D,
} from '@/lib/game/world3dData'
import { AgentDexConsole } from './AgentDexConsole'
import {
  ThreeOverworld,
  type MiniAgent3DDot,
  type Player3DSnapshot,
} from './ThreeOverworld'

const TOTAL_DISCOVERABLES = AGENTS_3D.length + BUILDINGS_3D.length

export function DsWorldExperience() {
  const [activeTab, setActiveTab] = useState<DsTab>('dex')
  const [selectedProjectId, setSelectedProjectId] = useState(
    'project-everyday-impeccable',
  )
  const [showImpeccableLab, setShowImpeccableLab] = useState(false)
  const [dialogue, setDialogue] = useState<ActiveDialogue | null>(null)
  const [typedChars, setTypedChars] = useState(0)
  const [dpadDir, setDpadDir] = useState<Direction | null>(null)
  const [running, setRunning] = useState(false)
  const [interactTrigger, setInteractTrigger] = useState(0)
  const [muted, setMuted] = useState(false)
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('day')
  const [cameraZoom, setCameraZoom] = useState(0.84)
  const [cameraAngle, setCameraAngle] = useState(0)
  const [resetViewTrigger, setResetViewTrigger] = useState(0)
  const [teleportReq, setTeleportReq] = useState<{
    x: number
    z: number
    seq: number
  } | null>(null)
  const [districtBanner, setDistrictBanner] = useState<{
    id: string
    name: string
    subtitle: string
    accent: string
  } | null>(DISTRICTS_3D[0])
  const [bannerVisible, setBannerVisible] = useState(true)
  const [player, setPlayer] = useState<Player3DSnapshot>({
    x: PLAYER_START_3D.x,
    z: PLAYER_START_3D.z,
    districtName: DISTRICTS_3D[0].name,
    districtSubtitle: DISTRICTS_3D[0].subtitle,
    districtAccent: DISTRICTS_3D[0].accent,
  })
  const [agents, setAgents] = useState<MiniAgent3DDot[]>([])
  const [feedEvents, setFeedEvents] = useState<FeedEvent[]>([])
  const [discovered, setDiscovered] = useState<Set<string>>(() => new Set())

  useEffect(() => {
    if (!districtBanner) return
    setBannerVisible(true)
    const t = setTimeout(() => setBannerVisible(false), 3200)
    return () => clearTimeout(t)
  }, [districtBanner])

  const activeLine = dialogue ? dialogue.lines[dialogue.lineIndex] ?? '' : ''
  useEffect(() => {
    if (!dialogue) {
      setTypedChars(0)
      return
    }
    setTypedChars(0)
    const interval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= activeLine.length) {
          clearInterval(interval)
          return prev
        }
        return prev + 2
      })
    }, 14)
    return () => clearInterval(interval)
  }, [dialogue, activeLine])

  const advanceDialogue = useCallback(() => {
    if (!dialogue) {
      setInteractTrigger((n) => n + 1)
      return
    }
    if (typedChars < activeLine.length) {
      setTypedChars(activeLine.length)
      return
    }
    if (dialogue.lineIndex < dialogue.lines.length - 1) {
      soundEngine.play('select', 0.14)
      setDialogue({ ...dialogue, lineIndex: dialogue.lineIndex + 1 })
    } else {
      soundEngine.play('back', 0.14)
      setDialogue(null)
    }
  }, [dialogue, typedChars, activeLine.length])

  const closeDialogue = useCallback(() => {
    if (!dialogue) return
    soundEngine.play('back', 0.14)
    setDialogue(null)
  }, [dialogue])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (!dialogue) return
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
        e.preventDefault()
        advanceDialogue()
      } else if (e.code === 'Escape') {
        e.preventDefault()
        closeDialogue()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dialogue, advanceDialogue, closeDialogue])

  const handleDistrictChange = useCallback(
    (dist: { id: string; name: string; subtitle: string; accent: string }) => {
      setDistrictBanner(dist)
    },
    [],
  )

  const handlePositionsTick = useCallback(
    (p: Player3DSnapshot, a: MiniAgent3DDot[]) => {
      setPlayer(p)
      setAgents(a)
    },
    [],
  )

  const handleFeedEvent = useCallback((ev: FeedEvent) => {
    setFeedEvents((prev) => [ev, ...prev].slice(0, 25))
  }, [])

  const handleDiscovery = useCallback((id: string) => {
    setDiscovered((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const handleFastTravel = useCallback((x: number, z: number) => {
    setDialogue(null)
    setTeleportReq((prev) => ({ x, z, seq: (prev?.seq ?? 0) + 1 }))
  }, [])

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    soundEngine.setMuted(next)
    if (!next) soundEngine.play('click', 0.14)
  }

  const cycleTime = () => {
    soundEngine.play('select', 0.14)
    setTimeOfDay((prev) =>
      prev === 'day' ? 'golden' : prev === 'golden' ? 'dusk' : 'day',
    )
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white text-zinc-900 lg:h-screen lg:overflow-hidden dark:bg-zinc-950 dark:text-zinc-100">
      {/* Original Website Coastal Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <Image
          src="/ocean-background.png"
          alt="Ocean Background"
          fill
          className="object-cover opacity-55 dark:opacity-25"
          priority
          quality={100}
        />
      </div>

      {/* Portfolio-Branded Header */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 bg-white/85 px-4 py-2 backdrop-blur-md dark:border-zinc-800/90 dark:bg-zinc-950/85">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            Classic Portfolio
          </Link>
          <div className="flex items-center gap-2.5">
            <img
              src="/kabeer-databricks.png"
              alt="Kabeer Thockchom"
              className="h-7 w-7 rounded-full border border-zinc-300 object-cover dark:border-zinc-700"
            />
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-zinc-900 dark:text-white">
                  Kabeer Thockchom
                </span>
                <span className="hidden rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700 ring-1 ring-zinc-200/80 sm:inline dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700">
                  Interactive World
                </span>
              </div>
              <div className="hidden text-[11px] text-zinc-500 md:block dark:text-zinc-400">
                Field Engineering @ Databricks · 3D Demos &amp; Architecture Showcase
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="hidden rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] text-zinc-500 xl:inline dark:bg-zinc-900 dark:text-zinc-400">
            Drag to orbit · Scroll to zoom · Click building to inspect
          </span>

          {/* Camera Orbit & Zoom Controls */}
          <div className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setCameraAngle((a) => a - Math.PI / 6)}
              className="rounded p-1 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title="Rotate Camera Left"
            >
              <RotateCcwIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCameraAngle((a) => a + Math.PI / 6)}
              className="rounded p-1 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title="Rotate Camera Right"
            >
              <RotateCwIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCameraZoom((z) => Math.max(0.6, z - 0.15))}
              className="rounded p-1 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title="Zoom Out"
            >
              <ZoomOutIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCameraZoom((z) => Math.min(1.5, z + 0.15))}
              className="rounded p-1 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title="Zoom In"
            >
              <ZoomInIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setCameraAngle(0)
                setCameraZoom(0.84)
                setResetViewTrigger((n) => n + 1)
              }}
              className="rounded px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              title="Reset Camera Angle & Zoom"
            >
              Reset
            </button>
          </div>

          <button
            type="button"
            onClick={cycleTime}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            title="Switch Lighting"
          >
            {timeOfDay === 'day' ? (
              <SunIcon className="h-3.5 w-3.5 text-amber-500" />
            ) : timeOfDay === 'golden' ? (
              <SunsetIcon className="h-3.5 w-3.5 text-orange-500" />
            ) : (
              <MoonIcon className="h-3.5 w-3.5 text-blue-500" />
            )}
            <span className="capitalize">{timeOfDay}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-700 shadow-2xs transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {muted ? (
              <VolumeXIcon className="h-3.5 w-3.5 text-zinc-400" />
            ) : (
              <Volume2Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            )}
          </button>
        </div>
      </header>

      {/* Main Interactive 3D Canvas + Recruiter Inspector Split */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-3 p-3 lg:min-h-0 lg:flex-row lg:items-stretch lg:overflow-hidden">
        {/* === LEFT: 3D INTERACTIVE CAMPUS === */}
        <section className="relative flex min-h-[440px] flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-2 shadow-xl backdrop-blur-md lg:min-h-0 dark:border-zinc-800 dark:bg-zinc-900/85">
          <div className="mb-1.5 flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: player.districtAccent }}
              />
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {player.districtName}
              </span>
              <span className="hidden text-xs text-zinc-400 sm:inline">
                · {player.districtSubtitle}
              </span>
            </div>
            <span className="font-mono text-[11px] text-zinc-400">
              {discovered.size}/{TOTAL_DISCOVERABLES} explored
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <ThreeOverworld
              teleportRequest={teleportReq}
              dpadDir={dpadDir}
              running={running}
              interactTrigger={interactTrigger}
              timeOfDay={timeOfDay}
              cameraZoom={cameraZoom}
              cameraAngle={cameraAngle}
              resetViewTrigger={resetViewTrigger}
              dialogue={dialogue}
              onOpenDialogue={(d) => {
                setDialogue(d)
                if (d.projectId) {
                  setSelectedProjectId(d.projectId)
                  setActiveTab('dex')
                }
              }}
              onSelectProject={(id) => setSelectedProjectId(id)}
              onDistrictChange={handleDistrictChange}
              onPositionsTick={handlePositionsTick}
              onFeedEvent={handleFeedEvent}
              onDiscovery={handleDiscovery}
            />

            {/* Sliding District Ribbon */}
            {districtBanner && (
              <div
                className={`pointer-events-none absolute top-3 left-3 z-20 transition-all duration-500 ${
                  bannerVisible
                    ? 'translate-y-0 opacity-100'
                    : '-translate-y-4 opacity-0'
                }`}
              >
                <div className="rounded-xl border border-zinc-200/90 bg-white/92 px-3.5 py-2 shadow-lg backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/92">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: districtBanner.accent }}
                    />
                    <span className="text-xs font-bold tracking-tight text-zinc-900 dark:text-white">
                      {districtBanner.name}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {districtBanner.subtitle}
                  </div>
                </div>
              </div>
            )}

            {/* Recruiter 1-Click Guided Tour Bar (Bottom of 3D Viewport) */}
            {!dialogue && (
              <div className="absolute right-3 bottom-3 left-3 z-20 flex justify-center">
                <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-zinc-200/90 bg-white/92 p-1 shadow-lg backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/92">
                  <span className="hidden pl-2.5 pr-1 text-[11px] font-semibold text-zinc-400 sm:inline">
                    Tour:
                  </span>
                  {DISTRICTS_3D.map((d) => {
                    const active = player.districtName === d.name
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          if (d.featuredProjectId) {
                            setSelectedProjectId(d.featuredProjectId)
                            setActiveTab('dex')
                          }
                          handleFastTravel(d.spawn.x, d.spawn.z)
                        }}
                        className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                          active
                            ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                        }`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: d.accent }}
                        />
                        {d.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Clean Architectural Dialogue / Brief Overlay */}
            {dialogue && (
              <div className="absolute right-3 bottom-3 left-3 z-30">
                <div className="rounded-xl border border-zinc-200 bg-white/96 p-3.5 text-zinc-900 shadow-2xl backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-950/96 dark:text-zinc-100">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                        style={{ backgroundColor: dialogue.accent }}
                      >
                        {dialogue.speaker}
                      </span>
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {dialogue.role}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {dialogue.lineIndex + 1}/{dialogue.lines.length}
                    </span>
                  </div>

                  <p className="min-h-[42px] text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                    {activeLine.slice(0, typedChars)}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-2 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-1.5">
                      {(dialogue.projectId === 'project-everyday-impeccable' ||
                        dialogue.relatedProjectIds?.includes(
                          'project-everyday-impeccable',
                        )) && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.play('confirm', 0.16)
                            setSelectedProjectId('project-everyday-impeccable')
                            setShowImpeccableLab(true)
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          <SparklesIcon className="h-3.5 w-3.5" />
                          Try Live Examples
                        </button>
                      )}
                      {dialogue.relatedProjectIds &&
                      dialogue.relatedProjectIds.length > 1 ? (
                        dialogue.relatedProjectIds.map((pid, idx) => (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => {
                              soundEngine.play('select', 0.14)
                              setSelectedProjectId(pid)
                              setActiveTab('dex')
                            }}
                            className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-200/60 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300"
                          >
                            View Project #{idx + 1}
                          </button>
                        ))
                      ) : dialogue.projectId ? (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.play('select', 0.14)
                            setSelectedProjectId(dialogue.projectId!)
                            setActiveTab('dex')
                          }}
                          className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-200/60 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300"
                        >
                          Open Full Brief
                        </button>
                      ) : null}

                      {dialogue.isProfessor && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play('select', 0.14)
                              setActiveTab('chat')
                              setDialogue(null)
                            }}
                            className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-200/60 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300"
                          >
                            Ask Kabeer AI
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play('select', 0.14)
                              setActiveTab('card')
                              setDialogue(null)
                            }}
                            className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200"
                          >
                            Resume &amp; Experience
                          </button>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={closeDialogue}
                        className="rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      >
                        Esc
                      </button>
                      <button
                        type="button"
                        onClick={advanceDialogue}
                        className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
                      >
                        {dialogue.lineIndex < dialogue.lines.length - 1
                          ? 'Next'
                          : 'Done'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* === RIGHT: RECRUITER PROJECT INSPECTOR + COMPACT NAVIGATION CONTROLS === */}
        <aside className="flex w-full shrink-0 flex-col gap-2 rounded-2xl border border-zinc-200/90 bg-white/85 p-2.5 shadow-xl backdrop-blur-md lg:w-[430px] xl:w-[460px] dark:border-zinc-800 dark:bg-zinc-900/85">
          <div className="h-[460px] flex-1 overflow-hidden lg:h-auto lg:min-h-0">
            <AgentDexConsole
              activeTab={activeTab}
              onTabChange={setActiveTab}
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
              onFastTravel={(x, z) => handleFastTravel(x, z)}
              onOpenImpeccableLab={() => setShowImpeccableLab(true)}
              player={player}
              agents={agents}
              feedEvents={feedEvents}
              discoveredCount={discovered.size}
              totalDiscoverables={TOTAL_DISCOVERABLES}
            />
          </div>

          {/* Sleek Compact Navigation Pad (for touch / mouse exploration) */}
          <div className="flex items-center justify-between rounded-xl border border-zinc-200/90 bg-zinc-50/90 px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-950/90">
            <div className="flex items-center gap-1 select-none">
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={() => setDpadDir('left')}
                onPointerUp={() => setDpadDir(null)}
                onPointerLeave={() => setDpadDir(null)}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 shadow-2xs hover:bg-zinc-100 active:bg-blue-600 active:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <ChevronLeftIcon className="h-3.5 w-3.5" />
              </button>
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  aria-label="Move Up"
                  onPointerDown={() => setDpadDir('up')}
                  onPointerUp={() => setDpadDir(null)}
                  onPointerLeave={() => setDpadDir(null)}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 shadow-2xs hover:bg-zinc-100 active:bg-blue-600 active:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <ChevronUpIcon className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move Down"
                  onPointerDown={() => setDpadDir('down')}
                  onPointerUp={() => setDpadDir(null)}
                  onPointerLeave={() => setDpadDir(null)}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 shadow-2xs hover:bg-zinc-100 active:bg-blue-600 active:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <ChevronDownIcon className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={() => setDpadDir('right')}
                onPointerUp={() => setDpadDir(null)}
                onPointerLeave={() => setDpadDir(null)}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 shadow-2xs hover:bg-zinc-100 active:bg-blue-600 active:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.play('click', 0.14)
                setRunning((r) => !r)
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                running
                  ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              <FootprintsIcon className="h-3.5 w-3.5" />
              {running ? 'Fast Walk' : 'Normal'}
            </button>

            <button
              type="button"
              onClick={advanceDialogue}
              className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-95"
            >
              {dialogue ? 'Next' : 'Interact'}
            </button>
          </div>
        </aside>
      </main>

      <EverydayImpeccableModal
        open={showImpeccableLab}
        onClose={() => setShowImpeccableLab(false)}
      />
    </div>
  )
}
