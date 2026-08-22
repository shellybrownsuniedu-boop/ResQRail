import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { IconGauge, IconUsers, IconWallet, IconShield } from '../../components/Icons'

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: IconGauge, end: true },
  { to: '/admin/bookings', label: 'Bookings', icon: IconWallet },
  { to: '/admin/users', label: 'Users', icon: IconUsers },
  { to: '/admin/discounts', label: 'Discounts', icon: IconShield },
]

export default function AdminLayout() {
  const { isAdmin } = useApp()
  if (!isAdmin) return <Navigate to="/login" replace />

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <aside className="hidden w-52 shrink-0 border-r border-white/10 bg-white/[0.02] lg:flex lg:flex-col">
        <div className="p-4">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Admin Panel</p>
          <nav className="mt-1 flex flex-col gap-1">
            {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-blue/15 text-accent-cyan'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5 h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed bottom-20 left-0 right-0 z-40 border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden">
        <nav className="flex justify-around px-4 py-2">
          {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-accent-cyan' : 'text-slate-400'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex-1 pb-24 lg:pb-0">
        <Outlet />
      </div>
    </div>
  )
}
