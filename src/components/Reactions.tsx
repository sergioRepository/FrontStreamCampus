import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { useReactions } from '../hooks/useVideos'
import { useToast } from './Toast'
import type { TipoReaccion } from '../types/api'

export function Reactions({ videoId }: { videoId: number }) {
  const { userId } = useCurrentUser()
  const toast = useToast()
  const { conteo, mine, toggle } = useReactions(videoId, userId)

  const click = (tipo: TipoReaccion) => {
    if (!userId) return toast('Elige un usuario arriba a la derecha para reaccionar.', 'info')
    toggle(tipo, (e) => toast(e.message, 'error'))
  }

  const btn = (tipo: TipoReaccion, active: boolean, other: boolean) =>
    `flex h-11 items-center gap-2 px-4 transition duration-200 ease-snap active:scale-90 ${
      active ? (tipo === 'LIKE' ? 'text-neon-magenta' : 'text-neon-red') : 'text-ink-mid hover:text-ink-hi'
    } ${other ? 'opacity-50' : ''}`

  return (
    <div className="inline-flex items-center divide-x divide-line rounded-full border border-line bg-raised" aria-live="polite">
      <button type="button" aria-pressed={mine === 'LIKE'} aria-label="Me gusta" className={btn('LIKE', mine === 'LIKE', mine === 'DISLIKE')} onClick={() => click('LIKE')}>
        <ThumbsUp size={20} strokeWidth={1.75} fill={mine === 'LIKE' ? 'currentColor' : 'none'} />
        <span className="font-mono text-sm">{conteo.data?.likes ?? '–'}</span>
      </button>
      <button type="button" aria-pressed={mine === 'DISLIKE'} aria-label="No me gusta" className={btn('DISLIKE', mine === 'DISLIKE', mine === 'LIKE')} onClick={() => click('DISLIKE')}>
        <ThumbsDown size={20} strokeWidth={1.75} fill={mine === 'DISLIKE' ? 'currentColor' : 'none'} />
        <span className="font-mono text-sm">{conteo.data?.dislikes ?? '–'}</span>
      </button>
    </div>
  )
}
