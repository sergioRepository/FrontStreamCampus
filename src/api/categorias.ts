import { api } from './client'
import type { CategoriaRequest, CategoriaResponse } from '../types/api'

export const categoriasApi = {
  listar: () => api.get<CategoriaResponse[]>('/categorias').then((r) => r.data),
  crear: (body: CategoriaRequest) => api.post<CategoriaResponse>('/categorias', body).then((r) => r.data),
  actualizar: (id: number, body: CategoriaRequest) =>
    api.put<CategoriaResponse>(`/categorias/${id}`, body).then((r) => r.data),
  eliminar: (id: number) => api.delete(`/categorias/${id}`).then(() => {}),
}
