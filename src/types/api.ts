// Tipos escritos desde /v3/api-docs (DTOs de StreamCampus). No agregar campos que el backend no envía.

export type Visibilidad = 'PUBLICO' | 'PRIVADO' | 'NO_LISTADO'
export type TipoReaccion = 'LIKE' | 'DISLIKE'

export interface VideoResponse {
  id: number
  titulo: string
  descripcion: string | null
  url: string
  duracion: number
  visibilidad: Visibilidad
  vistas: number
  categoriaId: number
  nombreCategoria: string
  canalId: number
  nombreCanal: string
}

export interface VideoRequest {
  titulo: string
  descripcion?: string
  url: string
  duracion: number
  visibilidad: Visibilidad
  categoriaId: number
  canalId: number
}

export interface ReaccionRequest { tipo: TipoReaccion; usuarioId: number }
export interface ReaccionResponse { id: number; tipo: TipoReaccion; videoId: number; usuarioId: number }
export interface ReaccionConteoResponse { videoId: number; likes: number; dislikes: number }

export interface ComentarioRequest { contenido: string; usuarioId: number }
export interface ComentarioResponse {
  id: number
  contenido: string
  videoId: number
  usuarioId: number
  nombreUsuario: string
}

export interface UsuarioRequest { nombre: string; email: string; password: string }
export interface UsuarioResponse { id: number; nombre: string; email: string; fechaRegistro: string }

export interface CanalRequest { nombre: string; descripcion?: string; usuarioId: number }
export interface CanalResponse {
  id: number
  nombre: string
  descripcion: string | null
  usuarioId: number
  fechaCreacion: string
}

export interface SuscripcionResponse {
  id: number
  usuarioId: number
  canalId: number
  nombreCanal: string
  fechaSuscripcion: string
}

export interface CategoriaRequest { nombre: string }
export interface CategoriaResponse { id: number; nombre: string }

/** Cuerpo de error de GlobalExceptionHandler */
export interface ErrorResponse {
  timestamp: string
  status: number
  error: string
  mensaje: string
  path: string
  errores: Record<string, string>
}
