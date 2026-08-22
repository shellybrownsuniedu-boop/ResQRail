import { useMemo } from 'react'
import { useApp, getTierForBookings } from '../../context/AppContext'
import { SectionGlow } from '../../components/BackgroundDecor'
import { IconUsers, IconStar } from '../../components/Icons'

export default function AdminUsers() {
  const { users, bookings } = useApp()

  const enriched = useMemo(() => {
    return users.map((u) => {
      const ub = bookings.filter((b) => b.userId === u.id)
      const totalSpent = ub.reduce((s, b) => s + (b.finalFare ?? b.fare), 0)
      const totalSaved = ub.reduce((s, b) => s + (b.discountApplied > 0 ? Math.round(b.fare * b.discountApplied / 100) : 0), 0)
      const tier = getTierForBookings(ub.length)
      return { ...u, bookingCount: ub.length, totalSpent, totalSaved, ...tier }
    }).sort((a, b) => b.bookingCount - a.bookingCount)
  }, [users, bookings])

  const nextTierLabel = (count) => {
    if (count >= 10) return 'Max tier reached'
    if (count >= 5) return `${10 - count} more for Platinum`
    if (count >= 2) return `${5 - count} more for Gold`
    return `${2 - count} more for Silver`
  }

  return (
    <div className="section-pad relative mx-auto max-w-7xl py-10">
      <SectionGlow />
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-white">User Management</h1>
        <p className="mt-1 text-slate-400">All registered travellers with their loyalty tier and booking history.</p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-accent-cyan"><IconUsers className="h-6 w-6" /></div>
          <div><p className="text-2xl font-extrabold text-white">{users.length}</p><p className="text-sm text-slate-400">Total Users</p></div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-yellow-400"><IconStar className="h-6 w-6" /></div>
          <div>
            <p className="text-2xl font-extrabold text-white">{enriched.filter(u => u.tier !== 'New').length}</p>
            <p className="text-sm text-slate-400">Loyalty Members</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-emerald-400"><IconStar className="h-6 w-6" /></div>
          <div>
            <p className="text-2xl font-extrabold text-white">
              ₹{enriched.reduce((s, u) => s + u.totalSaved, 0).toLocaleString('en-IN')}
            </p>
            <p className="text-sm text-slate-400">Total Discounts Given</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {enriched.map((u) => (
          <div key={u.id} className="glass-card card-hover p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/30 to-accent-cyan/30 text-lg font-bold text-white">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">{u.name}</p>
                  <p className="text-xs text-slate-400">{u.email || u.username}</p>
                </div>
              </div>
              <span className={`pill ${u.badge} ${u.color} font-semibold text-xs`}>{u.tier}</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-center">
              <div>
                <p className="text-lg font-bold text-white">{u.bookingCount}</p>
                <p className="text-xs text-slate-400">Trips</p>
              </div>
              <div>
                <p className="text-base font-bold text-white">₹{u.totalSpent.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-400">Spent</p>
              </div>
              <div>
                <p className="text-base font-bold text-emerald-400">₹{u.totalSaved.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-400">Saved</p>
              </div>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
                <span>Loyalty Progress</span>
                <span>{nextTierLabel(u.bookingCount)}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan transition-all duration-700"
                  style={{ width: `${Math.min(100, (u.bookingCount / 10) * 100)}%` }}
                />
              </div>
            </div>

            {u.discount > 0 && (
              <p className="mt-3 text-xs text-emerald-400">✓ Eligible for {u.discount}% loyalty discount on next booking</p>
            )}

            <p className="mt-2 text-xs text-slate-500">
              Joined {new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
        ))}
        {enriched.length === 0 && (
          <div className="glass-card col-span-3 p-10 text-center text-slate-500">No registered users yet.</div>
        )}
      </div>
    </div>
  )
}
