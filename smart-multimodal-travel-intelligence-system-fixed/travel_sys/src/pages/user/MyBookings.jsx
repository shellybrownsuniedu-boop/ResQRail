import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp, getTierForBookings } from '../../context/AppContext'
import { SectionGlow, DotGrid } from '../../components/BackgroundDecor'
import { IconTrain, IconPlane, IconBus, IconWallet, IconStar, IconArrowRight, IconShield } from '../../components/Icons'

const TYPE_ICON = { Train: IconTrain, Flight: IconPlane, Bus: IconBus }

export default function MyBookings() {
  const { currentUser, getUserBookings } = useApp()
  const bookings = useMemo(() => {
    if (!currentUser) return []
    return getUserBookings(currentUser.id).sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt))
  }, [currentUser, getUserBookings])

  const { tier, discount, color, badge } = getTierForBookings(bookings.length)
  const totalSpent = bookings.reduce((s, b) => s + (b.finalFare ?? b.fare), 0)
  const totalSaved = bookings.reduce((s, b) => s + (b.discountApplied > 0 ? Math.round(b.fare * b.discountApplied / 100) : 0), 0)

  const nextTierInfo = () => {
    if (bookings.length >= 10) return { label: 'Platinum — maximum tier', progress: 100 }
    if (bookings.length >= 5)  return { label: `${10 - bookings.length} more trip${10 - bookings.length > 1 ? 's' : ''} to Platinum (20% off)`, progress: (bookings.length / 10) * 100 }
    if (bookings.length >= 2)  return { label: `${5 - bookings.length} more trip${5 - bookings.length > 1 ? 's' : ''} to Gold (12% off)`, progress: (bookings.length / 5) * 100 }
    return { label: `${2 - bookings.length} more trip${2 - bookings.length > 1 ? 's' : ''} to Silver (6% off)`, progress: (bookings.length / 2) * 100 }
  }
  const { label: tierLabel, progress: tierProgress } = nextTierInfo()

  if (!currentUser) {
    return (
      <div className="section-pad mx-auto max-w-xl py-24 text-center">
        <h2 className="text-2xl font-extrabold text-white">Please log in to view your bookings</h2>
        <Link to="/login" className="btn-primary mt-6">Login</Link>
      </div>
    )
  }

  return (
    <div className="section-pad relative mx-auto max-w-5xl py-12">
      <SectionGlow />
      <DotGrid />

      {/* Profile header */}
      <div className="glass-card mb-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue to-accent-cyan text-2xl font-extrabold text-white shadow-glow">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">{currentUser.name}</h1>
            <p className="text-sm text-slate-400">{currentUser.email || currentUser.username}</p>
            <span className={`pill mt-1.5 inline-block ${badge} ${color} font-semibold`}>{tier} Member</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 sm:text-right">
          <div>
            <p className="text-2xl font-extrabold text-white">{bookings.length}</p>
            <p className="text-xs text-slate-400">Total Trips</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">₹{totalSpent.toLocaleString('en-IN')}</p>
            <p className="text-xs text-slate-400">Total Spent</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-emerald-400">₹{totalSaved.toLocaleString('en-IN')}</p>
            <p className="text-xs text-slate-400">Saved</p>
          </div>
        </div>
      </div>

      {/* Loyalty card */}
      <div className="glass-card mb-6 overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 text-accent-cyan">
              <IconStar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-base font-bold text-white">Loyalty Rewards</p>
              <p className={`text-sm font-semibold ${color}`}>{tier} Tier{discount > 0 ? ` — ${discount}% off every booking` : ''}</p>
            </div>
          </div>
          {discount > 0 && (
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-center">
              <p className="text-xl font-extrabold text-emerald-400">{discount}% OFF</p>
              <p className="text-xs text-emerald-300">Applied automatically on your next booking</p>
            </div>
          )}
        </div>
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-400">Progress</span>
            <span className="text-slate-300">{tierLabel}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan transition-all duration-1000"
              style={{ width: `${Math.min(100, tierProgress)}%` }}
            />
          </div>
          <div className="mt-3 grid grid-cols-4 text-center text-xs">
            {[{ t: 'New', b: 0 }, { t: 'Silver', b: 2 }, { t: 'Gold', b: 5 }, { t: 'Platinum', b: 10 }].map(({ t, b }) => (
              <div key={t} className={bookings.length >= b ? color : 'text-slate-600'}>
                <div className={`mx-auto mb-1 h-2 w-2 rounded-full ${bookings.length >= b ? 'bg-accent-cyan' : 'bg-white/10'}`} />
                {t}
              </div>
            ))}
          </div>
        </div>
        {discount === 0 && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-400">
            <IconShield className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
            Complete 2 trips to unlock Silver status and start saving on every booking automatically.
          </div>
        )}
      </div>

      {/* Booking history */}
      <h2 className="mb-4 text-lg font-bold text-white">Booking History</h2>
      {bookings.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <p className="text-slate-400">You haven't made any bookings yet.</p>
          <Link to="/pnr" className="btn-primary mt-6">
            Plan Your First Journey <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const Icon = TYPE_ICON[b.type] || IconTrain
            const saved = b.discountApplied > 0 ? Math.round(b.fare * b.discountApplied / 100) : 0
            return (
              <div key={b.id} className="glass-card card-hover flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{b.name}</p>
                    <p className="text-sm text-slate-400">{b.source} → {b.destination}</p>
                    <p className="text-xs text-slate-500">PNR: {b.pnr} · {new Date(b.bookedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:text-right">
                  <div className="flex items-center gap-1.5 text-sm text-slate-300">
                    <span>{b.departure} → {b.arrival}</span>
                    <span className="text-slate-500">·</span>
                    <span>{b.duration}</span>
                  </div>
                  <div>
                    {b.discountApplied > 0 && (
                      <p className="text-xs text-slate-400 line-through">₹{b.fare.toLocaleString('en-IN')}</p>
                    )}
                    <p className="flex items-center gap-1 font-bold text-white">
                      <IconWallet className="h-3.5 w-3.5 text-accent-cyan" />
                      ₹{(b.finalFare ?? b.fare).toLocaleString('en-IN')}
                    </p>
                    {saved > 0 && <p className="text-xs text-emerald-400">Saved ₹{saved.toLocaleString('en-IN')}</p>}
                  </div>
                  <span className="pill border-emerald-400/30 bg-emerald-400/10 text-emerald-300 text-xs">{b.status}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-8 text-center">
        <Link to="/pnr" className="btn-primary">
          Plan Another Journey <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
