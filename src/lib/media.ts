/** ID de YouTube desde watch?v=, youtu.be/, /embed/ o /shorts/. null si no es YouTube. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\.|^m\./, '')
    if (host === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') return u.searchParams.get('v')
      const m = u.pathname.match(/^\/(embed|shorts|live)\/([\w-]+)/)
      return m ? m[2] : null
    }
    return null
  } catch {
    return null
  }
}

/** duracion viene en segundos (Integer del backend) → "m:ss" o "h:mm:ss". */
export function formatDuracion(seg: number): string {
  const h = Math.floor(seg / 3600)
  const m = Math.floor((seg % 3600) / 60)
  const s = String(seg % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

export const formatVistas = (n: number) =>
  new Intl.NumberFormat('es', { notation: 'compact' }).format(n) + (n === 1 ? ' vista' : ' vistas')

/** design.md §2.5: color determinista por id de categoría. Clases completas para que Tailwind las detecte. */
const PALETA = [
  { text: 'text-neon-magenta', bg: 'bg-neon-magenta', border: 'hover:border-neon-magenta' },
  { text: 'text-neon-cyan', bg: 'bg-neon-cyan', border: 'hover:border-neon-cyan' },
  { text: 'text-neon-lime', bg: 'bg-neon-lime', border: 'hover:border-neon-lime' },
  { text: 'text-neon-amber', bg: 'bg-neon-amber', border: 'hover:border-neon-amber' },
  { text: 'text-neon-violet', bg: 'bg-neon-violet', border: 'hover:border-neon-violet' },
]
export const categoryColor = (id: number) => PALETA[Math.abs(id) % PALETA.length]
