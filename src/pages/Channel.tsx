import { useParams } from 'react-router-dom'
import { useCanal } from '../hooks/useCanales'
import { useVideos } from '../hooks/useVideos'
import { SubscribeButton } from '../components/SubscribeButton'
import { VideoCard, VideoCardSkeleton, VideoGrid } from '../components/VideoCard'
import { Empty, ErrorState, Loading } from '../components/StateView'

export default function Channel() {
  const id = Number(useParams().id)
  const canal = useCanal(id)
  const videos = useVideos({ canalId: id })

  if (canal.isPending) return <Loading />
  if (canal.isError) return <ErrorState error={canal.error} onRetry={() => canal.refetch()} />
  const c = canal.data

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 rounded-lg border border-line bg-cinema p-6 sm:flex-row sm:items-center">
        <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-signature font-display text-3xl text-white" aria-hidden="true">
          {c.nombre[0]?.toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl">{c.nombre}</h1>
          <p className="text-sm text-ink-low">Desde {new Date(c.fechaCreacion).toLocaleDateString('es')}</p>
          {c.descripcion && <p className="mt-2 text-ink-mid">{c.descripcion}</p>}
        </div>
        <SubscribeButton canalId={c.id} ownerId={c.usuarioId} />
      </div>

      <h2 className="mb-4 font-display text-2xl">Videos</h2>
      {videos.isPending ? (
        <VideoGrid>{Array.from({ length: 4 }, (_, i) => <VideoCardSkeleton key={i} />)}</VideoGrid>
      ) : videos.isError ? (
        <ErrorState error={videos.error} onRetry={() => videos.refetch()} />
      ) : videos.data.length === 0 ? (
        <Empty text="Este canal aún no estrena nada." />
      ) : (
        <VideoGrid>{videos.data.map((v) => <VideoCard key={v.id} video={v} />)}</VideoGrid>
      )}
    </>
  )
}
