import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp, getTierForBookings } from '../../context/AppContext'
import { SectionGlow, DotGrid } from '../../components/BackgroundDecor'
import {
  IconUsers, IconGauge, IconWallet, IconShield,
  IconTrain, IconPlane, IconBus, IconArrowRight,
} from '../../components/Icons'

function StatCard({ icon: Icon, label, value, sub, color = 'text-accent-cyan' }) {
  return (
    <div className="glass-card flex items-center gap-4 p-5">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-white">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
        {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

const TYPE_ICON = { Train: IconTrain, Flight: IconPlane, Bus: IconBus }

export default function AdminDashboard() {
  const { users, bookings, discounts } = useApp()

  const stats = useMemo(() => {
    const totalRevenue = bookings.reduce((s, b) => s + (b.finalFare ?? b.fare), 0)
    const totalSaved = bookings.reduce((s, b) => s + (b.discountApplied > 0 ? Math.round(b.fare * b.discountApplied / 100) : 0), 0)
    const byType = bookings.reduce((acc, b) => { acc[b.type] = (acc[b.type] || 0) + 1; return acc }, {})
    return { totalRevenue, totalSaved, byType }
  }, [bookings])

  const recentBookings = useMemo(() => [...bookings].sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt)).slice(0, 8), [bookings])

  const topUsers = useMemo(() => {
    const map = {}
    bookings.forEach((b) => {
      if (!map[b.userId]) map[b.userId] = { userId: b.userId, name: b.userName, count: 0, revenue: 0 }
      map[b.userId].count++
      map[b.userId].revenue += b.finalFare ?? b.fare
    })
    return Object.values(map).sort((a, b) => b.count - a.count).slice(0, 5)
  }, [bookings])

  return (
    <div className="section-pad relative mx-auto max-w-7xl py-10">
      <SectionGlow />
      <DotGrid />
      <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Admin Dashboard</h1>
          <p className="mt-1 text-slate-400">Overview of all platform activity and bookings.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/bookings" className="btn-secondary">Manage Bookings</Link>
          <Link to="/admin/discounts" className="btn-primary">Manage Discounts</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={IconUsers} label="Registered Users" value={users.length} color="text-accent-cyan" />
        <StatCard icon={IconGauge} label="Total Bookings" value={bookings.length} color="text-accent-blue" />
        <StatCard icon={IconWallet} label="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString('en-IN')}`} color="text-emerald-400" />
        <StatCard icon={IconShield} label="Discounts Saved" value={`₹${stats.totalSaved.toLocaleString('en-IN')}`} sub="loyalty savings given to users" color="text-yellow-400" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Mode split */}
        <div className="glass-card p-5">
          <h2 className="mb-4 text-base font-semibold text-white">Bookings by Mode</h2>
          <div className="space-y-3">
            {['Train', 'Flight', 'Bus'].map((t) => {
              const count = stats.byType[t] || 0
              const pct = bookings.length ? Math.round((count / bookings.length) * 100) : 0
              const Icon = TYPE_ICON[t]
              return (
                <div key={t}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-slate-300"><Icon className="h-4 w-4 text-accent-cyan" />{t}</span>
                    <span className="font-semibold text-white">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top travellers */}
        <div className="glass-card p-5">
          <h2 className="mb-4 text-base font-semibold text-white">Top Travellers</h2>
          <div className="space-y-3">
            {topUsers.map((u, i) => {
              const { tier, color } = getTierForBookings(u.count)
              return (
                <div key={u.userId} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-slate-300">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">{u.name}</p>
                      <p className={`text-xs font-semibold ${color}`}>{tier}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">{u.count} trips</p>
                    <p className="text-xs text-slate-400">₹{u.revenue.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Active discounts */}
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Active Discount Codes</h2>
            <Link to="/admin/discounts" className="text-xs text-accent-cyan hover:underline">Manage →</Link>
          </div>
          <div className="space-y-2.5">
            {discounts.filter((d) => d.active).slice(0, 5).map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <div>
                  <p className="text-sm font-mono font-semibold text-white">{d.code}</p>
                  <p className="text-xs text-slate-400">{d.description}</p>
                </div>
                <span className="pill border-emerald-400/30 bg-emerald-400/10 text-emerald-300">{d.percentage}% off</span>
              </div>
            ))}
            {discounts.filter((d) => d.active).length === 0 && (
              <p className="text-sm text-slate-500">No active discount codes.</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent bookings */}
      <div className="glass-card mt-6 overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="text-base font-semibold text-white">Recent Bookings</h2>
          <Link to="/admin/bookings" className="flex items-center gap-1 text-xs text-accent-cyan hover:underline">
            View all <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Booking ID', 'Traveller', 'Route', 'Type', 'Fare', 'Discount', 'Date'].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b, i) => {
                const Icon = TYPE_ICON[b.type] || IconTrain
                return (
                  <tr key={b.id} className={`border-b border-white/5 transition-colors hover:bg-white/5 ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                    <td className="px-6 py-3 font-mono text-xs text-slate-300">{b.id}</td>
                    <td className="px-6 py-3 font-medium text-white">{b.userName}</td>
                    <td className="px-6 py-3 text-slate-300">{b.source} → {b.destination}</td>
                    <td className="px-6 py-3">
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <Icon className="h-4 w-4 text-accent-cyan" />{b.type}
                      </span>
                    </td>
                    <td className="px-6 py-3 font-semibold text-white">₹{(b.finalFare ?? b.fare).toLocaleString('en-IN')}</td>
                    <td className="px-6 py-3">
                      {b.discountApplied > 0
                        ? <span className="pill border-emerald-400/30 bg-emerald-400/10 text-emerald-300">{b.discountApplied}% off</span>
                        : <span className="text-slate-500">—</span>}
                    </td>
                    <td className="px-6 py-3 text-slate-400">{new Date(b.bookedAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                )
              })}
              {recentBookings.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-8 text-center text-slate-500">No bookings yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
