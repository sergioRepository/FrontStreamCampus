import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Home, Tags, Upload, UserRound } from 'lucide-react'
import { buttonClass } from './Button'
import { UserPicker } from './UserPicker'

const nav = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/categorias', label: 'Categorías', icon: Tags },
  { to: '/subir', label: 'Subir', icon: Upload },
  { to: '/perfil', label: 'Perfil', icon: UserRound },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors ${isActive ? 'bg-raised text-neon-magenta' : 'text-ink-mid hover:bg-raised hover:text-ink-hi'}`

export function Layout() {
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-cinema/90 px-4 backdrop-blur">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight">
          <span className="bg-signature bg-clip-text text-transparent">StreamCampus</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/subir" className={buttonClass('signature', 'md', 'hidden sm:inline-flex')}>
            <span><Upload size={18} strokeWidth={1.75} /> Subir</span>
          </Link>
          <UserPicker />
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 border-r border-line bg-cinema p-3 md:block">
          <nav className="flex flex-col gap-1" aria-label="Principal">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
                <Icon size={20} strokeWidth={1.75} /> {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        {/* key = pathname: cada página entra con fundido (versión simple de la "cortina") */}
        <main key={pathname} className="min-w-0 flex-1 animate-rise px-4 pb-24 pt-6 md:px-8 md:pb-10">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-cinema md:hidden" aria-label="Principal móvil">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-xs ${isActive ? 'text-neon-magenta' : 'text-ink-mid'}`}
          >
            <Icon size={22} strokeWidth={1.75} /> {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
