const KEY = 'arena.errors'

/** BL04: o navegador não grava arquivo de log, então o registro fica no localStorage. */
export function logError(origin: string, error: unknown) {
  const entry = { at: new Date().toISOString(), origin, message: error instanceof Error ? error.message : String(error) }
  console.error(`[arena] ${origin}`, error)
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    localStorage.setItem(KEY, JSON.stringify([...saved, entry].slice(-50)))
  } catch {
    /* armazenamento indisponível: o console já registrou */
  }
}
