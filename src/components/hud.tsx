'use client'
import { characterOf, currentPlayer, effectiveSpeed, isPinch, movementOf, tamashiOf, userOf } from '@/lib/game/engine'
import type { Game, PlayerId } from '@/lib/game/types'

export function Hud({ game, id }: { game: Game; id: PlayerId }) {
  const character = characterOf(game, id)
  const player = game.players[id]
  const unit = userOf(game, id)
  const tamashi = tamashiOf(game, id)
  const active = game.phase.name !== 'over' && currentPlayer(game) === id
  return (
    <section className={`hud ${id} ${active ? 'active' : ''}`} aria-label={`Jogador ${id === 'p1' ? 1 : 2}`}>
      <img src={character.portrait} alt="" />
      <div>
        <h2>{character.name} <small>J{id === 'p1' ? 1 : 2}{active ? ' · SEU TURNO' : ''}</small></h2>
        <ul className="stats">
          <li title="Vida">❤️ <b data-stat="hp">{unit.hp}</b>/{unit.maxHp}</li>
          <li title="Sanidade">🧠 <b>{player.sanity}</b>/{character.sanity}</li>
          <li title="Velocidade e tiles por movimento">💨 <b>{effectiveSpeed(game, id)}</b> ({movementOf(game, id)} tiles)</li>
          {character.armor > 0 && <li title="Armor Tokens">🛡️ <b>{player.armor}</b></li>}
          {player.mana !== null && <li title="Mana">🔷 <b>{player.mana}</b></li>}
          {character.tamashi && (
            <li title="Tamashi">
              🪬 {tamashi ? <><b>{tamashi.hp}</b>/{tamashi.maxHp}</> : player.tamashiCooldown > 0 ? `volta em ${player.tamashiCooldown}` : 'não invocado'}
            </li>
          )}
        </ul>
        <div className="badges">
          {unit.vulnerable > 0 && <span>Vulnerável</span>}
          {unit.focused && <span>Focused</span>}
          {isPinch(unit) && <span>Pinch</span>}
          {tamashi && tamashi.vulnerable > 0 && <span>{character.tamashi!.name} vulnerável</span>}
          {tamashi?.focused && <span>{character.tamashi!.name} focused</span>}
        </div>
      </div>
    </section>
  )
}
