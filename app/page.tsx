'use client'

import { useState } from 'react'
import { HomeScreen } from '@/screens/home-screen'
import { DeviceScreen } from '@/screens/device-screen'
import { CharacterScreen } from '@/screens/character-screen'
import { MatchSetupScreen } from '@/screens/match-setup-screen'
import { FightScreen } from '@/screens/fight-screen'
import { ResultScreen } from '@/screens/result-screen'
import { RematchScreen } from '@/screens/rematch-screen'
import { ControlsScreen } from '@/screens/controls-screen'
import { InstructionsScreen } from '@/screens/all-screens'
export type Screen = 'home' | 'devices' | 'characters' | 'setup' | 'fight' | 'result' | 'rematch' | 'controls' | 'instructions'
export type Character = { name: string; title: string; color: string; icon: string }

export const characters: Character[] = [
  { name: 'Nyx', title: 'A Sombra', color: '#7C3AED', icon: 'N' },
  { name: 'Luma', title: 'A Fulgor', color: '#C4B5FD', icon: 'L' },
  { name: 'Vexa', title: 'A Íris', color: '#D946EF', icon: 'V' },
  { name: 'Orion', title: 'O Guardião', color: '#4F46E5', icon: 'O' },
]

export default function Page() {
  const [screen, setScreen] = useState<Screen>('home')
  const [devicesConfigured, setDevicesConfigured] = useState(false)
  const [firstMatch, setFirstMatch] = useState(true)
  const [p1, setP1] = useState<Character | null>(null)
  const [p2, setP2] = useState<Character | null>(null)
  const [winner, setWinner] = useState('JOGADOR 1')

  const play = () => setScreen(devicesConfigured ? 'characters' : 'devices')
  const goFight = () => { if (firstMatch) setScreen('setup'); else setScreen('fight') }
  const reset = () => { setScreen('home'); setDevicesConfigured(false); setFirstMatch(true); setP1(null); setP2(null) }
  const startFight = () => { setFirstMatch(false); setScreen('fight') }
  return (
    <main className="arena-shell">
      <div className="content-wrap">
        {screen === 'home' && <HomeScreen onPlay={play} onControls={() => setScreen('controls')} onInstructions={() => setScreen('instructions')} />}
        {screen === 'devices' && <DeviceScreen onContinue={() => { setDevicesConfigured(true); setScreen('characters') }} onBack={() => setScreen('home')} />}
        {screen === 'characters' && <CharacterScreen p1={p1} p2={p2} setP1={setP1} setP2={setP2} onFight={goFight} onControls={() => setScreen('controls')} onBack={() => setScreen('home')} />}
        {screen === 'setup' && <MatchSetupScreen onStart={startFight} onBack={() => setScreen('characters')} />}
        {screen === 'fight' && <FightScreen p1={p1} p2={p2} onWin={(name) => { setWinner(name); setScreen('result') }} onError={() => setScreen('characters')} />}
        {screen === 'result' && <ResultScreen winner={winner} p1={p1} p2={p2} onNext={() => setScreen('rematch')} />}
        {screen === 'rematch' && <RematchScreen onSame={() => setScreen('fight')} onSwap={() => setScreen('characters')} onEnd={reset} />}
        {screen === 'controls' && <ControlsScreen onBack={() => setScreen('home')} />}
        {screen === 'instructions' && <InstructionsScreen onBack={() => setScreen('home')} />}
      </div>
    </main>
  )
}
