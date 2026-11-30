import { useEffect, useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { videosApi } from '../api/videos'
import type { ReaccionConteoResponse, TipoReaccion, VideoRequest } from '../types/api'

export const useVideos = (params: { categoriaId?: number; canalId?: number } = {}) =>
  useQuery({ queryKey: ['videos', params], queryFn: () => videosApi.listar(params) })

export const useVideo = (id: number) =>
  useQuery({ queryKey: ['video', id], queryFn: () => videosApi.buscar(id), enabled: id > 0 })

export function useSaveVideo(id?: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: VideoRequest) => (id ? videosApi.actualizar(id, body) : videosApi.crear(body)),
    onSuccess: (v) => {
      qc.setQueryData(['video', v.id], v)
      qc.invalidateQueries({ queryKey: ['videos'] })
    },
  })
}

export function useDeleteVideo() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => videosApi.eliminar(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['videos'] }),
  })
}

/** Suma una vista una sola vez por montaje (StrictMode monta dos veces en dev). */
export function useRegisterView(id: number) {
  const qc = useQueryClient()
  const done = useRef<number | null>(null)
  useEffect(() => {
    if (!(id > 0) || done.current === id) return
    done.current = id
    videosApi.sumarVista(id).then((v) => qc.setQueryData(['video', id], v)).catch(() => {})
  }, [id, qc])
}

// shortcut: el backend solo da conteos, no "mi reacción"; se recuerda en localStorage por usuario+video.
const reaccionKey = (u: number, v: number) => `reaccion:${u}:${v}`
function leerReaccion(u: number | null, v: number): TipoReaccion | null {
  if (!u) return null
  try {
    const r = localStorage.getItem(reaccionKey(u, v))
    return r === 'LIKE' || r === 'DISLIKE' ? r : null
  } catch {
    return null
  }
}

export function useReactions(videoId: number, userId: number | null) {
  const qc = useQueryClient()
  const key = ['reacciones', videoId]
  const conteo = useQuery({ queryKey: key, queryFn: () => videosApi.reacciones(videoId) })
  const [mine, setMine] = useState(() => leerReaccion(userId, videoId))
  useEffect(() => setMine(leerReaccion(userId, videoId)), [userId, videoId])

  const mutation = useMutation({
    mutationFn: async (next: TipoReaccion | null) => {
      if (next) await videosApi.reaccionar(videoId, { tipo: next, usuarioId: userId! })
      else await videosApi.quitarReaccion(videoId, userId!)
    },
    onMutate: async (next) => {
      await qc.cancelQueries({ queryKey: key })
      const prevConteo = qc.getQueryData<ReaccionConteoResponse>(key)
      const prevMine = mine
      if (prevConteo) {
        const c = { ...prevConteo }
        if (prevMine === 'LIKE') c.likes--
        if (prevMine === 'DISLIKE') c.dislikes--
        if (next === 'LIKE') c.likes++
        if (next === 'DISLIKE') c.dislikes++
        qc.setQueryData(key, c)
      }
      setMine(next)
      return { prevConteo, prevMine }
    },
    onError: (_e, _n, ctx) => {
      if (ctx?.prevConteo) qc.setQueryData(key, ctx.prevConteo)
      setMine(ctx?.prevMine ?? null)
    },
    onSuccess: (_d, next) => {
      try {
        if (next) localStorage.setItem(reaccionKey(userId!, videoId), next)
        else localStorage.removeItem(reaccionKey(userId!, videoId))
      } catch {
        /* sin almacenamiento: no se recuerda */
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: key }),
  })

  const toggle = (tipo: TipoReaccion, onError?: (e: Error) => void) =>
    mutation.mutate(mine === tipo ? null : tipo, { onError })
  return { conteo, mine, toggle }
}
