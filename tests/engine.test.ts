import { describe, expect, it } from 'vitest'
import { characters, getCharacter, rules } from '@/lib/game/data'
import { rollDice } from '@/lib/game/dice'
import {
  blockReason, canProtect, confirmRoll, createGame, currentPlayer, dashTiles, defend, defenseMoves,
  endTurn, isCrit, isPinch, moveTiles, moveUnit, movementOf, RuleError, unitById, useMove,
} from '@/lib/game/engine'
import { distance, neighbors, reachable } from '@/lib/game/hex'
import type { Game, Hex, Rng } from '@/lib/game/types'

/** Dado viciado: cada item é [face, lados]. */
const dice = (...faces: [number, number][]): Rng => () => {
  const next = faces.shift()
  if (!next) throw new Error('O teste pediu mais rolagens do que o previsto')
  return (next[0] - 0.5) / next[1]
}
const d20 = (n: number): [number, number] => [n, 20]

/** Luta Kurusu (J1) x Migueru (J2) com os dois a `gap` tiles. */
function duel(gap = 2): Game {
  const game = createGame('kurusu', 'migueru')
  unitById(game, 'p1').pos = { col: 10, row: 5 }
  unitById(game, 'p2').pos = { col: 10, row: 5 + gap }
  return game
}
/** Passa o turno até chegar a vez do jogador. */
const turnOf = (game: Game, id: 'p1' | 'p2') => (currentPlayer(game) === id ? game : endTurn(game))
function summon(game: Game, id: 'p1' | 'p2'): Game {
  return useMove(turnOf(game, id), id, 'evoke', null, dice(d20(10)))
}

describe('BL06 dados dos personagens', () => {
  it('há pelo menos 2 personagens, com nome e retrato', () => {
    expect(characters.length).toBeGreaterThanOrEqual(2)
    for (const c of characters) expect(c.name && c.portrait).toBeTruthy()
  })
  it('golpes têm identificador único e dados válidos', () => {
    for (const c of characters) {
      expect(new Set(c.moves.map((m) => m.id)).size).toBe(c.moves.length)
      for (const move of c.moves) {
        for (const e of [...(move.onHit ?? []), ...(move.onCrit ?? []), ...(move.onMiss ?? [])]) {
          if ('dice' in e) expect(rollDice(e.dice, () => 0)).toBeGreaterThan(0)
        }
      }
    }
  })
  it('personagem inexistente é rejeitado', () => {
    expect(() => getCharacter('ninguem')).toThrow()
  })
})

describe('BL03 tabuleiro hexagonal', () => {
  it('tem 25 x 12 tiles', () => {
    expect([rules.board.columns, rules.board.rows]).toEqual([25, 12])
  })
  it('um tile central tem 6 vizinhos a distância 1', () => {
    for (const center of [{ col: 4, row: 4 }, { col: 5, row: 4 }] as Hex[]) {
      const around = neighbors(center)
      expect(around).toHaveLength(6)
      for (const h of around) expect(distance(center, h)).toBe(1)
    }
  })
  it('não atravessa tile ocupado nem sai do mapa', () => {
    const found = reachable({ col: 0, row: 0 }, 1, [{ col: 0, row: 1 }])
    expect(found.map((r) => r.hex)).toEqual([{ col: 1, row: 0 }])
  })
})

