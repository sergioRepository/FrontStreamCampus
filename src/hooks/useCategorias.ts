import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { categoriasApi } from '../api/categorias'

export const useCategorias = () => useQuery({ queryKey: ['categorias'], queryFn: categoriasApi.listar })

export function useSaveCategoria() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, nombre }: { id?: number; nombre: string }) =>
      id ? categoriasApi.actualizar(id, { nombre }) : categoriasApi.crear({ nombre }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['categorias'] }),
  })
}

export function useDeleteCategoria() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => categoriasApi.eliminar(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['categorias'] }),
  })
}
