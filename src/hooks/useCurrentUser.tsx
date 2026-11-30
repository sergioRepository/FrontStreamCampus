import { createContext, useContext, useState, type ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { usuariosApi } from '../api/usuarios'

// shortcut: sin login, el "usuario actual" es un ID guardado en localStorage. Reemplazar cuando el backend tenga auth.
const KEY = 'usuarioId'

function leer(): number | null {
  try {
    const v = Number(localStorage.getItem(KEY))
    return Number.isInteger(v) && v > 0 ? v : null
  } catch {
    return null
  }
}

const Ctx = createContext<{ userId: number | null; setUserId: (id: number | null) => void } | null>(null)

export function CurrentUserProvider({ children }: { children: ReactNode }) {
  const [userId, setState] = useState(leer)
  const setUserId = (id: number | null) => {
    try {
      if (id) localStorage.setItem(KEY, String(id))
      else localStorage.removeItem(KEY)
    } catch {
      /* almacenamiento bloqueado: solo vive en memoria */
    }
    setState(id)
  }
  return <Ctx.Provider value={{ userId, setUserId }}>{children}</Ctx.Provider>
}

export function useCurrentUser() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useCurrentUser fuera de CurrentUserProvider')
  const user = useQuery({
    queryKey: ['usuario', ctx.userId],
    queryFn: () => usuariosApi.buscar(ctx.userId!),
    enabled: ctx.userId != null,
    retry: false,
  })
  return { ...ctx, user: user.data, userQuery: user }
}
