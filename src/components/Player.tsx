import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { youtubeId } from '../lib/media'

/** YouTube → iframe embebido. Cualquier otra URL → <video> HTML5 con atajos (design.md §7.3). */
export function Player({ url, title }: { url: string; title: string }) {
  const yt = youtubeId(url)
  const ref = useRef<HTMLVideoElement>(null)
  const [progress, setProgress] = useState(0)
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [url])

  const onKey = (e: KeyboardEvent) => {
    const v = ref.current
    if (!v) return
    const actions: Record<string, () => void> = {
      ' ': () => (v.paused ? v.play() : v.pause()),
      f: () => (document.fullscreenElement ? document.exitFullscreen() : v.requestFullscreen()),
      m: () => (v.muted = !v.muted),
      ArrowLeft: () => (v.currentTime -= 5),
      ArrowRight: () => (v.currentTime += 5),
    }
    const run = actions[e.key.length === 1 ? e.key.toLowerCase() : e.key]
    if (run) {
      e.preventDefault()
      run()
    }
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-black">
      {yt ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${yt}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : failed ? (
        <div className="grid h-full place-items-center p-6 text-center text-ink-mid">
          <p>
            No pudimos reproducir este video aquí.{' '}
            <a href={url} target="_blank" rel="noreferrer" className="text-neon-cyan underline">Ábrelo en su sitio</a>.
          </p>
        </div>
      ) : (
        <>
          <video
            ref={ref}
            src={url}
            controls
            className="h-full w-full"
            onKeyDown={onKey}
            onError={() => setFailed(true)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget
              setProgress(v.duration ? v.currentTime / v.duration : 0)
            }}
            aria-label={`${title}. Atajos: espacio, F, M, flechas`}
          />
          {/* Barra con gradiente firma encima de los controles nativos */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-white/10">
            <div className="h-full bg-signature" style={{ width: `${progress * 100}%` }} />
          </div>
        </>
      )}
      {/* Viñeta de sala de cine */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,.45))]" />
    </div>
  )
}
