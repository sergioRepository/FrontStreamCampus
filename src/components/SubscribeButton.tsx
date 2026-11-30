import { useState } from 'react'
import { Bell, BellRing } from 'lucide-react'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { useSuscripciones, useToggleSuscripcion } from '../hooks/useCanales'
import { useToast } from './Toast'

export function SubscribeButton({ canalId, ownerId }: { canalId: number; ownerId?: number }) {
  const { userId } = useCurrentUser()
  const toast = useToast()
  const subs = useSuscripciones(userId)
  const toggle = useToggleSuscripcion(canalId, userId)
  const [hover, setHover] = useState(false)

  if (userId != null && userId === ownerId) return null // es tu propio canal
  const suscrito = !!subs.data?.some((s) => s.canalId === canalId)

  const click = () => {
    if (!userId) return toast('Elige un usuario arriba a la derecha para suscribirte.', 'info')
    toggle.mutate(suscrito, {
      onSuccess: () => toast(suscrito ? 'Suscripción cancelada.' : '¡Suscrito! 🔔', 'success'),
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <button
      type="button"
      onClick={click}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      disabled={toggle.isPending || (userId != null && subs.isPending)}
      aria-pressed={suscrito}
      className={`inline-flex h-10 items-center gap-2 rounded-full px-5 font-medium transition duration-200 ease-snap active:scale-95 disabled:opacity-60 ${
        suscrito
          ? hover
            ? 'border border-neon-red text-neon-red'
            : 'border border-neon-cyan text-neon-cyan shadow-glow-cyan'
          : 'bg-neon-magenta text-white hover:shadow-glow-magenta'
      }`}
    >
      {suscrito ? <BellRing size={18} strokeWidth={1.75} /> : <Bell size={18} strokeWidth={1.75} />}
      {suscrito ? (hover ? 'Cancelar suscripción' : 'Suscrito ✓') : 'Suscribirme'}
    </button>
  )
}
