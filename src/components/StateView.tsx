import type { ReactNode } from 'react'
import { ApiError } from '../api/client'
import { Button } from './Button'
import { Rolito } from './Rolito'

function Frame({ children }: { children: ReactNode }) {
  return <div className="flex flex-col items-center gap-3 py-16 text-center animate-rise">{children}</div>
}

export function Loading({ text = 'Rebobinando…' }: { text?: string }) {
  return (
    <Frame>
      <div role="status" aria-live="polite" className="flex flex-col items-center gap-3">
        <Rolito spin />
        <p className="text-ink-mid">{text}</p>
      </div>
    </Frame>
  )
}

export function Empty({ text, action }: { text: string; action?: ReactNode }) {
  return (
    <Frame>
      <Rolito mood="sad" />
      <p className="max-w-sm text-ink-mid">{text}</p>
      {action}
    </Frame>
  )
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const e = error instanceof ApiError ? error : null
  const title =
    e?.status === 404
      ? 'Esta función ya no está en cartelera.'
      : e?.status === 0
        ? 'Se cortó la señal. Revisa tu conexión y vuelve a intentarlo.'
        : 'Algo falló en la proyección.'
  return (
    <Frame>
      <Rolito mood="off" />
      <p className="font-display text-xl">{title}</p>
      {e && e.status !== 404 && <p className="max-w-md text-sm text-ink-low">{e.message}</p>}
      {onRetry && e?.status !== 404 && <Button variant="secondary" onClick={onRetry}>Reintentar</Button>}
    </Frame>
  )
}
