import type { Rng } from './types'

export const rollDie = (sides: number, rng: Rng) => Math.floor(rng() * sides) + 1

/** Rola uma expressão como "3d2" e devolve a soma. */
export function rollDice(expression: string, rng: Rng): number {
  const match = /^(\d+)d(\d+)$/.exec(expression)
  if (!match) throw new Error(`Dado inválido: ${expression}`)
  let total = 0
  for (let i = 0; i < Number(match[1]); i++) total += rollDie(Number(match[2]), rng)
  return total
}
