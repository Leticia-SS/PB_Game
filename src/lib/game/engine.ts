import { getCharacter, rules } from './data'
import { rollDice, rollDie } from './dice'
import { distance, neighbors, reachable, sameHex } from './hex'
import type {
  DefenseChoice, DefenseRollChoice, Effect, Game, Hex, Move, PendingAttack, PlayerId, Rng, Unit,
} from './types'

/** Erro de regra: a ação pedida não é permitida. */
export class RuleError extends Error {}

function fail(message: string): never {
  throw new RuleError(message)
}

export const opponentOf = (id: PlayerId): PlayerId => (id === 'p1' ? 'p2' : 'p1')
export const currentPlayer = (game: Game): PlayerId => game.order[game.turnIndex]
export const characterOf = (game: Game, id: PlayerId) => getCharacter(game.players[id].characterId)

export function unitById(game: Game, id: string): Unit {
  return game.units.find((u) => u.id === id) ?? fail('Essa peça não está no campo.')
}
export const userOf = (game: Game, id: PlayerId) => unitById(game, id)
export const tamashiOf = (game: Game, id: PlayerId) =>
  game.units.find((u) => u.owner === id && u.kind === 'tamashi')

export function unitName(game: Game, unit: Unit): string {
  const character = characterOf(game, unit.owner)
  const name = unit.kind === 'user' ? character.name : character.tamashi!.name
  return `${name} (J${unit.owner === 'p1' ? 1 : 2})`
}

export function isPinch(unit: Unit) {
  return unit.hp <= unit.maxHp * rules.pinchRatio
}

/* ---------- velocidade e ordem dos turnos ---------- */

export function effectiveSpeed(game: Game, id: PlayerId): number {
  const character = characterOf(game, id)
  const penalty = character.armorSlows ? Math.floor(game.players[id].armor / 2) : 0
  return Math.max(0, character.speed - penalty)
}

const tilesFor = (speed: number) => Math.ceil(speed / rules.speedPerTile)
export const movementOf = (game: Game, id: PlayerId) => tilesFor(effectiveSpeed(game, id))

export function dashTiles(game: Game, id: PlayerId, move: Move): number {
  const speed = effectiveSpeed(game, id)
  if (move.range === 'shortDash') return tilesFor(speed * rules.shortDashFactor)
  if (move.range === 'longDash') return tilesFor(speed + rules.longDashSpeedBonus)
  if (move.range === 'dash') return tilesFor(speed)
  return 0
}

/** Mais rápido primeiro; no empate, quem tem menos vida; persistindo, J1. */
function turnOrder(game: Game): PlayerId[] {
  return (['p1', 'p2'] as PlayerId[]).sort(
    (a, b) =>
      effectiveSpeed(game, b) - effectiveSpeed(game, a) || userOf(game, a).hp - userOf(game, b).hp,
  )
}

export function createGame(p1: string, p2: string): Game {
  const player = (characterId: string) => {
    const c = getCharacter(characterId)
    return { characterId, sanity: c.sanity, armor: c.armor, mana: c.mana ?? null, tamashiCooldown: 0 }
  }
  const unit = (owner: PlayerId, characterId: string): Unit => {
    const { hp } = getCharacter(characterId)
    return { id: owner, owner, kind: 'user', hp, maxHp: hp, pos: { ...rules.board.spawns[owner] }, vulnerable: 0, focused: false }
  }
  const game: Game = {
    players: { p1: player(p1), p2: player(p2) },
    units: [unit('p1', p1), unit('p2', p2)],
    round: 1, order: ['p1', 'p2'], turnIndex: 0, moved: false, acted: false,
    phase: { name: 'turn' }, log: [],
  }
  game.order = turnOrder(game)
  game.log.push(`Começa a luta. ${unitName(game, userOf(game, game.order[0]))} age primeiro.`)
  return game
}

/* ---------- movimento ---------- */

function assertOwnTurn(game: Game, unit: Unit) {
  if (game.phase.name !== 'turn') fail('Resolva a rolagem em andamento primeiro.')
  if (unit.owner !== currentPlayer(game)) fail('Não é o turno desse jogador.')
}

