export type Direction = 'down' | 'up' | 'left' | 'right'

export type DistrictId =
  | 'square'
  | 'lakehouse'
  | 'voice'
  | 'analytics'
  | 'park'

export type TimeOfDay = 'day' | 'golden' | 'dusk'

export type DsTab = 'dex' | 'map' | 'feed' | 'chat' | 'card'

export type SpriteId = 0 | 1 | 2 | 3 | 4 | 5

export type TileRef = {
  sheet: 'main' | 'bonus'
  col: number
  row: number
}

export type DistrictZone = {
  id: DistrictId
  name: string
  subtitle: string
  accent: string
  bounds: { x: number; y: number; w: number; h: number }
  spawn: { x: number; y: number }
}

export type ProjectStats = {
  impact: number
  autonomy: number
  scale: number
  craft: number
}

export type BuildingPoi = {
  id: string
  name: string
  shortLabel: string
  district: DistrictId
  doorTile: { x: number; y: number }
  signTile?: { x: number; y: number }
  bounds: { x: number; y: number; w: number; h: number }
  accent: string
  projectIds: string[]
  greeting: string
  badgeText: string
}

export type AgentNpcConfig = {
  id: string
  name: string
  role: string
  level: number
  spriteId: SpriteId
  district: DistrictId
  homeTile: { x: number; y: number }
  patrolRadius: number
  facing: Direction
  projectId?: string
  isProfessor?: boolean
  emote: string
  idleChatter: string[]
  dialogue: string[]
  accent: string
}

export type AgentRuntime = AgentNpcConfig & {
  x: number // pixel coords in tile space (tile * 16)
  y: number
  targetX: number
  targetY: number
  moving: boolean
  animFrame: number
  animTimer: number
  waitTimer: number
  activeEmote: string | null
  emoteTimer: number
  bubbleText: string | null
  bubbleTimer: number
}

export type SignPoi = {
  id: string
  tile: { x: number; y: number }
  title: string
  lines: string[]
  district: DistrictId
}

export type ActiveDialogue = {
  speaker: string
  role: string
  level?: number
  accent: string
  lines: string[]
  lineIndex: number
  projectId?: string
  relatedProjectIds?: string[]
  isProfessor?: boolean
}

export type FeedEvent = {
  id: string
  timestamp: string
  agentName: string
  agentId: string
  district: DistrictId
  accent: string
  message: string
  projectId?: string
}

export type GymBadge = {
  id: string
  name: string
  subtitle: string
  color: string
  icon: string
}
