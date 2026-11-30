import type { InputHTMLAttributes, ReactNode } from 'react'

/** Label + control + error. Si no pasas children, renderiza un <input>. */
export function Field({
  label,
  error,
  children,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; children?: ReactNode }) {
  const id = input.id ?? input.name
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-mid">{label}</label>
      {children ?? (
        <input id={id} className={`input ${error ? 'input-error' : ''}`} aria-invalid={!!error} {...input} />
      )}
      {error && <p className="text-sm text-neon-red">{error}</p>}
    </div>
  )
}
