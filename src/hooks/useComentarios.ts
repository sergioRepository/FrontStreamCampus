import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { comentariosApi } from '../api/comentarios'
import type { ComentarioRequest } from '../types/api'

export const useComentarios = (videoId: number) =>
  useQuery({ queryKey: ['comentarios', videoId], queryFn: () => comentariosApi.listar(videoId) })

export function useCrearComentario(videoId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: ComentarioRequest) => comentariosApi.crear(videoId, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['comentarios', videoId] }),
  })
}

export function useEliminarComentario(videoId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => comentariosApi.eliminar(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['comentarios', videoId] }),
  })
}
