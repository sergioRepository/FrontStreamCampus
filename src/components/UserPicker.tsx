import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { Button } from './Button'

/** Sin login: elige el usuario actual por ID (se valida con GET /usuarios/{id}). */
export function UserPicker() {
  const { userId, user, userQuery, setUserId } = useCurrentUser()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const id = Number(value)
    if (Number.isInteger(id) && id > 0) {
      setUserId(id)
      setValue('')
      setOpen(false)
    }
  }

  const label = user?.nombre ?? (userId ? (userQuery.isError ? `#${userId} no existe` : `#${userId}`) : 'Elegir usuario')

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-10 items-center gap-2 rounded-full border border-line bg-raised pl-1 pr-3 text-sm hover:border-neon-cyan"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-cinema font-display text-neon-cyan">
          {user ? user.nombre[0].toUpperCase() : <UserRound size={16} strokeWidth={1.75} />}
        </span>
        <span className="hidden max-w-[10rem] truncate sm:inline">{label}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-40 w-72 rounded-lg border border-line bg-raised p-4 shadow-xl animate-rise">
          <p className="mb-2 text-sm text-ink-mid">Aún no hay login. Elige con qué usuario actúas:</p>
          <form onSubmit={submit} className="flex gap-2">
            <input
              className="input"
              type="number"
              min={1}
              placeholder="ID de usuario"
              aria-label="ID de usuario"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <Button type="submit" variant="secondary">Usar</Button>
          </form>
          <div className="mt-3 flex items-center justify-between text-sm">
            <Link to="/perfil" onClick={() => setOpen(false)} className="text-neon-cyan hover:underline">
              Crear usuario
            </Link>
            {userId && (
              <button type="button" className="text-ink-low hover:text-ink-hi" onClick={() => { setUserId(null); setOpen(false) }}>
                Salir
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
