'use client'
import { blockReason, canProtect, characterOf, currentPlayer, defenseMoves, unitById, unitName } from '@/lib/game/engine'
import { rules } from '@/lib/game/data'
import type { DefenseChoice, Game, Move, Range, Unit } from '@/lib/game/types'

const rangeNames: Record<Range, string> = {
  contact: 'Contact', close: 'Close', mid: 'Mid', long: 'Long', self: 'Self',
  shortDash: 'Short Dash', dash: 'Dash', longDash: 'Long Dash',
}
const rangeLabel = (range: Range) => {
  const tiles = (rules.ranges as Record<string, number>)[range]
  return tiles ? `${rangeNames[range]} · ${tiles}` : rangeNames[range]
}
const categoryNames = { physical: 'Físico', special: 'Especial', status: 'Status' }

export type Step = 'move' | 'attack' | null

type Props = {
  game: Game
  step: Step
  actorId: string
  moveId: string | null
  targets: Unit[]
  onStep: (step: Step) => void
  onActor: (id: string) => void
  onMove: (move: Move) => void
  onTarget: (unit: Unit) => void
  onDefend: (choice: DefenseChoice) => void
  onRoll: (reroll: boolean) => void
  onEnd: () => void
}

export function ActionPanel(props: Props) {
  const { game } = props
  const phase = game.phase

  if (phase.name === 'attackRoll' || phase.name === 'selfRoll' || phase.name === 'defenseRoll') {
    const roller = unitById(game, phase.name === 'selfRoll' ? phase.actorId : phase.name === 'attackRoll' ? phase.attack.actorId : phase.attack.targetId)
    const roll = phase.name === 'attackRoll' ? phase.attack.roll : phase.roll
    return (
      <div className="panel prompt">
        <h3>{unitName(game, roller)} tirou <span className="die">{roll}</span></h3>
        <p>Você está Focused: pode manter o resultado ou rolar de novo uma vez.</p>
        <div className="row">
          <button className="btn" onClick={() => props.onRoll(false)}>Manter {roll}</button>
          <button className="btn secondary" onClick={() => props.onRoll(true)}>Gastar Focused e rolar de novo</button>
        </div>
      </div>
    )
  }

  if (phase.name === 'defense') {
    const { attack } = phase
    const attacker = unitById(game, attack.actorId)
    const target = unitById(game, attack.targetId)
    const move = characterOf(game, attacker.owner).moves.find((m) => m.id === attack.moveId)!
    const options = defenseMoves(game, attack)
    return (
      <div className={`panel prompt defense ${target.owner}`}>
        <h3>{unitName(game, target)}, defenda-se!</h3>
        <p>{unitName(game, attacker)} acertou <b>{move.name}</b> com <span className="die">{attack.roll}</span>. {move.text}</p>
        <div className="row">
          <button className="btn" onClick={() => props.onDefend({ type: 'dodge' })}>Desviar (tirar mais que {attack.roll})</button>
          {options.map((m) => (
            <button key={m.id} className="btn" title={m.text} onClick={() => props.onDefend({ type: 'move', moveId: m.id })}>{m.name} ({m.min}+)</button>
          ))}
          {canProtect(game, attack) && <button className="btn" onClick={() => props.onDefend({ type: 'protect' })}>Tamashi entra na frente</button>}
          <button className="btn secondary" onClick={() => props.onDefend({ type: 'take' })}>Receber o golpe</button>
        </div>
        {target.vulnerable > 0 && <p className="warn">Vulnerável: só é possível desviar.</p>}
      </div>
    )
  }

  const player = currentPlayer(game)
  const pieces = game.units.filter((u) => u.owner === player)
  const actor = pieces.find((u) => u.id === props.actorId) ?? pieces[0]
  const moves = characterOf(game, player).moves.filter((m) => m.user === (actor.kind === 'user' ? 'self' : 'tamashi'))
  const done = game.moved && game.acted

  return (
    <div className={`panel ${player}`}>
      <div className="row between">
        <h3>
          {done ? 'Turno completo' : !game.moved && !game.acted && !props.step ? 'O que você quer fazer primeiro?' : 'Sua vez'}
        </h3>
        <button className="btn secondary" onClick={props.onEnd}>Encerrar turno</button>
      </div>
      <div className="row">
        <button className={`btn ${props.step === 'move' ? '' : 'secondary'}`} disabled={game.moved} onClick={() => props.onStep('move')}>{game.moved ? 'Movimento feito' : 'Mover'}</button>
        <button className={`btn ${props.step === 'attack' ? '' : 'secondary'}`} disabled={game.acted} onClick={() => props.onStep('attack')}>{game.acted ? 'Golpe feito' : 'Golpe'}</button>
        {props.step && pieces.length > 1 && (
          <span className="pieces">
            Quem {props.step === 'move' ? 'se move' : 'age'}:
            {pieces.map((u) => (
              <button key={u.id} className={`chip ${u.id === actor.id ? 'on' : ''}`} aria-pressed={u.id === actor.id} onClick={() => props.onActor(u.id)}>{unitName(game, u)}</button>
            ))}
          </span>
        )}
      </div>
      {props.step === 'move' && <p>Clique em um tile destacado.</p>}
      {props.step === 'attack' && (
        <div className="moves">
          {moves.map((m) => {
            const reason = blockReason(game, actor.id, m.id)
            return (
              <button key={m.id} className={`move ${m.category} ${props.moveId === m.id ? 'on' : ''}`} disabled={!!reason} onClick={() => props.onMove(m)}>
                <span className="min">{m.min}</span>
                <strong>{m.name}</strong>
                <small>{categoryNames[m.category]} · {rangeLabel(m.range)}</small>
                <span>{m.text}</span>
                {reason && <em>{reason}</em>}
              </button>
            )
          })}
        </div>
      )}
      {props.step === 'attack' && props.moveId && (
        <div className="row">
          {props.targets.map((u) => <button key={u.id} className="btn" onClick={() => props.onTarget(u)}>Atacar {unitName(game, u)}</button>)}
        </div>
      )}
    </div>
  )
}
