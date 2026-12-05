'use client'
import { rules } from '@/lib/game/data'
import { characterOf, unitName } from '@/lib/game/engine'
import { hexKey } from '@/lib/game/hex'
import type { Game, Hex, Unit } from '@/lib/game/types'

const R = 20
const H = Math.sqrt(3) * R
const center = ({ col, row }: Hex) => ({ x: R + col * 1.5 * R, y: H / 2 + row * H + (col & 1 ? H / 2 : 0) })
const corners = [0, 60, 120, 180, 240, 300]
  .map((deg) => `${(R - 1.2) * Math.cos((deg * Math.PI) / 180)},${(R - 1.2) * Math.sin((deg * Math.PI) / 180)}`)
  .join(' ')
const WIDTH = 2 * R + (rules.board.columns - 1) * 1.5 * R
const HEIGHT = (rules.board.rows + 0.5) * H
const tiles: Hex[] = Array.from({ length: rules.board.columns }, (_, col) =>
  Array.from({ length: rules.board.rows }, (_, row) => ({ col, row })),
).flat()

type Props = {
  game: Game
  reachable: Hex[]
  targets: string[]
  selectedUnit: string | null
  onTile: (hex: Hex) => void
  onUnit: (unit: Unit) => void
}

const activate = (action: () => void) => (event: React.KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export function Board({ game, reachable, targets, selectedUnit, onTile, onUnit }: Props) {
  const open = new Set(reachable.map(hexKey))
  return (
    <svg className="board" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-label="Arena White Room">
      {tiles.map((hex) => {
        const { x, y } = center(hex)
        const active = open.has(hexKey(hex))
        return (
          <polygon
            key={hexKey(hex)}
            data-tile={hexKey(hex)}
            className={active ? 'tile reachable' : 'tile'}
            points={corners}
            transform={`translate(${x} ${y})`}
            {...(active && {
              role: 'button', tabIndex: 0, 'aria-label': `Mover para ${hex.col + 1}, ${hex.row + 1}`,
              onClick: () => onTile(hex), onKeyDown: activate(() => onTile(hex)),
            })}
          />
        )
      })}
      {game.units.map((unit) => {
        const { x, y } = center(unit.pos)
        const character = characterOf(game, unit.owner)
        const image = unit.kind === 'user' ? character.portrait : character.tamashi!.portrait
        const targetable = targets.includes(unit.id)
        return (
          <g
            key={unit.id}
            className={['token', unit.owner, unit.kind, targetable ? 'target' : '', selectedUnit === unit.id ? 'selected' : ''].join(' ')}
            style={{ transform: `translate(${x}px, ${y}px)` }}
            {...(targetable && {
              role: 'button', tabIndex: 0, 'aria-label': `Atacar ${unitName(game, unit)}`,
              onClick: () => onUnit(unit), onKeyDown: activate(() => onUnit(unit)),
            })}
          >
            <title>{`${unitName(game, unit)}: ${unit.hp} de vida`}</title>
            <clipPath id={`clip-${unit.id}`}><circle r={R - 3} /></clipPath>
            <image href={image} x={-R + 3} y={-R + 3} width={2 * R - 6} height={2 * R - 6} preserveAspectRatio="xMidYMid slice" clipPath={`url(#clip-${unit.id})`} />
            <circle className="ring" r={R - 3} />
            <text y={R + 6}>{unit.hp}</text>
          </g>
        )
      })}
    </svg>
  )
}
