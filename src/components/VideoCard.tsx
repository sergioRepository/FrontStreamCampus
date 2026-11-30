import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Film } from 'lucide-react'
import type { VideoResponse } from '../types/api'
import { categoryColor, formatDuracion, formatVistas, youtubeId } from '../lib/media'

// Perforaciones de ticket en el borde izquierdo (design.md §7.2)
const ticketMask = {
  WebkitMaskImage: 'radial-gradient(circle at 0 12px, transparent 5px, #000 5.5px)',
  WebkitMaskSize: '100% 24px',
  maskImage: 'radial-gradient(circle at 0 12px, transparent 5px, #000 5.5px)',
  maskSize: '100% 24px',
}

export function VideoCard({ video }: { video: VideoResponse }) {
  const yt = youtubeId(video.url)
  const color = categoryColor(video.categoriaId)
  return (
    <Link
      to={`/videos/${video.id}`}
      className={`group block rounded-lg border border-transparent p-2 transition duration-200 ease-glide hover:-translate-y-1 hover:bg-card ${color.border} hover:[&_.thumb]:animate-flicker`}
    >
      <div className="thumb relative aspect-video overflow-hidden rounded-lg bg-card" style={ticketMask}>
        {yt ? (
          <img
            src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`}
            alt={`Miniatura de ${video.titulo}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-raised to-void" role="img" aria-label={`Sin miniatura: ${video.titulo}`}>
            <Film className="text-ink-low" size={40} strokeWidth={1.5} />
          </div>
        )}
        <span className="absolute bottom-2 right-2 rounded-full bg-void/85 px-2 py-0.5 font-mono text-xs">
          {formatDuracion(video.duracion)}
        </span>
      </div>
      <div className="mt-3 flex gap-3 px-1">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-raised font-display text-sm" aria-hidden="true">
          {video.nombreCanal[0]?.toUpperCase()}
        </span>
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[1.125rem] font-semibold leading-snug">{video.titulo}</h3>
          <p className="mt-0.5 truncate text-sm text-ink-mid">{video.nombreCanal}</p>
          <p className="text-sm text-ink-low">
            <span className="font-mono">{formatVistas(video.vistas)}</span> · <span className={color.text}>{video.nombreCategoria}</span>
          </p>
        </div>
      </div>
    </Link>
  )
}

export function VideoCardSkeleton() {
  return (
    <div className="p-2" aria-hidden="true">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-card">
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>
      <div className="mt-3 flex gap-3 px-1">
        <div className="h-9 w-9 rounded-full bg-card" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-4/5 rounded bg-card" />
          <div className="h-3 w-1/2 rounded bg-card" />
        </div>
      </div>
    </div>
  )
}

export const VideoGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{children}</div>
)
