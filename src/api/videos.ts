import { api } from './client'
import type { ReaccionConteoResponse, ReaccionRequest, ReaccionResponse, VideoRequest, VideoResponse } from '../types/api'

export const videosApi = {
  listar: (params: { categoriaId?: number; canalId?: number } = {}) =>
    api.get<VideoResponse[]>('/videos', { params }).then((r) => r.data),
  buscar: (id: number) => api.get<VideoResponse>(`/videos/${id}`).then((r) => r.data),
  crear: (body: VideoRequest) => api.post<VideoResponse>('/videos', body).then((r) => r.data),
  actualizar: (id: number, body: VideoRequest) => api.put<VideoResponse>(`/videos/${id}`, body).then((r) => r.data),
  eliminar: (id: number) => api.delete(`/videos/${id}`).then(() => {}),
  sumarVista: (id: number) => api.post<VideoResponse>(`/videos/${id}/vistas`).then((r) => r.data),
  reacciones: (id: number) => api.get<ReaccionConteoResponse>(`/videos/${id}/reacciones`).then((r) => r.data),
  reaccionar: (id: number, body: ReaccionRequest) =>
    api.put<ReaccionResponse>(`/videos/${id}/reaccion`, body).then((r) => r.data),
  quitarReaccion: (id: number, usuarioId: number) => api.delete(`/videos/${id}/reaccion`, { params: { usuarioId } }).then(() => {}),
}
