import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useCategorias } from '../hooks/useCategorias'
import { useCanalDeUsuario } from '../hooks/useCanales'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { useDeleteVideo, useSaveVideo, useVideo } from '../hooks/useVideos'
import { Field } from '../components/Field'
import { Button, buttonClass } from '../components/Button'
import { Empty, ErrorState, Loading } from '../components/StateView'
import { useToast } from '../components/Toast'
import { formatDuracion } from '../lib/media'
import type { VideoRequest, VideoResponse, Visibilidad } from '../types/api'

type Form = { titulo: string; descripcion: string; url: string; duracion: string; visibilidad: Visibilidad; categoriaId: string }
type Errors = Partial<Record<keyof Form, string>>

const vacio: Form = { titulo: '', descripcion: '', url: '', duracion: '', visibilidad: 'PUBLICO', categoriaId: '' }
const desde = (v: VideoResponse): Form => ({
  titulo: v.titulo,
  descripcion: v.descripcion ?? '',
  url: v.url,
  duracion: String(v.duracion),
  visibilidad: v.visibilidad,
  categoriaId: String(v.categoriaId),
})

// Mismas reglas que VideoRequest en el backend (@NotBlank, @Size, @Pattern, @Positive)
function validar(f: Form): Errors {
  const e: Errors = {}
  if (!f.titulo.trim()) e.titulo = 'El título es obligatorio'
  else if (f.titulo.length > 150) e.titulo = 'Máximo 150 caracteres'
  if (f.descripcion.length > 2000) e.descripcion = 'Máximo 2000 caracteres'
  if (!/^https?:\/\/\S+$/.test(f.url)) e.url = 'Debe ser una URL que empiece por http:// o https://'
  else if (f.url.length > 500) e.url = 'Máximo 500 caracteres'
  const d = Number(f.duracion)
  if (!Number.isInteger(d) || d <= 0) e.duracion = 'Duración en segundos, entero mayor que 0'
  if (!f.categoriaId) e.categoriaId = 'Elige una categoría'
  return e
}

