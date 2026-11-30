import { Link, useParams } from 'react-router-dom'
import { Pencil } from 'lucide-react'
import { useRegisterView, useVideo, useVideos } from '../hooks/useVideos'
import { useCanalDeUsuario } from '../hooks/useCanales'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { Player } from '../components/Player'
import { Reactions } from '../components/Reactions'
import { Comments } from '../components/Comments'
import { SubscribeButton } from '../components/SubscribeButton'
import { VideoCard } from '../components/VideoCard'
import { ErrorState, Loading } from '../components/StateView'
import { buttonClass } from '../components/Button'
import { categoryColor, formatVistas } from '../lib/media'

export default function VideoDetail() {
  const id = Number(useParams().id)
  const video = useVideo(id)
  useRegisterView(id)
  const { userId } = useCurrentUser()
  const miCanal = useCanalDeUsuario(userId)
  const relacionados = useVideos(video.data ? { categoriaId: video.data.categoriaId } : {})

  if (video.isPending) return <Loading />
  if (video.isError) return <ErrorState error={video.error} onRetry={() => video.refetch()} />
  const v = video.data
  const esMio = miCanal.data?.id === v.canalId
  const siguientes = (relacionados.data ?? []).filter((r) => r.id !== v.id).slice(0, 8)

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8">
        <Player url={v.url} title={v.titulo} />
        <h1 className="mt-4 font-display text-2xl leading-tight md:text-[2rem]">{v.titulo}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Link to={`/canales/${v.canalId}`} className="flex items-center gap-3 hover:text-neon-cyan">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-raised font-display" aria-hidden="true">
              {v.nombreCanal[0]?.toUpperCase()}
            </span>
            <span className="font-semibold">{v.nombreCanal}</span>
          </Link>
          <SubscribeButton canalId={v.canalId} ownerId={esMio ? userId! : undefined} />
          <div className="flex items-center gap-2 sm:ml-auto">
            <Reactions videoId={v.id} />
            {esMio && (
              <Link to={`/videos/${v.id}/editar`} className={buttonClass('secondary')}>
                <Pencil size={16} strokeWidth={1.75} /> Editar
              </Link>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-card p-4">
          <p className="text-sm text-ink-mid">
            <span className="font-mono">{formatVistas(v.vistas)}</span> ·{' '}
            <Link to={`/?categoria=${v.categoriaId}`} className={`${categoryColor(v.categoriaId).text} hover:underline`}>
              {v.nombreCategoria}
            </Link>
            {v.visibilidad !== 'PUBLICO' && (
              <span className="ml-2 rounded-full border border-neon-amber px-2 text-xs text-neon-amber">
                {v.visibilidad === 'PRIVADO' ? 'Privado' : 'No listado'}
              </span>
            )}
          </p>
          {v.descripcion && <p className="mt-2 whitespace-pre-wrap text-ink-mid">{v.descripcion}</p>}
        </div>

        <Comments videoId={v.id} />
      </div>

      <aside className="lg:col-span-4">
        <h2 className="mb-3 font-display text-xl">Siguiente función</h2>
        {siguientes.length === 0 ? (
          <p className="text-sm text-ink-low">No hay más funciones de esta categoría.</p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {siguientes.map((r) => <VideoCard key={r.id} video={r} />)}
          </div>
        )}
      </aside>
    </div>
  )
}