describe('BL03 velocidade, turnos e movimento', () => {
  it('tiles = velocidade / 3, arredondado para cima', () => {
    const game = duel()
    expect(movementOf(game, 'p1')).toBe(6) // 18 / 3
    expect(movementOf(game, 'p2')).toBe(3) // (10 - 3) / 3
  })
  it('Tin Man: sem armadura, Migueru anda 4', () => {
    const game = duel()
    game.players.p2.armor = 0
    expect(movementOf(game, 'p2')).toBe(4)
  })
  it('o mais rápido começa', () => {
    expect(currentPlayer(createGame('migueru', 'kurusu'))).toBe('p2')
  })
  it('no empate começa quem tem menos vida', () => {
    let game = createGame('kurusu', 'kurusu')
    unitById(game, 'p2').hp = 3
    game = endTurn(endTurn(game))
    expect(currentPlayer(game)).toBe('p2')
  })
  it('move uma vez por turno e só dentro do alcance', () => {
    const game = duel()
    const to = moveTiles(game, 'p1')[0]
    const moved = moveUnit(game, 'p1', to)
    expect(unitById(moved, 'p1').pos).toEqual(to)
    expect(() => moveUnit(moved, 'p1', unitById(game, 'p1').pos)).toThrow(RuleError)
    expect(() => moveUnit(game, 'p1', { col: 24, row: 11 })).toThrow(RuleError)
  })
  it('não deixa jogar fora do turno', () => {
    expect(() => useMove(duel(), 'p2', 'sword-slash', 'p1', dice())).toThrow(RuleError)
  })
  it('pode golpear e depois se mover', () => {
    const after = useMove(duel(), 'p1', 'saber-slash', 'p2', dice(d20(2)))
    expect(moveTiles(after, 'p1').length).toBeGreaterThan(0)
  })
  it('as funções não alteram o estado recebido', () => {
    const game = duel()
    const copy = structuredClone(game)
    useMove(game, 'p1', 'saber-slash', 'p2', dice(d20(2)))
    endTurn(game)
    expect(game).toEqual(copy)
  })
})

describe('BL03 ataque e crítico', () => {
  it('abaixo do mínimo falha e gasta a ação', () => {
    const game = useMove(duel(), 'p1', 'saber-slash', 'p2', dice(d20(5)))
    expect(game.phase.name).toBe('turn')
    expect(game.acted).toBe(true)
    expect(() => useMove(game, 'p1', 'saber-slash', 'p2', dice(d20(20)))).toThrow(RuleError)
  })
  it('igual ao mínimo acerta e abre a defesa', () => {
    expect(useMove(duel(), 'p1', 'saber-slash', 'p2', dice(d20(6))).phase.name).toBe('defense')
  })
  it('crítico a partir de 15 no d20 e 25 no d30', () => {
    expect([isCrit(20, 14), isCrit(20, 15), isCrit(30, 24), isCrit(30, 25)]).toEqual([false, true, false, true])
  })
  it('crítico troca o dano, e a armadura absorve antes da vida', () => {
    let game = useMove(duel(), 'p1', 'saber-slash', 'p2', dice(d20(15)))
    game = defend(game, { type: 'take' }, dice([8, 8]))
    expect(game.players.p2.armor).toBe(0)
    expect(unitById(game, 'p2').hp).toBe(16)
  })
  it('fora do alcance é recusado', () => {
    expect(blockReason(duel(3), 'p1', 'saber-slash')).toBe('Fora de alcance') // close = 2
    expect(blockReason(duel(5), 'p1', 'grappling-hook')).toBeNull() // long = 5
    expect(blockReason(duel(6), 'p1', 'grappling-hook')).toBe('Fora de alcance')
  })
  it('golpe com Erro aplica o efeito de falha', () => {
    const game = useMove(turnOf(duel(), 'p2'), 'p2', 'shield-slam', 'p1', dice(d20(3)))
    expect(unitById(game, 'p2').vulnerable).toBeGreaterThan(0)
  })
  it('Dash leva o atacante até um tile ao lado do alvo', () => {
    const start = turnOf(duel(3), 'p2')
    const game = useMove(start, 'p2', 'shield-slam', 'p1', dice(d20(10)))
    expect(distance(unitById(game, 'p2').pos, unitById(game, 'p1').pos)).toBe(1)
  })
  it('Short Dash é metade e Long Dash soma 3 à velocidade', () => {
    const game = duel()
    const moves = getCharacter('migueru').moves
    const find = (id: string) => moves.find((m) => m.id === id)!
    expect(dashTiles(game, 'p2', find('shield-slam'))).toBe(2) // ceil(3.5 / 3)
    expect(dashTiles(game, 'p2', find('shiny-knight'))).toBe(4) // ceil(10 / 3)
  })
  it('vida zero encerra a luta', () => {
    const start = duel()
    unitById(start, 'p2').hp = 1
    start.players.p2.armor = 0
    const game = defend(useMove(start, 'p1', 'saber-slash', 'p2', dice(d20(7))), { type: 'take' }, dice([2, 2]))
    expect(game.phase).toEqual({ name: 'over', winner: 'p1' })
  })
  it('sanidade zero também encerra a luta', () => {
    const start = duel()
    start.players.p2.sanity = 1
    const game = defend(useMove(start, 'p1', 'tricksters-gaze', 'p2', dice(d20(7))), { type: 'take' }, dice([1, 2]))
    expect(game.phase).toEqual({ name: 'over', winner: 'p1' })
  })
})