export function moveTiles(game: Game, unitId: string): Hex[] {
  const unit = unitById(game, unitId)
  if (game.phase.name !== 'turn' || game.moved || unit.owner !== currentPlayer(game)) return []
  return reachable(unit.pos, movementOf(game, unit.owner), game.units.map((u) => u.pos)).map((r) => r.hex)
}

export function moveUnit(game: Game, unitId: string, to: Hex): Game {
  const next = structuredClone(game)
  const unit = unitById(next, unitId)
  assertOwnTurn(next, unit)
  if (next.moved) fail('Você já se moveu neste turno.')
  if (!moveTiles(game, unitId).some((h) => sameHex(h, to))) fail('Esse tile está fora do alcance.')
  unit.pos = { ...to }
  next.moved = true
  next.log.push(`${unitName(next, unit)} se moveu.`)
  return next
}

/* ---------- golpes disponíveis ---------- */

function moveOf(game: Game, unit: Unit, moveId: string): Move {
  const owner = unit.kind === 'user' ? 'self' : 'tamashi'
  return (
    characterOf(game, unit.owner).moves.find((m) => m.id === moveId && m.user === owner) ??
    fail('Essa peça não conhece esse golpe.')
  )
}

/** Onde o atacante precisa parar para acertar com um Dash; null se não chega. */
function dashDestination(game: Game, actor: Unit, move: Move, target: Unit): Hex | null {
  if (distance(actor.pos, target.pos) <= rules.dashReach) return actor.pos
  const options = reachable(actor.pos, dashTiles(game, actor.owner, move), game.units.map((u) => u.pos))
    .filter((r) => distance(r.hex, target.pos) <= rules.dashReach)
    .sort((a, b) => a.steps - b.steps)
  return options[0]?.hex ?? null
}

function inRange(game: Game, actor: Unit, move: Move, target: Unit): boolean {
  if (move.range === 'self') return actor.id === target.id
  if (move.range === 'dash' || move.range === 'shortDash' || move.range === 'longDash') {
    return dashDestination(game, actor, move, target) !== null
  }
  return distance(actor.pos, target.pos) <= rules.ranges[move.range]
}

export function targetsFor(game: Game, actorId: string, moveId: string): Unit[] {
  const actor = unitById(game, actorId)
  const move = moveOf(game, actor, moveId)
  if (move.target !== 'enemy') return []
  return game.units.filter((u) => u.owner !== actor.owner && inRange(game, actor, move, u))
}

/** Motivo pelo qual o golpe não pode ser usado agora, ou null se pode. */
export function blockReason(game: Game, actorId: string, moveId: string): string | null {
  const actor = unitById(game, actorId)
  const move = moveOf(game, actor, moveId)
  const player = game.players[actor.owner]
  if (game.acted) return 'Ação já usada neste turno'
  if (move.target === 'defense') return 'Golpe de defesa: aparece quando você é atacada'
  if (player.mana !== null && player.mana < 1) return 'Sem mana'
  if (move.maxArmor !== undefined && player.armor > move.maxArmor) return `Só com ${move.maxArmor} Armor Tokens ou menos`
  if (move.onHit?.some((e) => e.type === 'summon')) {
    if (tamashiOf(game, actor.owner)) return 'O Tamashi já está em campo'
    if (player.tamashiCooldown > 0) return `Tamashi volta em ${player.tamashiCooldown} turno(s)`
    if (freeNeighbors(game, actor).length === 0) return 'Não há tile livre ao lado'
  }
  if (move.target === 'enemy' && targetsFor(game, actorId, moveId).length === 0) return 'Fora de alcance'
  return null
}

/* ---------- efeitos ---------- */

function freeNeighbors(game: Game, unit: Unit): Hex[] {
  return neighbors(unit.pos).filter((h) => !game.units.some((u) => sameHex(u.pos, h)))
}

function setVulnerable(game: Game, unit: Unit) {
  /* aplicada no próprio turno, precisa sobreviver ao fim deste turno */
  unit.vulnerable = unit.owner === currentPlayer(game) ? 2 : 1
  game.log.push(`${unitName(game, unit)} está Vulnerável.`)
}

