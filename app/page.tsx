'use client'
import { useState } from 'react'
import { ErrorBoundary } from '@/components/error-boundary'
import { CharacterScreen, type Picks } from '@/screens/character-screen'
import { FightScreen } from '@/screens/fight-screen'
import { HomeScreen } from '@/screens/home-screen'
import { InstructionsScreen } from '@/screens/instructions-screen'
import { ResultScreen } from '@/screens/result-screen'
import type { Game, PlayerId } from '@/lib/game/types'

type Screen = 'home' | 'characters' | 'fight' | 'result' | 'instructions'
const noPicks: Picks = { p1: null, p2: null }
const noScore = { p1: 0, p2: 0 }
const crashMessage = 'Ocorreu um erro no combate. A sessão foi mantida: escolha os lutadores e tente de novo.'

export default function Page() {
  const [screen, setScreen] = useState<Screen>('home')
  const [picks, setPicks] = useState<Picks>(noPicks)
  const [score, setScore] = useState(noScore)
  const [result, setResult] = useState<{ game: Game; winner: PlayerId } | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [match, setMatch] = useState(0)

  const startFight = () => { setNotice(null); setMatch((m) => m + 1); setScreen('fight') }
  const crash = () => { setNotice(crashMessage); setScreen('characters') }

  return (
    <main>
      {screen === 'home' && <HomeScreen onPlay={() => setScreen('characters')} onInstructions={() => setScreen('instructions')} />}
      {screen === 'instructions' && <InstructionsScreen onBack={() => setScreen('home')} />}
      {screen === 'characters' && (
        <CharacterScreen picks={picks} notice={notice} onPick={(player, id) => setPicks((p) => ({ ...p, [player]: id }))} onFight={startFight} onBack={() => setScreen('home')} />
      )}
      {screen === 'fight' && picks.p1 && picks.p2 && (
        <ErrorBoundary key={match} origin="combate" onError={crash}>
          <FightScreen
            p1={picks.p1}
            p2={picks.p2}
            onCrash={crash}
            onQuit={() => setScreen('characters')}
            onFinish={(game, winner) => {
              setResult({ game, winner })
              setScore((s) => ({ ...s, [winner]: s[winner] + 1 }))
              setScreen('result')
            }}
          />
        </ErrorBoundary>
      )}
      {screen === 'result' && result && (
        <ResultScreen
          {...result}
          score={score}
          onRematch={startFight}
          onSwap={() => setScreen('characters')}
          onEnd={() => { setPicks(noPicks); setScore(noScore); setScreen('home') }}
        />
      )}
    </main>
  )
}