describe('BL03 defesa', () => {
  const attacked = (roll = 10) => useMove(duel(), 'p1', 'saber-slash', 'p2', dice(d20(roll)))
  it('desvio precisa ser maior que o dado do atacante', () => {
    const tie = defend(attacked(10), { type: 'dodge' }, dice(d20(10), [2, 2]))
    expect(tie.players.p2.armor).toBe(4)
    const dodged = defend(attacked(10), { type: 'dodge' }, dice(d20(11)))
    expect(dodged.players.p2.armor).toBe(6)
  })
  it('Counter com sucesso ignora o dano', () => {
    const game = defend(attacked(), { type: 'move', moveId: 'withstand' }, dice(d20(12), [2, 2]))
    expect(game.players.p2.armor).toBe(6)
  })
  it('golpe de defesa que falha deixa o dano passar', () => {
    const game = defend(attacked(), { type: 'move', moveId: 'withstand' }, dice(d20(11), [2, 2]))
    expect(game.players.p2.armor).toBe(4)
  })
  it('Guard reduz o dano à metade', () => {
    /* nenhum golpe do piloto usa Guard; o teste monta um */
    const move = getCharacter('migueru').moves.find((m) => m.id === 'withstand')!
    move.defense = 'guard'
    try {
      const game = defend(useMove(duel(), 'p1', 'saber-slash', 'p2', dice(d20(15))), { type: 'move', moveId: 'withstand' }, dice(d20(12), [5, 8]))
      expect(game.players.p2.armor).toBe(4) // metade de 5, para baixo
    } finally {
      move.defense = 'counter'
    }
  })
  it('Vulnerável só pode desviar', () => {
    const game = attacked()
    unitById(game, 'p2').vulnerable = 1
    if (game.phase.name !== 'defense') throw new Error('esperava defesa')
    expect(defenseMoves(game, game.phase.attack)).toEqual([])
    expect(() => defend(game, { type: 'move', moveId: 'withstand' }, dice())).toThrow(RuleError)
  })
  it('Vulnerável acaba no fim do turno seguinte do afetado', () => {
    let game = defend(useMove(duel(), 'p1', 'tricksters-gaze', 'p2', dice(d20(7))), { type: 'take' }, dice([1, 2]))
    game = endTurn(game)
    expect(unitById(game, 'p2').vulnerable).toBe(1)
    game = endTurn(game)
    expect(unitById(game, 'p2').vulnerable).toBe(0)
  })
})

describe('BL03 condições', () => {
  it('Focused permite rolar de novo uma única vez', () => {
    const start = duel()
    unitById(start, 'p1').focused = true
    const rolled = useMove(start, 'p1', 'saber-slash', 'p2', dice(d20(2)))
    expect(rolled.phase.name).toBe('attackRoll')
    const again = confirmRoll(rolled, true, dice(d20(9)))
    expect(again.phase.name).toBe('defense')
    expect(unitById(again, 'p1').focused).toBe(false)
  })
  it('sem Focused a rolagem resolve direto', () => {
    expect(() => confirmRoll(duel(), true, dice())).toThrow(RuleError)
  })
  it('Quick Action devolve a ação', () => {
    const game = useMove(duel(), 'p1', 'mystic-foresee', null, dice(d20(15)))
    expect(game.acted).toBe(false)
    expect(unitById(game, 'p1').focused).toBe(true)
  })
  it('Pinch com 30% da vida ou menos', () => {
    const unit = unitById(duel(), 'p2')
    expect(isPinch({ ...unit, hp: 5 })).toBe(true) // 30% de 18 = 5,4
    expect(isPinch({ ...unit, hp: 6 })).toBe(false)
  })
  it('golpe de usuário de mana gasta 1 só se funcionar', () => {
    const start = duel()
    start.players.p1.mana = 1
    const missed = useMove(start, 'p1', 'mystic-foresee', null, dice(d20(2)))
    expect(missed.players.p1.mana).toBe(1)
    const worked = useMove(start, 'p1', 'mystic-foresee', null, dice(d20(15)))
    expect(worked.players.p1.mana).toBe(0)
    expect(blockReason(worked, 'p1', 'med-spray')).toBe('Sem mana')
  })
  it('Plate Repairs só funciona com 6 tokens ou menos', () => {
    const game = turnOf(duel(), 'p2')
    game.players.p2.armor = 7
    expect(blockReason(game, 'p2', 'plate-repairs')).toContain('6')
  })
})

