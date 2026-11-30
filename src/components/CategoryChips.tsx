import type { CategoriaResponse } from '../types/api'
import { categoryColor } from '../lib/media'

export function CategoryChips({
  categorias,
  value,
  onChange,
}: {
  categorias: CategoriaResponse[]
  value?: number
  onChange: (id?: number) => void
}) {
  const chip = (active: boolean, activeBg: string) =>
    `shrink-0 rounded-full border px-4 py-1.5 text-sm transition duration-100 ${active ? `${activeBg} border-transparent text-void font-semibold` : 'border-line bg-card text-ink-mid hover:text-ink-hi'}`
  return (
    <div className="relative -mx-4 md:mx-0">
      <div className="flex gap-2 overflow-x-auto px-4 pb-2 md:px-0 [scrollbar-width:none]" role="toolbar" aria-label="Filtrar por categoría">
        <button type="button" aria-pressed={value == null} className={chip(value == null, 'bg-ink-hi')} onClick={() => onChange(undefined)}>
          Todo
        </button>
        {categorias.map((c) => (
          <button
            type="button"
            key={c.id}
            aria-pressed={value === c.id}
            className={chip(value === c.id, categoryColor(c.id).bg)}
            onClick={() => onChange(c.id)}
          >
            {c.nombre}
          </button>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-void md:hidden" />
    </div>
  )
}