function removeIfDown(game: Game, unit: Unit) {
  if (game.phase.name === 'over') return
  const player = game.players[unit.owner]
  if (unit.kind === 'user' && (unit.hp <= 0 || player.sanity <= 0)) {
    const winner = opponentOf(unit.owner)
    game.phase = { name: 'over', winner }
    game.log.push(`${unitName(game, unit)} caiu. Vitória de ${unitName(game, userOf(game, winner))}!`)
  } else if (unit.kind === 'tamashi' && unit.hp <= 0) {
    game.log.push(`${unitName(game, unit)} foi derrotado.`)
    /* se morrer no turno do dono, o fim deste turno não pode contar na espera */
    player.tamashiCooldown = unit.maxHp + (unit.owner === currentPlayer(game) ? 1 : 0)
    game.units = game.units.filter((u) => u.id !== unit.id)
  }
}

function dealDamage(game: Game, target: Unit, amount: number) {
  const player = game.players[target.owner]
  const absorbed = target.kind === 'user' ? Math.min(player.armor, amount) : 0
  player.armor -= absorbed
  target.hp = Math.max(0, target.hp - (amount - absorbed))
  const armorText = absorbed ? ` (${absorbed} na armadura)` : ''
  game.log.push(`${unitName(game, target)} sofreu ${amount} de dano${armorText}.`)
  removeIfDown(game, target)
}

type Mitigation = 'none' | 'guard' | 'counter'

function applyEffects(game: Game, effects: Effect[], source: Unit, target: Unit, rng: Rng, mitigation: Mitigation = 'none') {
  const reduce = (n: number) => (mitigation === 'counter' ? 0 : mitigation === 'guard' ? Math.floor(n / 2) : n)
  for (const effect of effects) {
    if (game.phase.name === 'over') return
    const sourcePlayer = game.players[source.owner]
    switch (effect.type) {
      case 'damage': {
        const amount = reduce(rollDice(effect.dice, rng))
        if (game.units.includes(target) && amount > 0) dealDamage(game, target, amount)
        break
      }
      case 'sanity': {
        /* Tamashi não tem sanidade própria: o efeito só vale no personagem */
        const amount = reduce(rollDice(effect.dice, rng))
        if (target.kind === 'user' && amount > 0) {
          const player = game.players[target.owner]
          player.sanity = Math.max(0, player.sanity - amount)
          game.log.push(`${unitName(game, target)} perdeu ${amount} de sanidade.`)
          removeIfDown(game, target)
        }
        break
      }
      case 'heal': {
        const amount = Math.min(rollDice(effect.dice, rng), source.maxHp - source.hp)
        source.hp += amount
        game.log.push(`${unitName(game, source)} recuperou ${amount} de vida.`)
        break
      }
      case 'armor': {
        const amount = rollDice(effect.dice, rng)
        sourcePlayer.armor += amount
        game.log.push(`${unitName(game, source)} recuperou ${amount} Armor Token(s).`)
        break
      }
      case 'vulnerable': {
        const who = effect.to === 'self' ? source : target
        if (game.units.includes(who)) setVulnerable(game, who)
        break
      }
      case 'focus':
        source.focused = true
        game.log.push(`${unitName(game, source)} está Focused.`)
        break
      case 'quick':
        game.acted = false
        game.log.push('Quick Action: há mais uma ação neste turno.')
        break
      case 'summon': {
        const enemy = userOf(game, opponentOf(source.owner))
        const pos = freeNeighbors(game, source).sort((a, b) => distance(a, enemy.pos) - distance(b, enemy.pos))[0]
        const { hp } = characterOf(game, source.owner).tamashi!
        const tamashi: Unit = { id: `${source.owner}-tamashi`, owner: source.owner, kind: 'tamashi', hp, maxHp: hp, pos, vulnerable: 0, focused: false }
        game.units.push(tamashi)
        game.log.push(`${unitName(game, tamashi)} entrou em campo.`)
        break
      }
    }
  }
}

const dieOf = (game: Game, unit: Unit) => characterOf(game, unit.owner).die
export const isCrit = (die: number, roll: number) => roll >= (rules.critFrom as Record<string, number>)[String(die)]
const hitEffects = (die: number, move: Move, roll: number) =>
  (isCrit(die, roll) && move.onCrit) || move.onHit || []

function spendMana(game: Game, owner: PlayerId) {
  const player = game.players[owner]
  if (player.mana !== null) player.mana -= 1
}

function logRoll(game: Game, unit: Unit, label: string, roll: number, success: boolean) {
  const result = !success ? 'falhou' : isCrit(dieOf(game, unit), roll) ? 'CRÍTICO' : 'sucesso'
  game.log.push(`${unitName(game, unit)} · ${label}: tirou ${roll} (${result}).`)
}

