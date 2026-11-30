import { api } from './client'
import type { CanalRequest, CanalResponse, SuscripcionResponse } from '../types/api'

export const canalesApi = {
  crear: (body: CanalRequest) => api.post<CanalResponse>('/canales', body).then((r) => r.data),
  buscar: (id: number) => api.get<CanalResponse>(`/canales/${id}`).then((r) => r.data),
  suscribir: (id: number, usuarioId: number) =>
    api.post<SuscripcionResponse>(`/canales/${id}/suscripciones`, null, { params: { usuarioId } }).then((r) => r.data),
  desuscribir: (id: number, usuarioId: number) => api.delete(`/canales/${id}/suscripciones`, { params: { usuarioId } }).then(() => {}),
}
