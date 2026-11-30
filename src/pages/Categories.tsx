import { useState, type FormEvent } from 'react'
import { Check, Pencil, Trash2, X } from 'lucide-react'
import { useCategorias, useDeleteCategoria, useSaveCategoria } from '../hooks/useCategorias'
import { Button } from '../components/Button'
import { Empty, ErrorState, Loading } from '../components/StateView'
import { useToast } from '../components/Toast'
import { categoryColor } from '../lib/media'

const validar = (n: string) => (!n.trim() ? 'El nombre es obligatorio' : n.length > 150 ? 'Máximo 150 caracteres' : undefined)

export default function Categories() {
  const toast = useToast()
  const lista = useCategorias()
  const save = useSaveCategoria()
  const del = useDeleteCategoria()
  const [nuevo, setNuevo] = useState('')
  const [nuevoError, setNuevoError] = useState<string>()
  const [editId, setEditId] = useState<number | null>(null)
  const [editNombre, setEditNombre] = useState('')
  const [confirmId, setConfirmId] = useState<number | null>(null)

  const crear = (e: FormEvent) => {
    e.preventDefault()
    const err = validar(nuevo)
    setNuevoError(err)
    if (err) return
    save.mutate(
      { nombre: nuevo.trim() },
      {
        onSuccess: (c) => { setNuevo(''); toast(`Categoría "${c.nombre}" creada.`, 'success') },
        onError: (e) => setNuevoError(e.message),
      },
    )
  }

  const guardar = (id: number) => {
    const err = validar(editNombre)
    if (err) return toast(err, 'error')
    save.mutate({ id, nombre: editNombre.trim() }, { onSuccess: () => setEditId(null), onError: (e) => toast(e.message, 'error') })
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 font-display text-3xl">Categorías</h1>

      <form onSubmit={crear} noValidate className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="flex-1">
          <input
            className={`input ${nuevoError ? 'input-error' : ''}`}
            placeholder="Nueva categoría (ej. Música)"
            aria-label="Nombre de la nueva categoría"
            aria-invalid={!!nuevoError}
            maxLength={150}
            value={nuevo}
            onChange={(e) => { setNuevo(e.target.value); setNuevoError(undefined) }}
          />
          {nuevoError && <p className="mt-1 text-sm text-neon-red">{nuevoError}</p>}
        </div>
        <Button type="submit" disabled={save.isPending}>Crear</Button>
      </form>

      {lista.isPending ? (
        <Loading />
      ) : lista.isError ? (
        <ErrorState error={lista.error} onRetry={() => lista.refetch()} />
      ) : lista.data.length === 0 ? (
        <Empty text="Aún no hay categorías. Crea la primera arriba." />
      ) : (
        <ul className="divide-y divide-line rounded-lg border border-line bg-cinema">
          {lista.data.map((c) => (
            <li key={c.id} className="flex min-h-[56px] items-center gap-3 px-4 py-2">
              <span className={`h-3 w-3 shrink-0 rounded-full ${categoryColor(c.id).bg}`} aria-hidden="true" />
              {editId === c.id ? (
                <>
                  <input
                    className="input flex-1"
                    aria-label={`Nuevo nombre para ${c.nombre}`}
                    autoFocus
                    maxLength={150}
                    value={editNombre}
                    onChange={(e) => setEditNombre(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') guardar(c.id); if (e.key === 'Escape') setEditId(null) }}
                  />
                  <Button variant="ghost" size="sm" aria-label="Guardar" onClick={() => guardar(c.id)}><Check size={18} /></Button>
                  <Button variant="ghost" size="sm" aria-label="Cancelar" onClick={() => setEditId(null)}><X size={18} /></Button>
                </>
              ) : confirmId === c.id ? (
                <>
                  <span className="flex-1 text-sm">¿Eliminar <strong>{c.nombre}</strong>? Solo se puede si no tiene videos.</span>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={del.isPending}
                    onClick={() => del.mutate(c.id, { onError: (e) => toast(e.message, 'error'), onSettled: () => setConfirmId(null) })}
                  >
                    Sí
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>No</Button>
                </>
              ) : (
                <>
                  <span className="flex-1">{c.nombre}</span>
                  <Button variant="ghost" size="sm" aria-label={`Editar ${c.nombre}`} onClick={() => { setEditId(c.id); setEditNombre(c.nombre) }}>
                    <Pencil size={16} strokeWidth={1.75} />
                  </Button>
                  <Button variant="ghost" size="sm" aria-label={`Eliminar ${c.nombre}`} className="hover:text-neon-red" onClick={() => setConfirmId(c.id)}>
                    <Trash2 size={16} strokeWidth={1.75} />
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
