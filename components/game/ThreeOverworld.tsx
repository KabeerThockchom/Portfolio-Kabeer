'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js'
import { soundEngine } from '@/lib/game/sound'
import type {
  ActiveDialogue,
  Direction,
  FeedEvent,
  TimeOfDay,
} from '@/lib/game/types'
import {
  AGENTS_3D,
  BUILDINGS_3D,
  CARS_3D,
  getDistrict3DAt,
  PLAYER_START_3D,
  ROAD_STEP,
  WORLD_HALF_X,
  WORLD_HALF_Z,
  type Agent3DConfig,
  type Building3DConfig,
} from '@/lib/game/world3dData'

export type Player3DSnapshot = {
  x: number
  z: number
  districtName: string
  districtSubtitle: string
  districtAccent: string
}

export type MiniAgent3DDot = {
  id: string
  name: string
  x: number
  z: number
  accent: string
}

type ProjectedLabel = {
  id: string
  text: string
  accent: string
  x: number
  y: number
  kind: 'agent' | 'bubble' | 'player'
}

type ThreeOverworldProps = {
  teleportRequest: { x: number; z: number; seq: number } | null
  dpadDir: Direction | null
  running: boolean
  interactTrigger: number
  timeOfDay: TimeOfDay
  cameraZoom: number
  cameraAngle: number
  resetViewTrigger: number
  dialogue: ActiveDialogue | null
  onOpenDialogue: (dialogue: ActiveDialogue) => void
  onSelectProject: (projectId: string) => void
  onDistrictChange: (district: {
    id: string
    name: string
    subtitle: string
    accent: string
  }) => void
  onPositionsTick: (player: Player3DSnapshot, agents: MiniAgent3DDot[]) => void
  onFeedEvent: (event: FeedEvent) => void
  onDiscovery: (id: string) => void
}

type AnimatedRig = {
  root: THREE.Group
  mixer: THREE.AnimationMixer
  actions: Record<string, THREE.AnimationAction>
  currentAction: string
}

type RuntimeAgent3D = Agent3DConfig & {
  rig: AnimatedRig
  x: number
  z: number
  rotY: number
  targetX: number
  targetZ: number
  moving: boolean
  waitTimer: number
  bubbleText: string | null
  bubbleTimer: number
}

function playRigAnim(rig: AnimatedRig, name: string, fade = 0.2) {
  const target = rig.actions[name] ?? rig.actions['idle'] ?? rig.actions['static']
  if (!target || rig.currentAction === name) return
  const prev = rig.actions[rig.currentAction]
  if (prev) prev.fadeOut(fade)
  target.reset().fadeIn(fade).play()
  rig.currentAction = name
}

function groundAlign(obj: THREE.Object3D) {
  obj.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(obj)
  if (Number.isFinite(box.min.y)) {
    obj.position.y -= box.min.y
  }
}

function enableShadows(obj: THREE.Object3D, cast = true, receive = true) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = cast
      child.receiveShadow = receive
    }
  })
}

/**
 * Paints a custom CanvasTexture for Kabeer's 3D chibi avatar based on his headshot:
 * jet-black swept hair, warm medium-tan skin, black Databricks fleece jacket, crisp white tee,
 * and Databricks Lava Red chest accent.
 */
function customizeKabeerRig(rig: AnimatedRig) {
  const applyToMesh = (mesh: THREE.Mesh) => {
    const srcMat = mesh.material as THREE.MeshStandardMaterial
    if (!srcMat || !srcMat.map) return
    const img = srcMat.map.image as HTMLImageElement | HTMLCanvasElement | undefined
    if (!img || !img.width) return

    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(img, 0, 0)

    const cellW = img.width / 8
    const cellH = img.height / 4

    const paintCell = (col: number, row: number, leftHex: string, rightHex: string) => {
      const x = Math.round(col * cellW)
      const y = Math.round(row * cellH)
      const halfW = Math.ceil(cellW / 2)
      ctx.fillStyle = leftHex
      ctx.fillRect(x, y, halfW, Math.ceil(cellH))
      ctx.fillStyle = rightHex
      ctx.fillRect(x + halfW, y, Math.ceil(cellW - halfW), Math.ceil(cellH))
    }

    // Cell (5, 3): Hair -> Jet-black swept hair matching Kabeer's photo
    paintCell(5, 3, '#13151b', '#222630')
    // Cell (7, 3): Skin -> Warm medium-tan skin tone matching Kabeer's photo
    paintCell(7, 3, '#dba074', '#c98c60')
    // Cell (0, 3): Jacket & pants -> Black Databricks fleece zip-up
    paintCell(0, 3, '#181b22', '#232732')
    // Cell (4, 3): Inner shirt -> Crisp white crew-neck tee
    paintCell(4, 3, '#ffffff', '#e4e8f0')
    // Cell (4, 2): Chest emblem / accent -> Databricks Lava Red
    paintCell(4, 2, '#ff3621', '#e02814')

    const customTex = new THREE.CanvasTexture(canvas)
    customTex.colorSpace = THREE.SRGBColorSpace
    customTex.flipY = srcMat.map.flipY
    customTex.needsUpdate = true

    const clonedMat = srcMat.clone()
    clonedMat.map = customTex
    clonedMat.needsUpdate = true
    mesh.material = clonedMat
  }

  let bodyBone: THREE.Object3D | null = null
  rig.root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      applyToMesh(obj as THREE.Mesh)
    }
    if (!bodyBone && /torso|body|chest|spine/i.test(obj.name)) {
      bodyBone = obj
    }
  })

  // Crisp miniature Databricks 3-layer Lava Red stack badge on Kabeer's left chest
  const badgeCanvas = document.createElement('canvas')
  badgeCanvas.width = 128
  badgeCanvas.height = 128
  const bCtx = badgeCanvas.getContext('2d')!
  bCtx.clearRect(0, 0, 128, 128)
  bCtx.strokeStyle = '#ff3621'
  bCtx.lineWidth = 10
  bCtx.lineJoin = 'round'
  for (const offsetY of [28, 52, 76]) {
    bCtx.beginPath()
    bCtx.moveTo(64, offsetY - 14)
    bCtx.lineTo(104, offsetY)
    bCtx.lineTo(64, offsetY + 14)
    bCtx.lineTo(24, offsetY)
    bCtx.closePath()
    bCtx.stroke()
  }
  bCtx.fillStyle = '#ffffff'
  bCtx.font = '700 22px system-ui, sans-serif'
  bCtx.textAlign = 'center'
  bCtx.fillText('databricks', 64, 114)

  const badgeTex = new THREE.CanvasTexture(badgeCanvas)
  badgeTex.colorSpace = THREE.SRGBColorSpace
  const badgeMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.22),
    new THREE.MeshBasicMaterial({
      map: badgeTex,
      transparent: true,
      depthWrite: false,
    }),
  )
  badgeMesh.position.set(0.08, 0.34, 0.21)
  rig.root.add(badgeMesh)
}

/**
 * Renders a clean architectural sign canvas texture with a dark slate frame,
 * crisp white face, and restrained blue/slate accent so every building reads clearly without color clutter.
 */
