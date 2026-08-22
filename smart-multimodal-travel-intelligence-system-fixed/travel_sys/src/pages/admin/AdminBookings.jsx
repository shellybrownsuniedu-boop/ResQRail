import { useState, useMemo } from 'react'
import { useApp, getTierForBookings } from '../../context/AppContext'
import { SectionGlow } from '../../components/BackgroundDecor'
import { IconTrain, IconPlane, IconBus, IconClose, IconSearch } from '../../components/Icons'

const TYPE_ICON = { Train: IconTrain, Flight: IconPlane, Bus: IconBus }

export default function AdminBookings() {
  const { bookings, users, deleteBooking, refresh } = useApp()
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('All')
  const [sortBy, setSortBy] = useState('date_desc')

  const processed = useMemo(() => {
    let list = [...bookings]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((b) =>
        b.userName?.toLowerCase().includes(q) ||
        b.id?.toLowerCase().includes(q) ||
        b.source?.toLowerCase().includes(q) ||
        b.destination?.toLowerCase().includes(q) ||
        b.pnr?.includes(q)
      )
    }
    if (filterType !== 'All') list = list.filter((b) => b.type === filterType)
    switch (sortBy) {
      case 'date_asc':  list.sort((a, b) => new Date(a.bookedAt) - new Date(b.bookedAt)); break
      case 'fare_desc': list.sort((a, b) => (b.finalFare ?? b.fare) - (a.finalFare ?? a.fare)); break
      case 'fare_asc':  list.sort((a, b) => (a.finalFare ?? a.fare) - (b.finalFare ?? b.fare)); break
      default:          list.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt))
    }
    return list
  }, [bookings, search, filterType, sortBy])

  const userBookingCount = useMemo(() => {
    const map = {}
    bookings.forEach((b) => { map[b.userId] = (map[b.userId] || 0) + 1 })
    return map
  }, [bookings])

  const handleDelete = (id) => {
    if (window.confirm('Remove this booking record?')) {
      deleteBooking(id)
      refresh()
    }
  }

  return (
    <div className="section-pad relative mx-auto max-w-7xl py-10">
      <SectionGlow />
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-white">Booking Management</h1>
        <p className="mt-1 text-slate-400">All passenger bookings with loyalty tier and discount tracking.</p>
      </div>

      {/* Filters */}
      <div className="glass-card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, PNR, route…" className="input-field pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Train', 'Flight', 'Bus'].map((t) => (
            <button key={t} onClick={() => setFilterType(t)}
              className={`pill transition-colors ${filterType === t ? 'border-accent-cyan/50 bg-accent-cyan/10 text-white' : 'hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
          className="input-field w-full sm:w-48 bg-ink text-sm">
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
          <option value="fare_desc">Fare: High → Low</option>
          <option value="fare_asc">Fare: Low → High</option>
        </select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <p className="text-sm text-slate-400">{processed.length} booking{processed.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['ID', 'Traveller', 'PNR', 'Route', 'Type', 'Original Fare', 'Discount', 'Final Fare', 'Tier', 'Date', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {processed.map((b, i) => {
                const Icon = TYPE_ICON[b.type] || IconTrain
                const count = userBookingCount[b.userId] || 0
                const { tier, color, badge } = getTierForBookings(count)
                return (
                  <tr key={b.id} className={`border-b border-white/5 transition-colors hover:bg-white/5 ${i % 2 ? 'bg-white/[0.02]' : ''}`}>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">{b.id}</td>
                    <td className="px-4 py-3 font-medium text-white">{b.userName}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">{b.pnr}</td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{b.source} → {b.destination}</td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <Icon className="h-4 w-4 text-accent-cyan" />{b.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">₹{b.fare.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      {b.discountApplied > 0
                        ? <span className="pill border-emerald-400/30 bg-emerald-400/10 text-emerald-300 font-semibold">{b.discountApplied}% off</span>
                        : <span className="text-slate-600">—</span>}
                    </td>
                    <td className="px-4 py-3 font-bold text-white">₹{(b.finalFare ?? b.fare).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <span className={`pill ${badge} ${color} font-semibold`}>{tier}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">{new Date(b.bookedAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleDelete(b.id)} className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400">
                        <IconClose className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
              {processed.length === 0 && (
                <tr><td colSpan={11} className="px-6 py-12 text-center text-slate-500">No bookings match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
