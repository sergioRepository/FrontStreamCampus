import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BellOff } from 'lucide-react'
import { ApiError } from '../api/client'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { useCanalDeUsuario, useCrearCanal, useCrearUsuario, useSuscripciones } from '../hooks/useCanales'
import { Field } from '../components/Field'
import { Button, buttonClass } from '../components/Button'
import { ErrorState, Loading } from '../components/StateView'
import { useToast } from '../components/Toast'

type Errs = Record<string, string | undefined>

function CrearUsuario() {
  const { setUserId } = useCurrentUser()
  const toast = useToast()
  const crear = useCrearUsuario()
  const [f, setF] = useState({ nombre: '', email: '', password: '' })
  const [errs, setErrs] = useState<Errs>({})

  const submit = (e: FormEvent) => {
    e.preventDefault()
    // Mismas reglas que UsuarioRequest
    const v: Errs = {
      nombre: !f.nombre.trim() ? 'El nombre es obligatorio' : f.nombre.length > 100 ? 'Máximo 100 caracteres' : undefined,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) ? 'El email no tiene un formato válido' : f.email.length > 150 ? 'Máximo 150 caracteres' : undefined,
      password: f.password.length < 8 ? 'Mínimo 8 caracteres' : undefined,
    }
    setErrs(v)
    if (Object.values(v).some(Boolean)) return
    crear.mutate(
      { nombre: f.nombre.trim(), email: f.email.trim(), password: f.password },
      {
        onSuccess: (u) => { setUserId(u.id); setF({ nombre: '', email: '', password: '' }); toast(`¡Bienvenido, ${u.nombre}! Ahora actúas como #${u.id}.`, 'success') },
        onError: (err) => {
          if (err instanceof ApiError) setErrs(err.errores)
          toast(err.message, 'error')
        },
      },
    )
  }
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setErrs({ ...errs, [k]: undefined }) }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-lg border border-line bg-cinema p-5">
      <h2 className="font-display text-xl">Crear usuario</h2>
      <Field label="Nombre" name="nombre" value={f.nombre} onChange={set('nombre')} error={errs.nombre} maxLength={100} autoComplete="name" />
      <Field label="Email" name="email" type="email" value={f.email} onChange={set('email')} error={errs.email} autoComplete="email" />
      <Field label="Contraseña" name="password" type="password" value={f.password} onChange={set('password')} error={errs.password} autoComplete="new-password" />
      <Button type="submit" disabled={crear.isPending}>{crear.isPending ? 'Creando…' : 'Crear y usar este usuario'}</Button>
    </form>
  )
}

function MiCanal({ userId }: { userId: number }) {
  const canal = useCanalDeUsuario(userId)
  const crear = useCrearCanal()
  const toast = useToast()
  const [f, setF] = useState({ nombre: '', descripcion: '' })
  const [errs, setErrs] = useState<Errs>({})

  if (canal.isPending) return <Loading />
  if (canal.data)
    return (
      <div className="rounded-lg border border-line bg-cinema p-5">
        <h2 className="font-display text-xl">Mi canal</h2>
        <p className="mt-2 text-lg">{canal.data.nombre}</p>
        {canal.data.descripcion && <p className="text-ink-mid">{canal.data.descripcion}</p>}
        <div className="mt-4 flex gap-2">
          <Link to={`/canales/${canal.data.id}`} className={buttonClass('secondary')}>Ver canal</Link>
          <Link to="/subir" className={buttonClass('primary')}>Subir video</Link>
        </div>
      </div>
    )
  if (!(canal.error instanceof ApiError && canal.error.status === 404))
    return <ErrorState error={canal.error} onRetry={() => canal.refetch()} />

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v: Errs = {
      nombre: !f.nombre.trim() ? 'El nombre es obligatorio' : f.nombre.length > 100 ? 'Máximo 100 caracteres' : undefined,
      descripcion: f.descripcion.length > 500 ? 'Máximo 500 caracteres' : undefined,
    }
    setErrs(v)
    if (Object.values(v).some(Boolean)) return
    crear.mutate(
      { nombre: f.nombre.trim(), descripcion: f.descripcion.trim() || undefined, usuarioId: userId },
      {
        onSuccess: () => toast('¡Canal creado! Ya puedes estrenar videos.', 'success'),
        onError: (err) => {
          if (err instanceof ApiError) setErrs(err.errores)
          toast(err.message, 'error')
        },
      },
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-lg border border-line bg-cinema p-5">
      <h2 className="font-display text-xl">Crea tu canal</h2>
      <Field label="Nombre del canal" name="canal-nombre" value={f.nombre} maxLength={100} error={errs.nombre}
        onChange={(e) => { setF({ ...f, nombre: e.target.value }); setErrs({ ...errs, nombre: undefined }) }} />
      <Field label={`Descripción (${f.descripcion.length}/500)`} id="canal-descripcion" error={errs.descripcion}>
        <textarea id="canal-descripcion" rows={3} maxLength={500} className="input" value={f.descripcion}
          onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
      </Field>
      <Button type="submit" disabled={crear.isPending}>{crear.isPending ? 'Creando…' : 'Crear canal'}</Button>
    </form>
  )
}

function MisSuscripciones({ userId }: { userId: number }) {
  const subs = useSuscripciones(userId)
  return (
    <section className="rounded-lg border border-line bg-cinema p-5">
      <h2 className="mb-3 font-display text-xl">Mis suscripciones</h2>
      {subs.isPending ? (
        <Loading />
      ) : subs.isError ? (
        <ErrorState error={subs.error} onRetry={() => subs.refetch()} />
      ) : subs.data.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-6 text-center text-ink-mid">
          <BellOff size={32} strokeWidth={1.5} className="text-ink-low" />
          Nadie por aquí aún. Explora canales.
          <Link to="/" className="text-neon-cyan hover:underline">Ir a la cartelera</Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-1">
          {subs.data.map((s) => (
            <li key={s.id}>
              <Link to={`/canales/${s.canalId}`} className="flex min-h-[44px] items-center justify-between rounded-md px-3 hover:bg-raised">
                <span>{s.nombreCanal}</span>
                <span className="text-xs text-ink-low">desde {new Date(s.fechaSuscripcion).toLocaleDateString('es')}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function Profile() {
  const { userId, user, userQuery } = useCurrentUser()
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="font-display text-3xl">Perfil</h1>
      {userId && userQuery.isPending && <Loading />}
      {userId && userQuery.isError && <ErrorState error={userQuery.error} onRetry={() => userQuery.refetch()} />}
      {user && (
        <>
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-raised font-display text-2xl text-neon-cyan" aria-hidden="true">
              {user.nombre[0].toUpperCase()}
            </span>
            <div>
              <p className="text-lg font-semibold">{user.nombre} <span className="font-mono text-sm text-ink-low">#{user.id}</span></p>
              <p className="text-sm text-ink-mid">{user.email}</p>
            </div>
          </div>
          <MiCanal userId={user.id} />
          <MisSuscripciones userId={user.id} />
        </>
      )}
      <CrearUsuario />
    </div>
  )
}