function createSignTexture(
  title: string,
  metric: string,
  _accent: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 176
  const ctx = canvas.getContext('2d')!

  // Clean white architectural panel with crisp slate border
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.roundRect(6, 6, 500, 164, 18)
  ctx.fill()

  ctx.strokeStyle = '#cbd5e1'
  ctx.lineWidth = 6
  ctx.stroke()

  // Restrained slate-navy top header accent
  ctx.fillStyle = '#1e293b'
  ctx.beginPath()
  ctx.roundRect(6, 6, 500, 22, [18, 18, 0, 0])
  ctx.fill()

  // Building / Project Title
  ctx.fillStyle = '#09090b'
  ctx.font = '800 42px system-ui, -apple-system, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(title, 256, 78)

  // Subtle light-blue metric pill matching portfolio brand
  ctx.font = '700 22px ui-monospace, SFMono-Regular, monospace'
  const pillW = Math.min(450, ctx.measureText(metric).width + 44)
  ctx.fillStyle = '#eff6ff'
  ctx.beginPath()
  ctx.roundRect(256 - pillW / 2, 114, pillW, 38, 19)
  ctx.fill()
  ctx.strokeStyle = '#bfdbfe'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.fillStyle = '#1d4ed8'
  ctx.fillText(metric, 256, 134)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/**
 * Mounts 4-sided architectural signage (Front +Z, Back -Z, Left -X, Right +X) around every building
 * so orbiting 360° with the mouse always displays clean, readable project signage from every angle.
 */
function createFourSidedSignage(
  b: Building3DConfig,
  box: THREE.Box3,
): THREE.Group {
  const group = new THREE.Group()
  const tex = createSignTexture(b.billboardTitle, b.billboardMetric, b.accent)
  const faceMat = new THREE.MeshBasicMaterial({ map: tex })
  const housingMat = new THREE.MeshStandardMaterial({
    color: '#18181b',
    roughness: 0.55,
  })
  const trimMat = new THREE.MeshStandardMaterial({
    color: '#334155',
    roughness: 0.45,
  })

  const sizeX = Math.max(2.0, box.max.x - box.min.x)
  const sizeZ = Math.max(2.0, box.max.z - box.min.z)
  const isTallTower = box.max.y > 4.4

  const signY = isTallTower ? 3.85 : Math.max(2.65, box.max.y + 0.45)
  const boardH = 0.88
  const frontW = Math.min(3.15, Math.max(2.25, sizeX * 0.92))
  const sideW = Math.min(2.85, Math.max(2.05, sizeZ * 0.9))

  const halfX = isTallTower ? sizeX / 2 + 0.14 : Math.max(1.15, sizeX / 2 - 0.15)
  const halfZ = isTallTower ? sizeZ / 2 + 0.14 : Math.max(1.15, sizeZ / 2 - 0.15)

  const addPanel = (
    w: number,
    px: number,
    pz: number,
    rotY: number,
  ) => {
    const panelGroup = new THREE.Group()
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, boardH + 0.08, 0.1),
      housingMat,
    )
    housing.castShadow = true
    panelGroup.add(housing)

    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, boardH), faceMat)
    face.position.z = 0.06
    panelGroup.add(face)

    panelGroup.position.set(px, signY, pz)
    panelGroup.rotation.y = rotY
    group.add(panelGroup)
  }

  // Front (+Z), Back (-Z), Right (+X), Left (-X)
  addPanel(frontW, 0, halfZ, 0)
  addPanel(frontW, 0, -halfZ, Math.PI)
  addPanel(sideW, halfX, 0, Math.PI / 2)
  addPanel(sideW, -halfX, 0, -Math.PI / 2)

  // Colorful architectural roof/collar accent band tying all 4 signs together
  const collarW = isTallTower ? sizeX + 0.24 : frontW + 0.12
  const collarD = isTallTower ? sizeZ + 0.24 : sideW + 0.12
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(collarW, 0.12, collarD),
    trimMat,
  )
  trim.position.y = signY + boardH / 2 + 0.08
  group.add(trim)

  if (!isTallTower) {
    // Support posts down to the roof for lower buildings
    const postMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      metalness: 0.5,
      roughness: 0.4,
    })
    const postH = Math.max(0.25, signY - boardH / 2 - box.max.y + 0.25)
    for (const sx of [-0.75, 0.75]) {
      for (const sz of [-0.75, 0.75]) {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, postH, 8),
          postMat,
        )
        post.position.set(sx, box.max.y + postH / 2 - 0.15, sz)
        group.add(post)
      }
    }
  }

  group.position.set(b.x, 0, b.z)
  return group
}

function formatClock(): string {
  return new Date().toTimeString().slice(0, 8)
}

