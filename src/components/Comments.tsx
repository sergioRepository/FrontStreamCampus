import { useState, type FormEvent } from 'react'
import { Trash2 } from 'lucide-react'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { useComentarios, useCrearComentario, useEliminarComentario } from '../hooks/useComentarios'
import { Button } from './Button'
import { Empty, ErrorState, Loading } from './StateView'
import { useToast } from './Toast'

const MAX = 1000

export function Comments({ videoId }: { videoId: number }) {
  const { userId } = useCurrentUser()
  const toast = useToast()
  const lista = useComentarios(videoId)
  const crear = useCrearComentario(videoId)
  const eliminar = useEliminarComentario(videoId)
  const [texto, setTexto] = useState('')
  const [focused, setFocused] = useState(false)
  const [confirmId, setConfirmId] = useState<number | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!userId) return toast('Elige un usuario arriba a la derecha para comentar.', 'info')
    const contenido = texto.trim()
    if (!contenido) return
    crear.mutate(
      { contenido, usuarioId: userId },
      {
        onSuccess: () => { setTexto(''); setFocused(false) },
        onError: (err) => toast(err.message, 'error'),
      },
    )
  }

  return (
    <section aria-labelledby="comentarios" className="mt-8">
      <h2 id="comentarios" className="font-display text-2xl">
        Comentarios {lista.data && <span className="font-mono text-base text-ink-low">{lista.data.length}</span>}
      </h2>

      <form onSubmit={submit} className="mt-4">
        <textarea
          className="input min-h-[44px] resize-none"
          rows={focused || texto ? 3 : 1}
          maxLength={MAX}
          placeholder="Escribe un comentario…"
          aria-label="Nuevo comentario"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onFocus={() => setFocused(true)}
        />
        {(focused || texto) && (
          <div className="mt-2 flex items-center justify-end gap-2">
            <span className="mr-auto font-mono text-xs text-ink-low">{texto.length}/{MAX}</span>
            <Button variant="ghost" size="sm" onClick={() => { setTexto(''); setFocused(false) }}>Cancelar</Button>
            <Button type="submit" size="sm" disabled={!texto.trim() || crear.isPending}>
              {crear.isPending ? 'Enviando…' : 'Comentar'}
            </Button>
          </div>
        )}
      </form>

      {lista.isPending ? (
        <Loading />
      ) : lista.isError ? (
        <ErrorState error={lista.error} onRetry={() => lista.refetch()} />
      ) : lista.data.length === 0 ? (
        <Empty text="Aún no hay comentarios. Rompe el hielo 🧊" />
      ) : (
        <ul className="mt-6 flex flex-col gap-5">
          {lista.data.map((c) => (
            <li key={c.id} className="flex gap-3 animate-rise">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-raised font-display text-sm" aria-hidden="true">
                {c.nombreUsuario[0]?.toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{c.nombreUsuario}</p>
                <p className="whitespace-pre-wrap break-words text-ink-mid">{c.contenido}</p>
                {/* shortcut: sin auth, solo mostramos borrar en los comentarios del usuario actual; el backend no lo valida */}
                {userId === c.usuarioId &&
                  (confirmId === c.id ? (
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="text-ink-low">¿Borrar?</span>
                      <button
                        type="button"
                        className="text-neon-red hover:underline"
                        disabled={eliminar.isPending}
                        onClick={() => eliminar.mutate(c.id, { onError: (err) => toast(err.message, 'error'), onSettled: () => setConfirmId(null) })}
                      >
                        Sí, borrar
                      </button>
                      <button type="button" className="text-ink-mid hover:underline" onClick={() => setConfirmId(null)}>No</button>
                    </div>
                  ) : (
                    <button type="button" className="mt-1 inline-flex items-center gap-1 text-sm text-ink-low hover:text-neon-red" onClick={() => setConfirmId(c.id)}>
                      <Trash2 size={14} strokeWidth={1.75} /> Borrar
                    </button>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
