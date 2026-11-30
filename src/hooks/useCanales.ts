import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { canalesApi } from '../api/canales'
import { usuariosApi } from '../api/usuarios'
import type { CanalRequest, UsuarioRequest } from '../types/api'

export const useCanal = (id: number) =>
  useQuery({ queryKey: ['canal', id], queryFn: () => canalesApi.buscar(id), enabled: id > 0 })

/** Canal del usuario. 404 = aún no tiene canal (no es error de pantalla). */
export const useCanalDeUsuario = (userId: number | null) =>
  useQuery({
    queryKey: ['usuario', userId, 'canal'],
    queryFn: () => usuariosApi.canal(userId!),
    enabled: userId != null,
    retry: false,
  })

export const useSuscripciones = (userId: number | null) =>
  useQuery({
    queryKey: ['usuario', userId, 'suscripciones'],
    queryFn: () => usuariosApi.suscripciones(userId!),
    enabled: userId != null,
  })

export function useToggleSuscripcion(canalId: number, userId: number | null) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (suscrito: boolean) => {
      if (suscrito) await canalesApi.desuscribir(canalId, userId!)
      else await canalesApi.suscribir(canalId, userId!)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['usuario', userId, 'suscripciones'] }),
  })
}

export function useCrearUsuario() {
  return useMutation({ mutationFn: (body: UsuarioRequest) => usuariosApi.crear(body) })
}

export function useCrearCanal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: CanalRequest) => canalesApi.crear(body),
    onSuccess: (c) => qc.setQueryData(['usuario', c.usuarioId, 'canal'], c),
  })
}