describe('BL03 Tamashi', () => {
  it('Evoke coloca o Tamashi ao lado, com o HP próprio', () => {
    const game = summon(duel(), 'p1')
    const tengu = unitById(game, 'p1-tamashi')
    expect(tengu.hp).toBe(5)
    expect(distance(tengu.pos, unitById(game, 'p1').pos)).toBe(1)
  })
  it('age o usuário OU o Tamashi, e move um OU outro', () => {
    let game = endTurn(endTurn(summon(duel(), 'p1')))
    game = useMove(game, 'p1-tamashi', 'fan-strike', 'p2', dice(d20(2)))
    expect(() => useMove(game, 'p1', 'saber-slash', 'p2', dice())).toThrow(RuleError)
    game = moveUnit(game, 'p1-tamashi', moveTiles(game, 'p1-tamashi')[0])
    expect(moveTiles(game, 'p1')).toEqual([])
  })
  it('na frente do dono, pode receber o golpe', () => {
    let game = summon(duel(), 'p2')
    game = turnOf(endTurn(game), 'p1')
    game = useMove(game, 'p1', 'saber-slash', 'p2', dice(d20(7)))
    if (game.phase.name !== 'defense') throw new Error('esperava defesa')
    expect(canProtect(game, game.phase.attack)).toBe(true)
    game = defend(game, { type: 'protect' }, dice([2, 2]))
    expect(unitById(game, 'p2-tamashi').hp).toBe(8)
    expect(game.players.p2.armor).toBe(6)
  })
  it('se morrer, o dono sobrevive e espera X turnos (X = HP do Tamashi)', () => {
    let game = summon(duel(), 'p1')
    unitById(game, 'p1-tamashi').hp = 1
    game = endTurn(game)
    game = useMove(game, 'p2', 'sword-slash', 'p1-tamashi', dice(d20(7)))
    game = defend(game, { type: 'take' }, dice([4, 4]))
    expect(game.units.some((u) => u.id === 'p1-tamashi')).toBe(false)
    expect(game.phase.name).toBe('turn')
    expect(game.players.p1.tamashiCooldown).toBe(5)
    game = endTurn(game)
    expect(blockReason(game, 'p1', 'evoke')).toContain('5')
    for (let i = 0; i < 10; i++) game = endTurn(game)
    expect(game.players.p1.tamashiCooldown).toBe(0)
  })
})

describe('revisão: falhas encontradas no código gerado', () => {
  it('Vulnerável não pode usar o Tamashi para se defender', () => {
    let game = summon(duel(), 'p2')
    game = turnOf(endTurn(game), 'p1')
    unitById(game, 'p2').vulnerable = 1
    game = useMove(game, 'p1', 'saber-slash', 'p2', dice(d20(7)))
    if (game.phase.name !== 'defense') throw new Error('esperava defesa')
    expect(canProtect(game, game.phase.attack)).toBe(false)
  })
  it('Tamashi que morre no turno do dono também espera X turnos completos', () => {
    let game = summon(duel(), 'p1')
    game = endTurn(endTurn(game))
    unitById(game, 'p1-tamashi').hp = 1
    unitById(game, 'p1-tamashi').pos = { col: 10, row: 6 }
    game = useMove(game, 'p1-tamashi', 'fan-strike', 'p2', dice(d20(7)))
    /* o Counter do Cloak não existe para o Migueru: força o dano de volta */
    const cloak = getCharacter('migueru').moves.find((m) => m.id === 'withstand')!
    cloak.onHit = [{ type: 'damage', dice: '1d2' }]
    try {
      game = defend(game, { type: 'move', moveId: 'withstand' }, dice(d20(13), [2, 2], [2, 2]))
    } finally {
      delete cloak.onHit
    }
    expect(game.units.some((u) => u.id === 'p1-tamashi')).toBe(false)
    game = endTurn(game) // fim do turno em que morreu
    expect(game.players.p1.tamashiCooldown).toBe(5)
  })
})
