import { api } from './client'
import type { CanalResponse, SuscripcionResponse, UsuarioRequest, UsuarioResponse } from '../types/api'

export const usuariosApi = {
  crear: (body: UsuarioRequest) => api.post<UsuarioResponse>('/usuarios', body).then((r) => r.data),
  buscar: (id: number) => api.get<UsuarioResponse>(`/usuarios/${id}`).then((r) => r.data),
  canal: (id: number) => api.get<CanalResponse>(`/usuarios/${id}/canal`).then((r) => r.data),
  suscripciones: (id: number) => api.get<SuscripcionResponse[]>(`/usuarios/${id}/suscripciones`).then((r) => r.data),
}