export function ThreeOverworld({
  teleportRequest,
  dpadDir,
  running,
  interactTrigger,
  timeOfDay,
  cameraZoom,
  cameraAngle,
  resetViewTrigger,
  dialogue,
  onOpenDialogue,
  onSelectProject,
  onDistrictChange,
  onPositionsTick,
  onFeedEvent,
  onDiscovery,
}: ThreeOverworldProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loadingPct, setLoadingPct] = useState(0)
  const [ready, setReady] = useState(false)
  const [isOrbiting, setIsOrbiting] = useState(false)
  const [labels, setLabels] = useState<ProjectedLabel[]>([])
  const [hoveredTarget, setHoveredTarget] = useState<{
    label: string
    accent: string
  } | null>(null)
  const [nearbyPrompt, setNearbyPrompt] = useState<{
    label: string
    accent: string
  } | null>(null)

  const orbitRef = useRef({
    yawOffset: 0,
    pitch: 0.67,
    zoomOffset: 1,
    dragging: false,
    didDrag: false,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
    pointerId: -1,
  })

  useEffect(() => {
    if (resetViewTrigger > 0) {
      orbitRef.current.yawOffset = 0
      orbitRef.current.pitch = 0.67
      orbitRef.current.zoomOffset = 1
    }
  }, [resetViewTrigger])

  const propsRef = useRef({
    dpadDir,
    running,
    timeOfDay,
    cameraZoom,
    cameraAngle,
    dialogue,
    onOpenDialogue,
    onSelectProject,
    onDistrictChange,
    onPositionsTick,
    onFeedEvent,
    onDiscovery,
  })
  propsRef.current = {
    dpadDir,
    running,
    timeOfDay,
    cameraZoom,
    cameraAngle,
    dialogue,
    onOpenDialogue,
    onSelectProject,
    onDistrictChange,
    onPositionsTick,
    onFeedEvent,
    onDiscovery,
  }

  const playerStateRef = useRef({
    x: PLAYER_START_3D.x,
    z: PLAYER_START_3D.z,
    rotY: 0,
    clickTarget: null as { x: number; z: number } | null,
    districtId: 'square',
  })

  const interactRef = useRef<() => void>(() => {})
  const teleportHookRef = useRef<(x: number, z: number) => void>(() => {})

  useEffect(() => {
    if (!teleportRequest) return
    teleportHookRef.current(teleportRequest.x, teleportRequest.z)
  }, [teleportRequest])

  useEffect(() => {
    if (interactTrigger > 0) {
      interactRef.current()
    }
  }, [interactTrigger])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#dbeafe')
    scene.fog = new THREE.Fog('#dbeafe', 40, 90)

    const camera = new THREE.PerspectiveCamera(
      35,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.5,
      160,
    )

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    container.appendChild(renderer.domElement)

    const hemiLight = new THREE.HemisphereLight('#f0f9ff', '#cbd5e1', 1.2)
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight('#fffbeb', 1.75)
    sunLight.position.set(18, 28, 16)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.set(2048, 2048)
    sunLight.shadow.camera.near = 4
    sunLight.shadow.camera.far = 80
    const sBound = 28
    sunLight.shadow.camera.left = -sBound
    sunLight.shadow.camera.right = sBound
    sunLight.shadow.camera.top = sBound
    sunLight.shadow.camera.bottom = -sBound
    sunLight.shadow.bias = -0.0005
    scene.add(sunLight)

    const fillLight = new THREE.DirectionalLight('#93c5fd', 0.5)
    fillLight.position.set(-16, 12, -14)
    scene.add(fillLight)

    // --- Coastal Island Base ---
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 180, 24, 24),
      new THREE.MeshStandardMaterial({
        color: '#60a5fa',
        roughness: 0.25,
        metalness: 0.1,
      }),
    )
    ocean.rotation.x = -Math.PI / 2
    ocean.position.y = -0.65
    ocean.receiveShadow = true
    scene.add(ocean)

    const seawall = new THREE.Mesh(
      new THREE.BoxGeometry(WORLD_HALF_X * 2 + 2.2, 1.0, WORLD_HALF_Z * 2 + 2.2),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.85 }),
    )
    seawall.position.y = -0.52
    seawall.receiveShadow = true
    scene.add(seawall)

    const turf = new THREE.Mesh(
      new THREE.BoxGeometry(WORLD_HALF_X * 2 + 0.6, 0.24, WORLD_HALF_Z * 2 + 0.6),
      new THREE.MeshStandardMaterial({ color: '#bbf7d0', roughness: 0.92 }),
    )
    turf.position.y = -0.12
    turf.receiveShadow = true
    scene.add(turf)

    const makePlaza = (
      x: number,
      z: number,
      w: number,
      d: number,
      color: string,
    ) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.08, d),
        new THREE.MeshStandardMaterial({ color, roughness: 0.88 }),
      )
      mesh.position.set(x, 0.01, z)
      mesh.receiveShadow = true
      scene.add(mesh)
    }

    // Distinct Architectural Plazas per District
    makePlaza(-10.5, -8.8, 16.6, 12.6, '#f8fafc') // Databricks & Agents
    makePlaza(10.5, -8.8, 16.6, 12.6, '#fefce8') // Voice AI & Bistro
    makePlaza(-10.5, 8.8, 16.6, 12.6, '#f0f9ff') // Analytics & RAG
    makePlaza(13.4, 9.2, 7.8, 8.2, '#f8fafc') // AI Monopoly Arcade
    makePlaza(6.2, 8.8, 8.4, 11.8, '#86efac') // Career Park Lawn

    // Coastal Park Pond
    const pondRim = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.55, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.8 }),
    )
    pondRim.position.set(8.6, 0.04, 7.2)
    pondRim.receiveShadow = true
    scene.add(pondRim)

    const pondWater = new THREE.Mesh(
      new THREE.CylinderGeometry(2.05, 2.05, 0.16, 24),
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        roughness: 0.18,
        metalness: 0.15,
      }),
    )
    pondWater.position.set(8.6, 0.05, 7.2)
    scene.add(pondWater)

    // Interactive Entrance Signifier Rings (soft pulsing ground welcome pads)
    const doorRings: THREE.Mesh[] = []
    for (const b of BUILDINGS_3D) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.45, 0.72, 24),
        new THREE.MeshBasicMaterial({
          color: b.accent,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        }),
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.set(b.doorPos.x, 0.09, b.doorPos.z)
      scene.add(ring)
      doorRings.push(ring)
    }

    // Hover Highlight Signifier Ring (gives immediate clickable affordance!)
    const hoverRing = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 1.45, 32),
      new THREE.MeshBasicMaterial({
        color: '#2563eb',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      }),
    )
    hoverRing.rotation.x = -Math.PI / 2
    hoverRing.position.y = 0.11
    hoverRing.visible = false
    scene.add(hoverRing)

    const clickRing = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.52, 24),
      new THREE.MeshBasicMaterial({
        color: '#2563eb',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      }),
    )
    clickRing.rotation.x = -Math.PI / 2
    clickRing.position.y = 0.1
    clickRing.visible = false
    scene.add(clickRing)

    // Colliders
    const colliders: Array<{ x: number; z: number; hw: number; hd: number }> = [
      { x: 8.6, z: 7.2, hw: 2.35, hd: 2.35 },
    ]
    for (const b of BUILDINGS_3D) {
      colliders.push({
        x: b.x,
        z: b.z,
        hw: b.colliderHalfW,
        hd: b.colliderHalfD,
      })
    }

    const canStandAt = (
      x: number,
      z: number,
      ignoreAgentId?: string,
      agentsList?: RuntimeAgent3D[],
    ) => {
      if (Math.abs(x) > WORLD_HALF_X - 0.8 || Math.abs(z) > WORLD_HALF_Z - 0.8) {
        return false
      }
      const r = 0.48
      for (const c of colliders) {
        if (Math.abs(x - c.x) < c.hw + r && Math.abs(z - c.z) < c.hd + r) {
          return false
        }
      }
      if (agentsList) {
        for (const a of agentsList) {
          if (a.id === ignoreAgentId) continue
          if (Math.hypot(x - a.x, z - a.z) < 0.95) return false
        }
      }
      return true
    }

    // --- Load All Kenney 3D Models ---
    const loader = new GLTFLoader()
    const gltfCache = new Map<string, GLTF>()

    const propModels = BUILDINGS_3D.flatMap((b) => b.props.map((p) => p.model))
    const uniqueModels = Array.from(
      new Set([
        '/game/models/chars/player.glb',
        ...AGENTS_3D.map((a) => a.model),
        ...BUILDINGS_3D.map((b) => b.model),
        ...CARS_3D.map((c) => c.model),
        ...propModels,
        '/game/models/roads/straight.glb',
        '/game/models/roads/crossroad.glb',
        '/game/models/roads/crossing.glb',
        '/game/models/roads/lamp.glb',
        '/game/models/roads/sign-street.glb',
        '/game/models/roads/traffic-light.glb',
        '/game/models/suburban/tree-large.glb',
        '/game/models/suburban/tree-small.glb',
        '/game/models/suburban/planter.glb',
        '/game/models/nature/bush.glb',
        '/game/models/nature/flowers.glb',
        '/game/models/retro/bench.glb',
        '/game/models/commercial/parasol.glb',
        '/game/models/nature/sign-wood.glb',
      ]),
    )

    let loadedCount = 0
    const loadGltf = (url: string) =>
      new Promise<void>((resolve) => {
        loader.load(
          url,
          (gltf) => {
            gltfCache.set(url, gltf)
            loadedCount += 1
            if (!disposed) {
              setLoadingPct(Math.round((loadedCount / uniqueModels.length) * 100))
            }
            resolve()
          },
          undefined,
          () => {
            loadedCount += 1
            if (!disposed) {
              setLoadingPct(Math.round((loadedCount / uniqueModels.length) * 100))
            }
            resolve()
          },
        )
      })

    let playerRig: AnimatedRig | null = null
    const runtimeAgents: RuntimeAgent3D[] = []
    const runtimeCars: Array<{
      cfg: (typeof CARS_3D)[number]
      obj: THREE.Object3D
      pos: number
    }> = []
    const lampGlows: THREE.PointLight[] = []

    const createRig = (url: string, scale: number): AnimatedRig | null => {
      const gltf = gltfCache.get(url)
      if (!gltf) return null
      const cloned = SkeletonUtils.clone(gltf.scene)
      cloned.scale.setScalar(scale)
      enableShadows(cloned, true, true)
      groundAlign(cloned)

      const root = new THREE.Group()
      root.add(cloned)

      const mixer = new THREE.AnimationMixer(cloned)
      const actions: Record<string, THREE.AnimationAction> = {}
      for (const clip of gltf.animations) {
        actions[clip.name] = mixer.clipAction(clip)
      }
      const rig: AnimatedRig = {
        root,
        mixer,
        actions,
        currentAction: '',
      }
      playRigAnim(rig, 'idle', 0)
      return rig
    }

    const placeStatic = (
      url: string,
      x: number,
      z: number,
      scale: number,
      rotY = 0,
      yOffset = 0,
      castShadow = true,
    ): THREE.Object3D | null => {
      const gltf = gltfCache.get(url)
      if (!gltf) return null
      const obj = gltf.scene.clone(true)
      obj.scale.setScalar(scale)
      obj.rotation.y = rotY
      enableShadows(obj, castShadow, true)
      groundAlign(obj)
      obj.position.x = x
      obj.position.z = z
      obj.position.y += yOffset
      scene.add(obj)
      return obj
    }

    const buildCity = () => {
      if (disposed) return

      // A. Kenney 3D Roads Crossroad & Smooth Continuous Avenues
      placeStatic('/game/models/roads/crossroad.glb', 0, 0, ROAD_STEP, 0, 0.03, false)

      for (let i = -8; i <= 8; i++) {
        if (i === 0) continue
        const isCrossing = Math.abs(i) === 1
        const model = isCrossing
          ? '/game/models/roads/crossing.glb'
          : '/game/models/roads/straight.glb'
        placeStatic(model, i * ROAD_STEP, 0, ROAD_STEP, 0, 0.03, false)
      }

      for (let i = -6; i <= 6; i++) {
        if (i === 0) continue
        const isCrossing = Math.abs(i) === 1
        const model = isCrossing
          ? '/game/models/roads/crossing.glb'
          : '/game/models/roads/straight.glb'
        placeStatic(model, 0, i * ROAD_STEP, ROAD_STEP, Math.PI / 2, 0.03, false)
      }

      // B. 8 Personalized 3D Buildings + 4-Sided Architectural Signage + Bespoke Props
      for (const b of BUILDINGS_3D) {
        const bObj = placeStatic(b.model, b.x, b.z, b.scale, b.rotY, 0.04, true)
        const box = new THREE.Box3(
          new THREE.Vector3(b.x - 1.4, 0, b.z - 1.4),
          new THREE.Vector3(b.x + 1.4, 3.2, b.z + 1.4),
        )
        if (bObj) {
          bObj.updateMatrixWorld(true)
          box.setFromObject(bObj)
        }
        const signage = createFourSidedSignage(b, box)
        scene.add(signage)

        // Place project-bespoke Kenney 3D diorama props around this building!
        for (const prop of b.props) {
          placeStatic(
            prop.model,
            b.x + prop.dx,
            b.z + prop.dz,
            prop.scale,
            prop.rotY ?? 0,
            prop.yOffset ?? 0.04,
            true,
          )
        }
      }

      // C. Streetlights & Traffic Furniture
      const lampSpots: Array<[number, number, number]> = [
        [-2.2, -2.2, Math.PI * 0.25],
        [2.2, -2.2, -Math.PI * 0.25],
        [-2.2, 2.2, Math.PI * 0.75],
        [2.2, 2.2, -Math.PI * 0.75],
        [-9.2, -2.2, 0],
        [9.2, -2.2, 0],
        [-9.2, 2.2, Math.PI],
        [9.2, 2.2, Math.PI],
      ]
      for (const [lx, lz, rot] of lampSpots) {
        placeStatic('/game/models/roads/lamp.glb', lx, lz, 3.1, rot, 0.04, true)
        const pt = new THREE.PointLight('#fef08a', 0, 9, 1.6)
        pt.position.set(lx, 2.4, lz)
        scene.add(pt)
        lampGlows.push(pt)
      }
      placeStatic('/game/models/roads/sign-street.glb', -2.5, -2.8, 2.8, 0.3, 0.04)
      placeStatic('/game/models/roads/traffic-light.glb', 2.5, 2.5, 2.6, Math.PI, 0.04)

      // D. Crisp Bright Stylized Trees (using clean textured Kenney Suburban trees — zero dark normal artifacts!)
      const treePlacements: Array<[number, number, number, boolean]> = [
        [-17.4, -13.2, 3.1, true],
        [-17.4, -5.0, 2.6, false],
        [-1.8, -13.4, 2.9, true],
        [-8.8, -13.6, 2.5, false],
        [17.4, -13.0, 3.1, true],
        [17.6, -5.0, 2.6, false],
        [9.6, -13.6, 2.7, true],
        [-17.4, 5.4, 2.7, false],
        [-17.2, 13.4, 3.1, true],
        [-9.0, 13.6, 2.6, false],
        [-1.8, 13.5, 2.8, true],
        [2.8, 6.0, 2.9, true],
        [2.8, 12.6, 3.0, true],
        [10.2, 13.4, 2.7, false],
        [17.6, 5.2, 2.8, true],
        [17.4, 13.2, 3.1, true],
        [16.8, -2.1, 2.4, false],
        [-16.8, -2.1, 2.4, false],
      ]
      for (const [tx, tz, sc, large] of treePlacements) {
        placeStatic(
          large
            ? '/game/models/suburban/tree-large.glb'
            : '/game/models/suburban/tree-small.glb',
          tx,
          tz,
          sc,
          tx * 0.7,
          0.02,
          true,
        )
        colliders.push({ x: tx, z: tz, hw: 0.5, hd: 0.5 })
      }

      // Clean planters, flowers, benches & park props
      const flowerSpots: Array<[number, number]> = [
        [6.2, 6.4],
        [7.2, 9.6],
        [10.5, 8.4],
        [4.4, 10.2],
        [3.6, 8.2],
      ]
      for (const [fx, fz] of flowerSpots) {
        placeStatic('/game/models/nature/flowers.glb', fx, fz, 2.3, fx * 2, 0.04, false)
      }

      placeStatic('/game/models/retro/bench.glb', 5.4, 7.2, 1.65, Math.PI / 2, 0.04)
      placeStatic('/game/models/retro/bench.glb', 8.6, 10.2, 1.65, Math.PI, 0.04)
      placeStatic('/game/models/commercial/parasol.glb', 10.8, 6.0, 2.2, 0.4, 0.04)
      placeStatic('/game/models/nature/sign-wood.glb', 3.4, 3.6, 2.2, -0.4, 0.04)

      // E. Cruising 3D Cars
      for (const cfg of CARS_3D) {
        const obj = placeStatic(
          cfg.model,
          cfg.axis === 'x' ? cfg.start : cfg.lane,
          cfg.axis === 'z' ? cfg.start : cfg.lane,
          0.62,
          cfg.axis === 'x'
            ? cfg.direction > 0
              ? Math.PI / 2
              : -Math.PI / 2
            : cfg.direction > 0
              ? 0
              : Math.PI,
          0.06,
          true,
        )
        if (obj) {
          runtimeCars.push({ cfg, obj, pos: cfg.start })
        }
      }

      // F. Visitor 3D Animated Chibi Character
      playerRig = createRig('/game/models/chars/player.glb', 1.48)
      if (playerRig) {
        playerRig.root.position.set(
          playerStateRef.current.x,
          0.04,
          playerStateRef.current.z,
        )
        scene.add(playerRig.root)
      }

      // G. 7 Autonomous 3D AI Agents (with custom Databricks fleece look for Kabeer!)
      for (let i = 0; i < AGENTS_3D.length; i++) {
        const cfg = AGENTS_3D[i]
        const rig = createRig(cfg.model, cfg.isProfessor ? 1.56 : 1.48)
        if (!rig) continue
        if (cfg.isProfessor) {
          customizeKabeerRig(rig)
        }
        rig.root.position.set(cfg.home.x, 0.04, cfg.home.z)
        scene.add(rig.root)
        runtimeAgents.push({
          ...cfg,
          rig,
          x: cfg.home.x,
          z: cfg.home.z,
          rotY: 0,
          targetX: cfg.home.x,
          targetZ: cfg.home.z,
          moving: false,
          waitTimer: 1.2 + i * 0.6,
          bubbleText: null,
          bubbleTimer: 0,
        })
      }

      setReady(true)
    }

    void Promise.all(uniqueModels.map(loadGltf)).then(buildCity)

    // --- Interaction, Hover Signifiers & Raycasting ---
    const keys = new Set<string>()
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)

    const findNearest = () => {
      const p = playerStateRef.current
      let bestAgent: RuntimeAgent3D | null = null
      let bestDist = 2.6
      for (const a of runtimeAgents) {
        const d = Math.hypot(a.x - p.x, a.z - p.z)
        if (d < bestDist) {
          bestDist = d
          bestAgent = a
        }
      }
      if (bestAgent) return { kind: 'agent' as const, target: bestAgent }

      for (const b of BUILDINGS_3D) {
        const d = Math.hypot(b.doorPos.x - p.x, b.doorPos.z - p.z)
        if (d < 2.8) return { kind: 'building' as const, target: b }
      }
      return null
    }

    const openAgentDialogue = (a: RuntimeAgent3D) => {
      soundEngine.play('confirm', 0.2)
      a.moving = false
      a.waitTimer = 6
      a.rotY = Math.atan2(playerStateRef.current.x - a.x, playerStateRef.current.z - a.z)
      playRigAnim(a.rig, 'emote-yes', 0.15)
      propsRef.current.onDiscovery(a.id)
      if (a.projectId) propsRef.current.onSelectProject(a.projectId)
      propsRef.current.onOpenDialogue({
        speaker: a.name,
        role: a.role,
        accent: a.accent,
        lines: a.dialogue,
        lineIndex: 0,
        projectId: a.projectId,
        isProfessor: a.isProfessor,
      })
    }

    const openBuildingDialogue = (b: Building3DConfig) => {
      soundEngine.play('confirm', 0.2)
      propsRef.current.onDiscovery(b.id)
      if (b.projectIds[0]) propsRef.current.onSelectProject(b.projectIds[0])
      propsRef.current.onOpenDialogue({
        speaker: b.name,
        role: b.badgeText,
        accent: b.accent,
        lines: [b.greeting],
        lineIndex: 0,
        projectId: b.projectIds[0],
        relatedProjectIds: b.projectIds,
        isProfessor: b.id === 'bldg-career-pavilion',
      })
    }

    const triggerInteract = () => {
      if (propsRef.current.dialogue) return
      const hit = findNearest()
      if (!hit) return
      if (hit.kind === 'agent') openAgentDialogue(hit.target)
      else openBuildingDialogue(hit.target)
    }

    interactRef.current = triggerInteract
    teleportHookRef.current = (tx: number, tz: number) => {
      playerStateRef.current.x = tx
      playerStateRef.current.z = tz
      playerStateRef.current.clickTarget = null
      clickRing.visible = false
      if (playerRig) {
        playerRig.root.position.set(tx, 0.04, tz)
      }
      soundEngine.play('door', 0.18)
      const d = getDistrict3DAt(tx, tz)
      if (d.id !== playerStateRef.current.districtId) {
        playerStateRef.current.districtId = d.id
        propsRef.current.onDistrictChange(d)
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (
        [
          'ArrowUp',
          'ArrowDown',
          'ArrowLeft',
          'ArrowRight',
          'KeyW',
          'KeyA',
          'KeyS',
          'KeyD',
          'Space',
        ].includes(e.code)
      ) {
        e.preventDefault()
      }
      if (e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter') {
        if (!propsRef.current.dialogue) triggerInteract()
        return
      }
      keys.add(e.code)
      playerStateRef.current.clickTarget = null
      clickRing.visible = false
    }

    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code)
    }

    const raycastGround = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const pt = new THREE.Vector3()
      return raycaster.ray.intersectPlane(groundPlane, pt) ? pt : null
    }

    const handleTapAction = (clientX: number, clientY: number) => {
      if (propsRef.current.dialogue) return
      const hitPt = raycastGround(clientX, clientY)
      if (!hitPt) return

      const clampedX = Math.max(-WORLD_HALF_X + 1, Math.min(WORLD_HALF_X - 1, hitPt.x))
      const clampedZ = Math.max(-WORLD_HALF_Z + 1, Math.min(WORLD_HALF_Z - 1, hitPt.z))

      // Clicking any agent immediately selects their project & walks over / opens brief!
      for (const a of runtimeAgents) {
        if (Math.hypot(a.x - clampedX, a.z - clampedZ) < 1.6) {
          if (a.projectId) propsRef.current.onSelectProject(a.projectId)
          if (Math.hypot(a.x - playerStateRef.current.x, a.z - playerStateRef.current.z) < 4.5) {
            openAgentDialogue(a)
            return
          }
          playerStateRef.current.clickTarget = { x: a.x, z: a.z + 1.4 }
          clickRing.position.set(a.x, 0.1, a.z + 1.4)
          clickRing.visible = true
          soundEngine.play('click', 0.14)
          return
        }
      }

      // Clicking any building immediately opens its project in the inspector & walks to door (or opens brief if near)!
      for (const b of BUILDINGS_3D) {
        if (
          Math.abs(clampedX - b.x) < b.colliderHalfW + 1.1 &&
          Math.abs(clampedZ - b.z) < b.colliderHalfD + 1.1
        ) {
          if (b.projectIds[0]) propsRef.current.onSelectProject(b.projectIds[0])
          propsRef.current.onDiscovery(b.id)
          if (
            Math.hypot(
              b.doorPos.x - playerStateRef.current.x,
              b.doorPos.z - playerStateRef.current.z,
            ) < 4.5
          ) {
            openBuildingDialogue(b)
            return
          }
          playerStateRef.current.clickTarget = { x: b.doorPos.x, z: b.doorPos.z }
          clickRing.position.set(b.doorPos.x, 0.1, b.doorPos.z)
          clickRing.visible = true
          soundEngine.play('click', 0.14)
          return
        }
      }

      playerStateRef.current.clickTarget = { x: clampedX, z: clampedZ }
      clickRing.position.set(clampedX, 0.1, clampedZ)
      clickRing.visible = true
      soundEngine.play('click', 0.14)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.button !== 2) return
      const orbit = orbitRef.current
      orbit.dragging = true
      orbit.didDrag = false
      orbit.downX = e.clientX
      orbit.downY = e.clientY
      orbit.lastX = e.clientX
      orbit.lastY = e.clientY
      orbit.pointerId = e.pointerId
      try {
        renderer.domElement.setPointerCapture(e.pointerId)
      } catch {
        // Ignore if capture is unavailable in headless environments
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const orbit = orbitRef.current
      if (orbit.dragging && orbit.pointerId === e.pointerId) {
        const dx = e.clientX - orbit.lastX
        const dy = e.clientY - orbit.lastY
        orbit.lastX = e.clientX
        orbit.lastY = e.clientY

        const totalTravel = Math.hypot(
          e.clientX - orbit.downX,
          e.clientY - orbit.downY,
        )
        if (totalTravel > 5) {
          if (!orbit.didDrag) {
            orbit.didDrag = true
            setIsOrbiting(true)
            hoverRing.visible = false
            setHoveredTarget(null)
          }
          // Free 360° horizontal orbit + vertical tilt (like a PS5 right-stick camera)
          orbit.yawOffset -= dx * 0.0085
          orbit.pitch = Math.max(
            0.26,
            Math.min(1.18, orbit.pitch + dy * 0.006),
          )
          renderer.domElement.style.cursor = 'grabbing'
        }
        return
      }

      if (propsRef.current.dialogue) {
        hoverRing.visible = false
        renderer.domElement.style.cursor = 'grab'
        setHoveredTarget(null)
        return
      }
      const hitPt = raycastGround(e.clientX, e.clientY)
      if (!hitPt) return

      for (const a of runtimeAgents) {
        if (Math.hypot(a.x - hitPt.x, a.z - hitPt.z) < 1.5) {
          hoverRing.position.set(a.x, 0.11, a.z)
          hoverRing.scale.setScalar(0.85)
          ;(hoverRing.material as THREE.MeshBasicMaterial).color.set(a.accent)
          hoverRing.visible = true
          renderer.domElement.style.cursor = 'pointer'
          setHoveredTarget({ label: `Talk to ${a.name}`, accent: a.accent })
          return
        }
      }

      for (const b of BUILDINGS_3D) {
        if (
          Math.abs(hitPt.x - b.x) < b.colliderHalfW + 1.0 &&
          Math.abs(hitPt.z - b.z) < b.colliderHalfD + 1.0
        ) {
          hoverRing.position.set(b.doorPos.x, 0.11, b.doorPos.z)
          hoverRing.scale.setScalar(1.0)
          ;(hoverRing.material as THREE.MeshBasicMaterial).color.set(b.accent)
          hoverRing.visible = true
          renderer.domElement.style.cursor = 'pointer'
          setHoveredTarget({ label: `Inspect ${b.name}`, accent: b.accent })
          return
        }
      }

      hoverRing.visible = false
      renderer.domElement.style.cursor = 'grab'
      setHoveredTarget(null)
    }

    const onPointerUp = (e: PointerEvent) => {
      const orbit = orbitRef.current
      if (!orbit.dragging || orbit.pointerId !== e.pointerId) return
      const wasDrag = orbit.didDrag
      orbit.dragging = false
      orbit.didDrag = false
      orbit.pointerId = -1
      setIsOrbiting(false)
      renderer.domElement.style.cursor = 'grab'
      try {
        renderer.domElement.releasePointerCapture(e.pointerId)
      } catch {
        // Ignore if not captured
      }
      if (!wasDrag && e.button === 0) {
        handleTapAction(e.clientX, e.clientY)
      }
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const orbit = orbitRef.current
      orbit.zoomOffset = Math.max(
        0.55,
        Math.min(1.75, orbit.zoomOffset - e.deltaY * 0.0008),
      )
    }

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    const onResize = () => {
      if (!container) return
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    renderer.domElement.style.cursor = 'grab'
    renderer.domElement.style.touchAction = 'none'
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('resize', onResize)
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointermove', onPointerMove)
    renderer.domElement.addEventListener('pointerup', onPointerUp)
    renderer.domElement.addEventListener('pointercancel', onPointerUp)
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false })
    renderer.domElement.addEventListener('contextmenu', onContextMenu)

    // --- 60FPS Animation Loop ---
    let rafId = 0
    let lastNow = performance.now()
    let elapsed = 0
    let labelAccum = 0
    let posAccum = 0
    let feedTimer = 2.0
    const projVec = new THREE.Vector3()
    const camPosTarget = new THREE.Vector3()
    const camLookTarget = new THREE.Vector3()
    const currentLook = new THREE.Vector3(PLAYER_START_3D.x, 0.7, PLAYER_START_3D.z)
    camera.position.set(PLAYER_START_3D.x, 12.2, PLAYER_START_3D.z + 14.5)

    const animate = (now: number) => {
      if (disposed) return
      const dt = Math.min(0.05, (now - lastNow) / 1000)
      lastNow = now
      elapsed += dt

      const {
        dpadDir: pad,
        running: runFlag,
        timeOfDay: tod,
        cameraZoom: zoom,
        cameraAngle: angle,
        dialogue: activeDlg,
      } = propsRef.current
      const orbit = orbitRef.current
      const totalYaw = angle + orbit.yawOffset
      const totalZoom = Math.max(0.5, Math.min(1.85, zoom * orbit.zoomOffset))

      if (tod === 'day') {
        ;(scene.background as THREE.Color).lerp(new THREE.Color('#dbeafe'), 0.06)
        ;(scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color)
        sunLight.color.lerp(new THREE.Color('#fffbeb'), 0.06)
        sunLight.intensity += (1.75 - sunLight.intensity) * 0.06
        hemiLight.intensity += (1.2 - hemiLight.intensity) * 0.06
        for (const l of lampGlows) l.intensity += (0 - l.intensity) * 0.08
      } else if (tod === 'golden') {
        ;(scene.background as THREE.Color).lerp(new THREE.Color('#fde68a'), 0.06)
        ;(scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color)
        sunLight.color.lerp(new THREE.Color('#fb923c'), 0.06)
        sunLight.intensity += (1.55 - sunLight.intensity) * 0.06
        hemiLight.intensity += (0.95 - hemiLight.intensity) * 0.06
        for (const l of lampGlows) l.intensity += (1.2 - l.intensity) * 0.08
      } else {
        ;(scene.background as THREE.Color).lerp(new THREE.Color('#1e293b'), 0.06)
        ;(scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color)
        sunLight.color.lerp(new THREE.Color('#93c5fd'), 0.06)
        sunLight.intensity += (0.65 - sunLight.intensity) * 0.06
        hemiLight.intensity += (0.55 - hemiLight.intensity) * 0.06
        for (const l of lampGlows) l.intensity += (3.2 - l.intensity) * 0.08
      }

      ocean.position.y = -0.65 + Math.sin(elapsed * 1.4) * 0.04
      for (const ring of doorRings) {
        const s = 1 + 0.1 * Math.sin(elapsed * 3.5)
        ring.scale.set(s, s, 1)
      }

      const p = playerStateRef.current
      let movingPlayer = false
      let sprinting = false

      if (!activeDlg) {
        let inputX = 0
        let inputZ = 0
        if (keys.has('ArrowUp') || keys.has('KeyW') || pad === 'up') inputZ -= 1
        if (keys.has('ArrowDown') || keys.has('KeyS') || pad === 'down') inputZ += 1
        if (keys.has('ArrowLeft') || keys.has('KeyA') || pad === 'left') inputX -= 1
        if (keys.has('ArrowRight') || keys.has('KeyD') || pad === 'right') inputX += 1

        let vx = 0
        let vz = 0

        if (inputX !== 0 || inputZ !== 0) {
          const cos = Math.cos(totalYaw)
          const sin = Math.sin(totalYaw)
          vx = inputX * cos + inputZ * sin
          vz = -inputX * sin + inputZ * cos
        } else if (p.clickTarget) {
          const dx = p.clickTarget.x - p.x
          const dz = p.clickTarget.z - p.z
          if (Math.hypot(dx, dz) < 0.35) {
            p.clickTarget = null
            clickRing.visible = false
          } else {
            vx = dx
            vz = dz
          }
        }

        if (vx !== 0 || vz !== 0) {
          const len = Math.hypot(vx, vz)
          const nx = vx / len
          const nz = vz / len
          sprinting =
            runFlag || keys.has('ShiftLeft') || keys.has('ShiftRight')
          const speed = sprinting ? 7.6 : 5.0

          const nextX = p.x + nx * speed * dt
          const nextZ = p.z + nz * speed * dt
          if (canStandAt(nextX, p.z, undefined, runtimeAgents)) {
            p.x = nextX
            movingPlayer = true
          }
          if (canStandAt(p.x, nextZ, undefined, runtimeAgents)) {
            p.z = nextZ
            movingPlayer = true
          }

          const targetRot = Math.atan2(nx, nz)
          let diff = targetRot - p.rotY
          while (diff > Math.PI) diff -= Math.PI * 2
          while (diff < -Math.PI) diff += Math.PI * 2
          p.rotY += diff * Math.min(1, dt * 14)

          if (movingPlayer) {
            soundEngine.playStep()
          } else {
            p.clickTarget = null
            clickRing.visible = false
          }
        }

        const dist = getDistrict3DAt(p.x, p.z)
        if (dist.id !== p.districtId) {
          p.districtId = dist.id
          propsRef.current.onDistrictChange(dist)
        }
      }

      if (playerRig) {
        playerRig.root.position.set(p.x, 0.04, p.z)
        playerRig.root.rotation.y = p.rotY
        playRigAnim(
          playerRig,
          movingPlayer ? (sprinting ? 'sprint' : 'walk') : 'idle',
          0.16,
        )
        playerRig.mixer.update(dt)
      }

      // Autonomous 3D Agents
      for (const a of runtimeAgents) {
        if (a.bubbleTimer > 0) {
          a.bubbleTimer -= dt
          if (a.bubbleTimer <= 0) a.bubbleText = null
        }
        if (a.moving) {
          const dx = a.targetX - a.x
          const dz = a.targetZ - a.z
          const dist = Math.hypot(dx, dz)
          if (dist < 0.25) {
            a.moving = false
            a.waitTimer = 2.4 + Math.random() * 2.8
            playRigAnim(a.rig, 'idle', 0.2)
          } else {
            const sp = 1.85
            const nx = a.x + (dx / dist) * sp * dt
            const nz = a.z + (dz / dist) * sp * dt
            const nearPlayer = Math.hypot(nx - p.x, nz - p.z) < 1.25
            if (!nearPlayer && canStandAt(nx, nz, a.id, runtimeAgents)) {
              a.x = nx
              a.z = nz
              const targetRot = Math.atan2(dx, dz)
              let diff = targetRot - a.rotY
              while (diff > Math.PI) diff -= Math.PI * 2
              while (diff < -Math.PI) diff += Math.PI * 2
              a.rotY += diff * Math.min(1, dt * 10)
              playRigAnim(a.rig, 'walk', 0.18)
            } else {
              a.moving = false
              a.waitTimer = 1.4
              playRigAnim(a.rig, 'idle', 0.2)
            }
          }
        } else {
          a.waitTimer -= dt
          if (a.waitTimer <= 0) {
            const ang = Math.random() * Math.PI * 2
            const rad = 0.8 + Math.random() * (a.patrolRadius - 0.5)
            const tx = a.home.x + Math.cos(ang) * rad
            const tz = a.home.z + Math.sin(ang) * rad
            if (canStandAt(tx, tz, a.id, runtimeAgents)) {
              a.targetX = tx
              a.targetZ = tz
              a.moving = true
            } else {
              a.waitTimer = 1.6
            }
          }
        }
        a.rig.root.position.set(a.x, 0.04, a.z)
        a.rig.root.rotation.y = a.rotY
        a.rig.mixer.update(dt)
      }

      // Cruising 3D Cars
      for (const car of runtimeCars) {
        const cx = car.cfg.axis === 'x' ? car.pos : car.cfg.lane
        const cz = car.cfg.axis === 'z' ? car.pos : car.cfg.lane
        const nearPlayer = Math.hypot(cx - p.x, cz - p.z) < 2.2
        if (!nearPlayer) {
          car.pos += car.cfg.direction * car.cfg.speed * dt
          if (car.pos > car.cfg.max) car.pos = car.cfg.min
          if (car.pos < car.cfg.min) car.pos = car.cfg.max
        }
        car.obj.position.x = car.cfg.axis === 'x' ? car.pos : car.cfg.lane
        car.obj.position.z = car.cfg.axis === 'z' ? car.pos : car.cfg.lane
      }

      // Live Agent Chatter
      feedTimer -= dt
      if (feedTimer <= 0 && runtimeAgents.length > 0) {
        feedTimer = 4.2 + Math.random() * 2.5
        const speaker =
          runtimeAgents[Math.floor(Math.random() * runtimeAgents.length)]
        const msg =
          speaker.idleChatter[
            Math.floor(Math.random() * speaker.idleChatter.length)
          ]
        speaker.bubbleText = msg
        speaker.bubbleTimer = 3.8
        propsRef.current.onFeedEvent({
          id: `${Date.now()}-${speaker.id}`,
          timestamp: formatClock(),
          agentName: speaker.name,
          agentId: speaker.id,
          district: speaker.district,
          accent: speaker.accent,
          message: msg,
          projectId: speaker.projectId,
        })
      }

      // Smooth Free-Orbit 3D Camera (360° yaw + pitch tilt + scroll zoom)
      const radius = 19.2 / totalZoom
      const horizDist = Math.cos(orbit.pitch) * radius
      const heightUp = Math.max(2.2, Math.sin(orbit.pitch) * radius)
      camPosTarget.set(
        p.x + Math.sin(totalYaw) * horizDist,
        heightUp,
        p.z + Math.cos(totalYaw) * horizDist,
      )
      camera.position.lerp(camPosTarget, Math.min(1, dt * (orbit.dragging ? 16 : 7.5)))
      camLookTarget.set(p.x, 1.35, p.z)
      currentLook.lerp(camLookTarget, Math.min(1, dt * 8.5))
      camera.lookAt(currentLook)

      renderer.render(scene, camera)

      // Update projected HTML labels (Agents + Speech Bubbles + You)
      labelAccum += dt
      if (labelAccum >= 0.05) {
        labelAccum = 0
        const w = container.clientWidth
        const h = container.clientHeight
        const nextLabels: ProjectedLabel[] = []

        const projectPoint = (wx: number, wy: number, wz: number) => {
          projVec.set(wx, wy, wz).project(camera)
          if (projVec.z > 1) return null
          const sx = (projVec.x * 0.5 + 0.5) * w
          const sy = (-projVec.y * 0.5 + 0.5) * h
          if (sx < -80 || sx > w + 80 || sy < -40 || sy > h + 40) return null
          return { x: sx, y: sy }
        }

        for (const a of runtimeAgents) {
          const distToCam = Math.hypot(
            a.x - camera.position.x,
            a.z - camera.position.z,
          )
          const distToPlayer = Math.hypot(a.x - p.x, a.z - p.z)
          if (distToPlayer > 14 || distToCam > 24) continue
          const pt = projectPoint(a.x, 1.45, a.z)
          if (pt) {
            nextLabels.push({
              id: a.id,
              text: a.name,
              accent: a.accent,
              x: pt.x,
              y: pt.y,
              kind: 'agent',
            })
            if (a.bubbleText && !activeDlg && distToPlayer < 11) {
              nextLabels.push({
                id: `${a.id}-bubble`,
                text: a.bubbleText,
                accent: a.accent,
                x: pt.x,
                y: pt.y - 26,
                kind: 'bubble',
              })
            }
          }
        }

        const pPt = projectPoint(p.x, 1.5, p.z)
        if (pPt) {
          nextLabels.push({
            id: 'player-tag',
            text: 'You',
            accent: '#2563eb',
            x: pPt.x,
            y: pPt.y,
            kind: 'player',
          })
        }

        setLabels(nextLabels)

        const near = findNearest()
        if (!near || activeDlg) {
          setNearbyPrompt(null)
        } else if (near.kind === 'agent') {
          setNearbyPrompt({
            label: `Talk to ${near.target.name}`,
            accent: near.target.accent,
          })
        } else {
          setNearbyPrompt({
            label: `Inspect ${near.target.name}`,
            accent: near.target.accent,
          })
        }
      }

      posAccum += dt
      if (posAccum >= 0.16) {
        posAccum = 0
        const d = getDistrict3DAt(p.x, p.z)
        propsRef.current.onPositionsTick(
          {
            x: p.x,
            z: p.z,
            districtName: d.name,
            districtSubtitle: d.subtitle,
            districtAccent: d.accent,
          },
          runtimeAgents.map((a) => ({
            id: a.id,
            name: a.name,
            x: a.x,
            z: a.z,
            accent: a.accent,
          })),
        )
      }

      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      renderer.domElement.removeEventListener('pointercancel', onPointerUp)
      renderer.domElement.removeEventListener('wheel', onWheel)
      renderer.domElement.removeEventListener('contextmenu', onContextMenu)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-sky-100 select-none dark:bg-zinc-900"
    >
      {/* Projected Agent Nameplates & Speech Bubbles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {labels.map((l) => {
          if (l.kind === 'bubble') {
            return (
              <div
                key={l.id}
                className="absolute -translate-x-1/2 -translate-y-full"
                style={{ left: l.x, top: l.y }}
              >
                <div className="rounded-lg border border-zinc-200 bg-white/95 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-zinc-800 shadow-md dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100">
                  {l.text}
                </div>
              </div>
            )
          }
          if (l.kind === 'player') {
            return (
              <div
                key={l.id}
                className="absolute -translate-x-1/2 -translate-y-full"
                style={{ left: l.x, top: l.y }}
              >
                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white shadow">
                  {l.text}
                </span>
              </div>
            )
          }
          return (
            <div
              key={l.id}
              className="absolute -translate-x-1/2 -translate-y-full"
              style={{ left: l.x, top: l.y }}
            >
              <span className="flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/90 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-zinc-800 shadow-sm backdrop-blur-xs dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-200">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: l.accent }}
                />
                {l.text}
              </span>
            </div>
          )
        })}
      </div>

      {/* Loading Splash */}
      {!ready && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-white/92 backdrop-blur-sm dark:bg-zinc-950/92">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Loading Interactive 3D World ({loadingPct}%)
          </div>
          <div className="h-1.5 w-48 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-150"
              style={{ width: `${loadingPct}%` }}
            />
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Placing buildings, project displays &amp; autonomous agents...
          </p>
        </div>
      )}

      {/* Subtle Hover / Orbit Affordance Pill (top-right inside 3D canvas) */}
      {ready && !dialogue && (
        <div className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/92 px-3 py-1 text-xs font-medium text-zinc-700 shadow-md backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/92 dark:text-zinc-200">
          {isOrbiting ? (
            <>
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Orbiting 360° · Release to lock view
            </>
          ) : hoveredTarget ? (
            <>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: hoveredTarget.accent }}
              />
              {hoveredTarget.label}
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Drag to orbit 360° · Scroll to zoom
            </>
          )}
        </div>
      )}

      {/* Interactive Nearby Action Signifier */}
      {nearbyPrompt && !dialogue && ready && (
        <button
          type="button"
          onClick={() => interactRef.current()}
          className="absolute bottom-14 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-900 shadow-lg backdrop-blur-md transition hover:scale-105 active:scale-95 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100"
        >
          <span
            className="inline-flex h-2 w-2 rounded-full"
            style={{ backgroundColor: nearbyPrompt.accent }}
          />
          <span>{nearbyPrompt.label}</span>
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            Space
          </kbd>
        </button>
      )}
    </div>
  )
}
