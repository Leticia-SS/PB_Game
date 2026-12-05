import characterData from '@/data/characters.json'
import rulesData from '@/data/rules.json'
import type { Character } from './types'

export const characters = characterData as unknown as Character[]
export const rules = rulesData

export function getCharacter(id: string): Character {
  const found = characters.find((c) => c.id === id)
  if (!found) throw new Error(`Personagem desconhecido: ${id}`)
  return found
}
