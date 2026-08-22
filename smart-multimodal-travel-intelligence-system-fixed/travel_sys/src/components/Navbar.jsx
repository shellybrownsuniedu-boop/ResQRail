import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { IconLogo, IconMenu, IconClose, IconShield, IconUsers } from './Icons'
import { useApp } from '../context/AppContext'

const NAV_LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'FAQ', to: '/faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const { currentUser, isAdmin, isLoggedIn, logout } = useApp()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }) => `btn-ghost ${isActive ? 'text-white' : 'text-slate-300'}`

  const handleLogout = () => { logout(); setOpen(false); navigate('/') }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-ink/80 backdrop-blur-xl border-b border-white/10 shadow-glass' : 'bg-transparent border-b border-transparent'}`}>
      <nav className="section-pad mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2.5" aria-label="Smart Multimodal Travel Intelligence System - Home">
          <IconLogo className="h-9 w-9 shrink-0" />
          <span className="hidden truncate text-base font-bold tracking-tight text-white lg:block lg:text-lg">
            Smart Multimodal Travel Intelligence System
          </span>
          <span className="truncate text-lg font-bold tracking-tight text-white lg:hidden">RouteSense</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin" className={({ isActive }) => `btn-ghost flex items-center gap-1 ${isActive ? 'text-accent-cyan' : 'text-slate-300'}`}>
              <IconShield className="h-4 w-4" /> Admin
            </NavLink>
          )}
        </div>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          {isLoggedIn ? (
            <>
              {!isAdmin && (
                <Link to="/my-bookings" className="btn-ghost flex items-center gap-1.5">
                  <IconUsers className="h-4 w-4" />
                  <span className="max-w-[100px] truncate">{currentUser?.name?.split(' ')[0]}</span>
                </Link>
              )}
              {isAdmin && (
                <span className="pill border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan text-xs font-semibold flex items-center gap-1">
                  <IconShield className="h-3.5 w-3.5" /> Admin
                </span>
              )}
              <button onClick={handleLogout} className="btn-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/signup" className="btn-secondary">Sign Up</Link>
              <button className="btn-primary" onClick={() => navigate('/pnr')}>Get Started</button>
            </>
          )}
        </div>

        <button
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink/95 backdrop-blur-xl md:hidden">
          <div className="section-pad mx-auto flex max-w-7xl flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}
                className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-medium ${isActive ? 'bg-white/10 text-white' : 'text-slate-300'}`}>
                {link.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink to="/admin" onClick={() => setOpen(false)}
                className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-1.5 ${isActive ? 'bg-white/10 text-accent-cyan' : 'text-slate-300'}`}>
                <IconShield className="h-4 w-4" /> Admin Panel
              </NavLink>
            )}
            {isLoggedIn && !isAdmin && (
              <NavLink to="/my-bookings" onClick={() => setOpen(false)}
                className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-1.5 ${isActive ? 'bg-white/10 text-white' : 'text-slate-300'}`}>
                <IconUsers className="h-4 w-4" /> My Bookings
              </NavLink>
            )}
            <div className="mt-2 flex flex-col gap-2 px-4">
              {isLoggedIn
                ? <button onClick={handleLogout} className="btn-secondary w-full">Logout</button>
                : <>
                    <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary w-full">Login</Link>
                    <Link to="/signup" onClick={() => setOpen(false)} className="btn-secondary w-full">Sign Up</Link>
                    <button className="btn-primary w-full" onClick={() => { setOpen(false); navigate('/pnr') }}>Get Started</button>
                  </>
              }
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
