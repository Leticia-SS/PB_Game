import { characterOf } from '@/lib/game/engine'
import type { Game, PlayerId } from '@/lib/game/types'

type Props = { game: Game; winner: PlayerId; score: Record<PlayerId, number>; onRematch: () => void; onSwap: () => void; onEnd: () => void }

export function ResultScreen({ game, winner, score, onRematch, onSwap, onEnd }: Props) {
  const character = characterOf(game, winner)
  return (
    <div className="center">
      <div className="card result">
        <small>FIM DE COMBATE · RODADA {game.round}</small>
        <img src={character.portrait} alt="" />
        <h1>{character.name} venceu</h1>
        <p>Jogador {winner === 'p1' ? 1 : 2}</p>
        <p className="score">Placar da sessão: J1 <b>{score.p1}</b> × <b>{score.p2}</b> J2</p>
        <p className="last">{game.log.slice(-3).join(' ')}</p>
        <button className="btn" onClick={onRematch}>Revanche</button>
        <button className="btn secondary" onClick={onSwap}>Trocar personagens</button>
        <button className="link" onClick={onEnd}>Encerrar sessão</button>
      </div>
    </div>
  )
}