export default function VideoForm() {
  const editId = Number(useParams().id) || undefined
  const navigate = useNavigate()
  const toast = useToast()
  const { userId } = useCurrentUser()
  const canal = useCanalDeUsuario(userId)
  const categorias = useCategorias()
  const existente = useVideo(editId ?? 0)
  const save = useSaveVideo(editId)
  const del = useDeleteVideo()

  const [form, setForm] = useState<Form>(vacio)
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({})
  const [serverErrors, setServerErrors] = useState<Errors>({})
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (existente.data) setForm(desde(existente.data))
  }, [existente.data])

  if (!userId) return <Empty text="Elige o crea un usuario para subir videos." action={<Link to="/perfil" className={buttonClass('primary')}>Ir a mi perfil</Link>} />
  if (canal.isPending || categorias.isPending || (editId && existente.isPending)) return <Loading />
  if (canal.isError) {
    if (canal.error instanceof ApiError && canal.error.status === 404)
      return <Empty text="Necesitas un canal para publicar. ¡Créalo en un minuto!" action={<Link to="/perfil" className={buttonClass('primary')}>Crear mi canal</Link>} />
    return <ErrorState error={canal.error} onRetry={() => canal.refetch()} />
  }
  if (categorias.isError) return <ErrorState error={categorias.error} onRetry={() => categorias.refetch()} />
  if (editId && existente.isError) return <ErrorState error={existente.error} onRetry={() => existente.refetch()} />
  if (editId && existente.data && existente.data.canalId !== canal.data.id)
    return <Empty text="Solo el dueño del canal puede editar este video." />
  if (categorias.data.length === 0)
    return <Empty text="Primero crea al menos una categoría." action={<Link to="/categorias" className={buttonClass('primary')}>Crear categoría</Link>} />

  const errors = validar(form)
  const errorDe = (k: keyof Form) => serverErrors[k] ?? (touched[k] ? errors[k] : undefined)
  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setServerErrors((s) => ({ ...s, [k]: undefined }))
  }
  const blur = (k: keyof Form) => () => setTouched((t) => ({ ...t, [k]: true }))
  const okClass = (k: keyof Form) => (touched[k] && !errorDe(k) ? 'border-neon-lime' : '')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched({ titulo: true, descripcion: true, url: true, duracion: true, categoriaId: true })
    if (Object.keys(errors).length) return
    const body: VideoRequest = {
      titulo: form.titulo.trim(),
      descripcion: form.descripcion.trim() || undefined,
      url: form.url.trim(),
      duracion: Number(form.duracion),
      visibilidad: form.visibilidad,
      categoriaId: Number(form.categoriaId),
      canalId: canal.data.id,
    }
    save.mutate(body, {
      onSuccess: (v) => {
        toast(editId ? 'Cambios guardados.' : '¡Estreno confirmado! 🎬', 'success')
        navigate(`/videos/${v.id}`)
      },
      onError: (err) => {
        if (err instanceof ApiError) setServerErrors(err.errores as Errors)
        toast(err.message, 'error')
      },
    })
  }

  const eliminar = () =>
    del.mutate(editId!, {
      onSuccess: () => {
        toast('Video eliminado.', 'success')
        navigate('/')
      },
      onError: (err) => toast(err.message, 'error'),
    })

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-1 font-display text-3xl">{editId ? 'Editar video' : 'Subir video'}</h1>
      <p className="mb-6 text-ink-mid">Se publicará en tu canal <strong className="text-ink-hi">{canal.data.nombre}</strong>.</p>

      <form onSubmit={submit} noValidate className="flex flex-col gap-5 rounded-lg border border-line bg-cinema p-5">
        <Field label="Título *" name="titulo" value={form.titulo} onChange={set('titulo')} onBlur={blur('titulo')} error={errorDe('titulo')} maxLength={150} className={`input ${errorDe('titulo') ? 'input-error' : okClass('titulo')}`} />
        <Field label="URL del video * (YouTube o archivo .mp4/.webm)" name="url" type="url" placeholder="https://…" value={form.url} onChange={set('url')} onBlur={blur('url')} error={errorDe('url')} className={`input ${errorDe('url') ? 'input-error' : okClass('url')}`} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={`Duración (segundos) *${Number(form.duracion) > 0 ? ` · ${formatDuracion(Number(form.duracion))}` : ''}`} name="duracion" type="number" min={1} step={1} value={form.duracion} onChange={set('duracion')} onBlur={blur('duracion')} error={errorDe('duracion')} className={`input font-mono ${errorDe('duracion') ? 'input-error' : okClass('duracion')}`} />
          <Field label="Categoría *" id="categoriaId" error={errorDe('categoriaId')}>
            <select id="categoriaId" className={`input ${errorDe('categoriaId') ? 'input-error' : okClass('categoriaId')}`} value={form.categoriaId} onChange={set('categoriaId')} onBlur={blur('categoriaId')}>
              <option value="">Elige una…</option>
              {categorias.data.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Visibilidad *" id="visibilidad">
          <select id="visibilidad" className="input" value={form.visibilidad} onChange={set('visibilidad')}>
            <option value="PUBLICO">Público</option>
            <option value="NO_LISTADO">No listado</option>
            <option value="PRIVADO">Privado</option>
          </select>
        </Field>
        <Field label={`Descripción (${form.descripcion.length}/2000)`} id="descripcion" error={errorDe('descripcion')}>
          <textarea id="descripcion" rows={4} maxLength={2000} className={`input ${errorDe('descripcion') ? 'input-error' : ''}`} value={form.descripcion} onChange={set('descripcion')} onBlur={blur('descripcion')} />
        </Field>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={save.isPending}>{save.isPending ? 'Guardando…' : editId ? 'Guardar cambios' : 'Publicar'}</Button>
          <Button variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
          {editId &&
            (confirmDelete ? (
              <span className="ml-auto flex items-center gap-2 text-sm">
                ¿Eliminar con sus comentarios y reacciones?
                <Button variant="danger" size="sm" onClick={eliminar} disabled={del.isPending}>Sí, eliminar</Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>No</Button>
              </span>
            ) : (
              <Button variant="danger" className="ml-auto" onClick={() => setConfirmDelete(true)}>Eliminar</Button>
            ))}
        </div>
      </form>
    </div>
  )
}
