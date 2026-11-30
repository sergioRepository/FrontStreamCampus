import { api } from './client'
import type { ComentarioRequest, ComentarioResponse } from '../types/api'

export const comentariosApi = {
  listar: (videoId: number) => api.get<ComentarioResponse[]>(`/videos/${videoId}/comentarios`).then((r) => r.data),
  crear: (videoId: number, body: ComentarioRequest) =>
    api.post<ComentarioResponse>(`/videos/${videoId}/comentarios`, body).then((r) => r.data),
  eliminar: (id: number) => api.delete(`/comentarios/${id}`).then(() => {}),
}
