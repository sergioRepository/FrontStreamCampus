import { Link, useSearchParams } from 'react-router-dom'
import { useCategorias } from '../hooks/useCategorias'
import { useVideos } from '../hooks/useVideos'
import { CategoryChips } from '../components/CategoryChips'
import { VideoCard, VideoCardSkeleton, VideoGrid } from '../components/VideoCard'
import { Empty, ErrorState } from '../components/StateView'
import { buttonClass } from '../components/Button'

export default function Home() {
  // El filtro vive en la URL (?categoria=3) para poder compartirlo y volver atrás
  const [params, setParams] = useSearchParams()
  const categoriaId = Number(params.get('categoria')) || undefined
  const categorias = useCategorias()
  const videos = useVideos({ categoriaId })

  return (
    <>
      <h1 className="mb-4 font-display text-3xl md:text-5xl">Cartelera de hoy</h1>
      {categorias.data && (
        <div className="mb-6">
          <CategoryChips
            categorias={categorias.data}
            value={categoriaId}
            onChange={(id) => setParams(id ? { categoria: String(id) } : {})}
          />
        </div>
      )}

      {videos.isPending ? (
        <VideoGrid>{Array.from({ length: 8 }, (_, i) => <VideoCardSkeleton key={i} />)}</VideoGrid>
      ) : videos.isError ? (
        <ErrorState error={videos.error} onRetry={() => videos.refetch()} />
      ) : videos.data.length === 0 ? (
        <Empty
          text={categoriaId ? 'No hay funciones en esta categoría todavía.' : 'La sala está vacía. ¡Sube la primera función!'}
          action={<Link to="/subir" className={buttonClass('primary')}>Subir video</Link>}
        />
      ) : (
        <VideoGrid>{videos.data.map((v) => <VideoCard key={v.id} video={v} />)}</VideoGrid>
      )}
    </>
  )
}
