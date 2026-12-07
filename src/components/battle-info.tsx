'use client'
import { useEffect, useState } from 'react'

export function Clock() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [])
  return <span className="clock">{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</span>
}

export function BattleLog({ entries }: { entries: string[] }) {
  if (typeof window !== 'undefined' && window.location.search.includes('erro=historico')) {
    throw new Error('Erro simulado no histórico')
  }
  return (
    <aside className="log">
      <h3>Histórico</h3>
      <ol aria-live="polite">
        {entries.map((entry, index) => <li key={index}>{entry}</li>).reverse()}
      </ol>
    </aside>
  )
}
