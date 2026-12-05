'use client'
import { useState } from 'react'
import { characters, getCharacter } from '@/lib/game/data'
import type { PlayerId } from '@/lib/game/types'

export type Picks = Record<PlayerId, string | null>

type Props = { picks: Picks; notice: string | null; onPick: (player: PlayerId, id: string) => void; onFight: () => void; onBack: () => void }

export function CharacterScreen({ picks, notice, onPick, onFight, onBack }: Props) {
  const [choosing, setChoosing] = useState<PlayerId>('p1')
  const [search, setSearch] = useState('')
  const visible = characters.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()))
  const universes = [...new Set(visible.map((c) => c.universe))]
  const pick = (id: string) => {
    onPick(choosing, id)
    setChoosing(choosing === 'p1' ? 'p2' : 'p1')
  }
  return (
    <div className="page">
      <header className="row between">
        <h1>Escolha os lutadores</h1>
        <input type="search" placeholder="Buscar personagem" aria-label="Buscar personagem" value={search} onChange={(e) => setSearch(e.target.value)} />
      </header>
      {notice && <p className="notice" role="alert">{notice}</p>}
      <div className="slots">
        {(['p1', 'p2'] as PlayerId[]).map((id) => {
          const chosen = picks[id] ? getCharacter(picks[id]) : null
          return (
            <button key={id} className={`slot ${id} ${choosing === id ? 'on' : ''}`} aria-pressed={choosing === id} onClick={() => setChoosing(id)}>
              {chosen && <img src={chosen.portrait} alt="" />}
              <div>
                <small>JOGADOR {id === 'p1' ? 1 : 2}{choosing === id ? ' · escolhendo' : ''}</small>
                <strong>{chosen?.name ?? 'Escolha um personagem'}</strong>
                {chosen && <span>{chosen.title} · ❤️ {chosen.hp} · 🧠 {chosen.sanity} · 💨 {chosen.speed}</span>}
                {chosen?.passive && <span>{chosen.passive}</span>}
              </div>
            </button>
          )
        })}
      </div>
      {universes.map((universe) => (
        <section key={universe} className="universe">
          <h2>{universe}</h2>
          <div className="roster">
            {visible.filter((c) => c.universe === universe).map((c) => (
              <button key={c.id} className="portrait" onClick={() => pick(c.id)}>
                <img src={c.portrait} alt="" />
                <span>{c.name}</span>
                <i>{picks.p1 === c.id && <b className="p1">J1</b>}{picks.p2 === c.id && <b className="p2">J2</b>}</i>
              </button>
            ))}
          </div>
        </section>
      ))}
      {visible.length === 0 && <p>Nenhum personagem encontrado.</p>}
      <footer className="row between">
        <button className="btn secondary" onClick={onBack}>Voltar</button>
        <button className="btn" disabled={!picks.p1 || !picks.p2} onClick={onFight}>Lutar</button>
      </footer>
    </div>
  )
}
