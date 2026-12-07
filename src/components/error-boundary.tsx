'use client'
import { Component, type ReactNode } from 'react'
import { logError } from '@/lib/log'

type Props = { origin: string; fallback?: ReactNode; onError?: () => void; children: ReactNode }

/** BL04: um erro de tela não pode derrubar a sessão. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    logError(this.props.origin, error)
    this.props.onError?.()
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