/* ---------- agir ---------- */

export function useMove(game: Game, actorId: string, moveId: string, targetId: string | null, rng: Rng): Game {
  const next = structuredClone(game)
  const actor = unitById(next, actorId)
  assertOwnTurn(next, actor)
  const reason = blockReason(next, actorId, moveId)
  if (reason) fail(reason)
  const move = moveOf(next, actor, moveId)
  next.acted = true
  const roll = rollDie(dieOf(next, actor), rng)

  if (move.target === 'self') {
    next.phase = { name: 'selfRoll', actorId, moveId, roll }
    if (!actor.focused) resolveSelf(next, rng)
    return next
  }

  const target = targetsFor(next, actorId, moveId).find((u) => u.id === targetId) ?? fail('Alvo inválido.')
  if (move.range.toLowerCase().includes('dash')) actor.pos = { ...dashDestination(next, actor, move, target)! }
  next.phase = { name: 'attackRoll', attack: { actorId, moveId, targetId: target.id, roll } }
  if (!actor.focused) resolveAttackRoll(next, rng)
  return next
}

function resolveSelf(game: Game, rng: Rng) {
  if (game.phase.name !== 'selfRoll') return
  const { actorId, moveId, roll } = game.phase
  const actor = unitById(game, actorId)
  const move = moveOf(game, actor, moveId)
  const success = roll >= move.min
  logRoll(game, actor, move.name, roll, success)
  game.phase = { name: 'turn' }
  if (success) {
    spendMana(game, actor.owner)
    applyEffects(game, hitEffects(dieOf(game, actor), move, roll), actor, actor, rng)
  } else {
    applyEffects(game, move.onMiss ?? [], actor, actor, rng)
  }
}

function resolveAttackRoll(game: Game, rng: Rng) {
  if (game.phase.name !== 'attackRoll') return
  const { attack } = game.phase
  const actor = unitById(game, attack.actorId)
  const move = moveOf(game, actor, attack.moveId)
  const success = attack.roll >= move.min
  logRoll(game, actor, move.name, attack.roll, success)
  if (success) {
    game.phase = { name: 'defense', attack }
  } else {
    game.phase = { name: 'turn' }
    applyEffects(game, move.onMiss ?? [], actor, unitById(game, attack.targetId), rng)
  }
}

/* ---------- defender ---------- */

/** Tamashi ao lado do dono e mais perto do atacante pode receber o golpe. */
export function canProtect(game: Game, attack: PendingAttack): boolean {
  const target = unitById(game, attack.targetId)
  const actor = unitById(game, attack.actorId)
  const tamashi = tamashiOf(game, target.owner)
  return (
    target.kind === 'user' && target.vulnerable === 0 && !!tamashi &&
    distance(tamashi.pos, target.pos) === 1 &&
    distance(tamashi.pos, actor.pos) < distance(target.pos, actor.pos)
  )
}

export function defenseMoves(game: Game, attack: PendingAttack): Move[] {
  const target = unitById(game, attack.targetId)
  const actor = unitById(game, attack.actorId)
  const player = game.players[target.owner]
  if (target.vulnerable > 0 || (player.mana !== null && player.mana < 1)) return []
  const kind = target.kind === 'user' ? 'self' : 'tamashi'
  return characterOf(game, target.owner).moves.filter(
    (m) => m.target === 'defense' && m.user === kind &&
      (m.range === 'self' || distance(target.pos, actor.pos) <= rules.ranges[m.range as keyof typeof rules.ranges]),
  )
}

function landAttack(game: Game, attack: PendingAttack, rng: Rng, mitigation: Mitigation = 'none') {
  const actor = unitById(game, attack.actorId)
  const move = moveOf(game, actor, attack.moveId)
  const target = unitById(game, attack.targetId)
  spendMana(game, actor.owner)
  applyEffects(game, hitEffects(dieOf(game, actor), move, attack.roll), actor, target, rng, mitigation)
}

