export type PlayerId = 'p1' | 'p2'
export type Hex = { col: number; row: number }
export type Range = 'contact' | 'close' | 'mid' | 'long' | 'self' | 'shortDash' | 'dash' | 'longDash'

export type Effect =
  | { type: 'damage' | 'sanity' | 'heal' | 'armor'; dice: string }
  | { type: 'vulnerable'; to: 'self' | 'target' }
  | { type: 'focus' | 'summon' | 'quick' }

export type Move = {
  id: string
  name: string
  /** quem usa o golpe: o personagem ou o Tamashi dele */
  user: 'self' | 'tamashi'
  category: 'physical' | 'special' | 'status'
  range: Range
  min: number
  text: string
  target: 'enemy' | 'self' | 'defense'
  defense?: 'counter' | 'guard'
  maxArmor?: number
  onHit?: Effect[]
  onCrit?: Effect[]
  onMiss?: Effect[]
}

export type Character = {
  id: string
  name: string
  title: string
  universe: string
  portrait: string
  types: string[]
  hp: number
  sanity: number
  speed: number
  die: number
  mana?: number
  armor: number
  armorSlows?: boolean
  passive?: string
  tamashi?: { name: string; portrait: string; hp: number }
  moves: Move[]
}

export type Unit = {
  id: string
  owner: PlayerId
  kind: 'user' | 'tamashi'
  hp: number
  maxHp: number
  pos: Hex
  /** quantos finais de turno do dono faltam para a condição acabar */
  vulnerable: number
  focused: boolean
}

export type Player = {
  characterId: string
  sanity: number
  armor: number
  mana: number | null
  tamashiCooldown: number
}

export type PendingAttack = { actorId: string; moveId: string; targetId: string; roll: number }

export type Phase =
  | { name: 'turn' }
  | { name: 'attackRoll'; attack: PendingAttack }
  | { name: 'selfRoll'; actorId: string; moveId: string; roll: number }
  | { name: 'defense'; attack: PendingAttack }
  | { name: 'defenseRoll'; attack: PendingAttack; choice: DefenseRollChoice; roll: number }
  | { name: 'over'; winner: PlayerId }

export type DefenseRollChoice = { type: 'dodge' } | { type: 'move'; moveId: string }
export type DefenseChoice = DefenseRollChoice | { type: 'take' } | { type: 'protect' }

export type Game = {
  players: Record<PlayerId, Player>
  units: Unit[]
  round: number
  order: PlayerId[]
  turnIndex: number
  moved: boolean
  acted: boolean
  phase: Phase
  log: string[]
}

export type Rng = () => number
