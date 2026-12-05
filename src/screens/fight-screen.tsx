'use client'
import { useState } from 'react'
import { ActionPanel, type Step } from '@/components/action-panel'
import { BattleLog, Clock } from '@/components/battle-info'
import { Board } from '@/components/board'
import { ErrorBoundary } from '@/components/error-boundary'
import { Hud } from '@/components/hud'
import {
  confirmRoll, createGame, currentPlayer, defend, endTurn, moveTiles, moveUnit, RuleError, targetsFor, useMove as playMove,
} from '@/lib/game/engine'
import type { Game, Move, PlayerId, Unit } from '@/lib/game/types'
import { logError } from '@/lib/log'

type Props = { p1: string; p2: string; onFinish: (game: Game, winner: PlayerId) => void; onCrash: () => void; onQuit: () => void }

export function FightScreen({ p1, p2, onFinish, onCrash, onQuit }: Props) {
  const [game, setGame] = useState(() => createGame(p1, p2))
  const [step, setStep] = useState<Step>(null)
  const [actor, setActor] = useState<string | null>(null)
  const [moveId, setMoveId] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  if (typeof window !== 'undefined' && window.location.search.includes('erro=combate') && game.moved) {
    throw new Error('Erro simulado no combate')
  }

  const player = currentPlayer(game)
  const actorId = game.units.some((u) => u.id === actor && u.owner === player) ? actor! : player
  const targets = step === 'attack' && moveId && game.phase.name === 'turn' && !game.acted ? targetsFor(game, actorId, moveId) : []

  /* Erro de regra vira aviso; qualquer outro erro volta para a seleção (BL04). */
  const run = (change: () => Game) => {
    try {
      const next = change()
      setGame(next)
      setMessage(null)
      setMoveId(null)
      if (next.phase.name === 'over') onFinish(next, next.phase.winner)
    } catch (error) {
      if (error instanceof RuleError) return setMessage(error.message)
      logError('combate', error)
      onCrash()
    }
  }

  const choose = (move: Move) => {
    if (move.target === 'self') run(() => playMove(game, actorId, move.id, null, Math.random))
    else setMoveId(move.id)
  }
  const attack = (unit: Unit) => moveId && run(() => playMove(game, actorId, moveId, unit.id, Math.random))
  const finishTurn = () => {
    setStep(null)
    setActor(null)
    run(() => endTurn(game))
  }

  return (
    <div className="fight">
      <div className="top">
        <Hud game={game} id="p1" />
        <div className="turn-info">
          <small>RODADA</small>
          <strong>{game.round}</strong>
          <ErrorBoundary origin="cronometro"><Clock /></ErrorBoundary>
          <button className="link" onClick={onQuit}>Sair</button>
        </div>
        <Hud game={game} id="p2" />
      </div>
      <p className="announce" role="status">{message ?? game.log[game.log.length - 1]}</p>
      <div className="arena">
        <Board
          game={game}
          selectedUnit={step ? actorId : null}
          reachable={step === 'move' ? moveTiles(game, actorId) : []}
          targets={targets.map((u) => u.id)}
          onTile={(hex) => run(() => moveUnit(game, actorId, hex))}
          onUnit={attack}
        />
        <ErrorBoundary origin="historico" fallback={<aside className="log"><p>Histórico indisponível. A partida continua.</p></aside>}>
          <BattleLog entries={game.log} />
        </ErrorBoundary>
      </div>
      <ActionPanel
        game={game}
        step={step}
        actorId={actorId}
        moveId={moveId}
        targets={targets}
        onStep={(s) => { setStep(s); setMoveId(null) }}
        onActor={(id) => { setActor(id); setMoveId(null) }}
        onMove={choose}
        onTarget={attack}
        onDefend={(choice) => run(() => defend(game, choice, Math.random))}
        onRoll={(reroll) => run(() => confirmRoll(game, reroll, Math.random))}
        onEnd={finishTurn}
      />
    </div>
  )
}
