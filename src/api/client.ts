import axios, { AxiosError } from 'axios'
import type { ErrorResponse } from '../types/api'

/** Error normalizado para hooks y pantallas. status 0 = no hubo respuesta (red, CORS o backend caído). */
export class ApiError extends Error {
  status: number
  errores: Record<string, string>
  constructor(status: number, message: string, errores: Record<string, string> = {}) {
    super(message)
    this.status = status
    this.errores = errores
  }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10_000,
  headers: { Accept: 'application/json' },
})

// Preparado para auth futura: cuando haya login, guarda el token en localStorage con la clave "token".
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err: AxiosError<Partial<ErrorResponse>>) => {
    // 502/503/504 sin cuerpo de Spring = el proxy (Vite/Vercel) no alcanzó el backend: tratar como sin conexión.
    const gateway = !!err.response && err.response.status >= 502 && err.response.status <= 504 && !err.response.data?.mensaje
    if (!err.response || gateway) {
      // El navegador no deja distinguir CORS de red caída: ambos llegan sin response.
      const msg =
        err.code === 'ECONNABORTED'
          ? 'El servidor tardó demasiado en responder.'
          : 'No se pudo conectar con el servidor. Revisa que el backend esté encendido y que CORS permita este origen.'
      return Promise.reject(new ApiError(0, msg))
    }
    const { status, data } = err.response
    const mensaje = data?.mensaje ?? (status === 404 ? 'No encontrado' : `Error ${status}`)
    return Promise.reject(new ApiError(status, mensaje, data?.errores ?? {}))
  },
)
