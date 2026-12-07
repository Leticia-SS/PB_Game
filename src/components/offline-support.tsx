'use client'
import { useEffect } from 'react'
import { characters } from '@/lib/game/data'

/** BL05: guarda os arquivos do jogo para abrir sem internet depois da primeira visita. */
export function OfflineSupport() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
    async function install() {
      await navigator.serviceWorker.register('/sw.js')
      await navigator.serviceWorker.ready
      const loaded = performance.getEntriesByType('resource').map((entry) => entry.name)
      const images = characters.flatMap((c) => [c.portrait, c.tamashi?.portrait ?? c.portrait])
      const urls = [...new Set(['/', ...images, ...loaded])]
        .map((url) => new URL(url, location.origin))
        .filter((url) => url.origin === location.origin)
        .map((url) => url.href)
      const cache = await caches.open('arena-v1')
      await cache.addAll([...new Set(urls)])
      document.documentElement.dataset.offline = 'pronto'
    }
    install().catch((error) => console.warn('[arena] modo offline indisponível', error))
  }, [])
  return null
}
