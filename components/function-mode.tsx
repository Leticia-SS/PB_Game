'use client'
import { Bug } from 'lucide-react'
import type { Screen } from '@/app/page'
const funcs: Record<Screen,string> = { home:'F1.2', devices:'F1.1', characters:'F2.1 · F2.2', setup:'F1.3', fight:'F3.1 · F3.2 · F3.3 · F5.1', result:'F5.1', rematch:'F5.2', controls:'F4.1 · F4.2' }
export function FunctionMode({ active, onToggle, screen }: { active: boolean; onToggle: () => void; screen: Screen }) { return <><button className={`function-toggle ${active?'active':''}`} onClick={onToggle}><Bug size={16}/> Mostrar funções</button>{active && <div className="function-badge">{funcs[screen]}</div>}</> }
