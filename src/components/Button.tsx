import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'signature'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition duration-100 ease-glide active:translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none'
const variants: Record<Variant, string> = {
  primary: 'bg-neon-magenta text-white hover:shadow-glow-magenta',
  secondary: 'bg-raised border border-line text-ink-hi hover:border-ink-low',
  ghost: 'text-ink-mid hover:text-ink-hi hover:bg-raised',
  danger: 'border border-neon-red text-neon-red hover:bg-neon-red hover:text-white',
  // Borde con gradiente firma: solo para "Subir video" (design.md §7.1)
  signature: 'bg-signature p-px [&>span]:bg-cinema [&>span]:rounded-[13px] [&>span]:px-4 [&>span]:h-full [&>span]:inline-flex [&>span]:items-center [&>span]:gap-2 hover:shadow-glow-magenta',
}
const sizes: Record<Size, string> = { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4', lg: 'h-12 px-6 text-lg' }

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `${base} ${variants[variant]} ${variant === 'signature' ? sizes[size].replace(/px-\d+/, '') : sizes[size]} ${extra}`
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button type="button" className={buttonClass(variant, size, className)} {...props} />
}