export function defend(game: Game, choice: DefenseChoice, rng: Rng): Game {
  const next = structuredClone(game)
  if (next.phase.name !== 'defense') fail('Não há ataque para defender.')
  const { attack } = next.phase
  const target = unitById(next, attack.targetId)

  if (choice.type === 'take' || choice.type === 'protect') {
    let final = attack
    if (choice.type === 'protect') {
      if (!canProtect(next, attack)) fail('O Tamashi não está na frente.')
      const tamashi = tamashiOf(next, target.owner)!
      next.log.push(`${unitName(next, tamashi)} entrou na frente.`)
      final = { ...attack, targetId: tamashi.id }
    }
    next.phase = { name: 'turn' }
    landAttack(next, final, rng)
    return next
  }

  if (choice.type === 'move' && !defenseMoves(next, attack).some((m) => m.id === choice.moveId)) {
    fail('Esse golpe de defesa não está disponível.')
  }
  const roll = rollDie(dieOf(next, target), rng)
  next.phase = { name: 'defenseRoll', attack, choice, roll }
  if (!target.focused) resolveDefenseRoll(next, rng)
  return next
}

function resolveDefenseRoll(game: Game, rng: Rng) {
  if (game.phase.name !== 'defenseRoll') return
  const { attack, choice, roll } = game.phase
  const target = unitById(game, attack.targetId)
  const actor = unitById(game, attack.actorId)
  const attackMove = moveOf(game, actor, attack.moveId)
  game.phase = { name: 'turn' }
  resolveDefense(game, choice, roll, attack, target, actor, attackMove, rng)
}

function resolveDefense(game: Game, choice: DefenseRollChoice, roll: number, attack: PendingAttack, target: Unit, actor: Unit, attackMove: Move, rng: Rng) {
  if (choice.type === 'dodge') {
    const dodged = roll > attack.roll
    logRoll(game, target, `Desvio contra ${attack.roll}`, roll, dodged)
    if (dodged) applyEffects(game, attackMove.onMiss ?? [], actor, target, rng)
    else landAttack(game, attack, rng)
    return
  }
  const move = moveOf(game, target, choice.moveId)
  const success = roll >= move.min
  logRoll(game, target, move.name, roll, success)
  if (!success) return landAttack(game, attack, rng)
  spendMana(game, target.owner)
  landAttack(game, attack, rng, move.defense)
  /* efeitos do golpe de defesa: o "alvo" deles é o atacante */
  if (game.phase.name !== 'over') applyEffects(game, hitEffects(dieOf(game, target), move, roll), target, actor, rng)
}

/** Mantém a rolagem ou gasta Focused para rolar de novo, uma vez. */
export function confirmRoll(game: Game, reroll: boolean, rng: Rng): Game {
  const next = structuredClone(game)
  const phase = next.phase
  if (phase.name !== 'attackRoll' && phase.name !== 'selfRoll' && phase.name !== 'defenseRoll') {
    fail('Não há rolagem para confirmar.')
  }
  const rollerId =
    phase.name === 'selfRoll' ? phase.actorId : phase.name === 'attackRoll' ? phase.attack.actorId : phase.attack.targetId
  const roller = unitById(next, rollerId)
  if (reroll) {
    if (!roller.focused) fail('Só quem está Focused pode rolar de novo.')
    roller.focused = false
    const roll = rollDie(dieOf(next, roller), rng)
    next.log.push(`${unitName(next, roller)} gastou Focused para rolar de novo.`)
    if (phase.name === 'attackRoll') phase.attack.roll = roll
    else phase.roll = roll
  }
  resolveSelf(next, rng)
  resolveAttackRoll(next, rng)
  resolveDefenseRoll(next, rng)
  return next
}

/* ---------- fim do turno ---------- */

export function endTurn(game: Game): Game {
  const next = structuredClone(game)
  if (next.phase.name !== 'turn') fail('Resolva a ação em andamento primeiro.')
  const ending = currentPlayer(next)
  for (const unit of next.units) {
    if (unit.owner === ending && unit.vulnerable > 0) unit.vulnerable -= 1
  }
  const player = next.players[ending]
  if (player.tamashiCooldown > 0) player.tamashiCooldown -= 1
  if (next.turnIndex + 1 < next.order.length) {
    next.turnIndex += 1
  } else {
    next.round += 1
    next.turnIndex = 0
    next.order = turnOrder(next)
  }
  next.moved = false
  next.acted = false
  next.log.push(`Turno de ${unitName(next, userOf(next, currentPlayer(next)))}.`)
  return next
}
