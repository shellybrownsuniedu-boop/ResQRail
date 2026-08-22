import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { SectionGlow } from '../../components/BackgroundDecor'
import { IconClose, IconCheck, IconWallet } from '../../components/Icons'

const EMPTY_FORM = { code: '', percentage: '', description: '', minBookings: 0 }

export default function AdminDiscounts() {
  const { discounts, addDiscount, toggleDiscount, deleteDiscount, updateDiscount, refresh } = useApp()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)
  const [editId, setEditId] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.code.trim()) e.code = 'Code is required.'
    if (!form.percentage || isNaN(form.percentage) || +form.percentage < 1 || +form.percentage > 100) e.percentage = 'Enter a % between 1 and 100.'
    if (!form.description.trim()) e.description = 'Description is required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (editId) {
      updateDiscount(editId, { ...form, percentage: +form.percentage, minBookings: +form.minBookings || 0 })
      setEditId(null)
    } else {
      addDiscount({ ...form, code: form.code.toUpperCase().trim(), percentage: +form.percentage, minBookings: +form.minBookings || 0, active: true })
    }
    refresh()
    setForm(EMPTY_FORM)
    setErrors({})
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleEdit = (d) => {
    setEditId(d.id)
    setForm({ code: d.code, percentage: String(d.percentage), description: d.description, minBookings: d.minBookings || 0 })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this discount code?')) {
      deleteDiscount(id)
      refresh()
    }
  }

  return (
    <div className="section-pad relative mx-auto max-w-5xl py-10">
      <SectionGlow />
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-white">Discount Management</h1>
        <p className="mt-1 text-slate-400">Create and manage loyalty discount codes for travellers.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Form */}
        <div className="glass-card h-fit p-6">
          <h2 className="mb-5 text-lg font-bold text-white">{editId ? 'Edit Discount Code' : 'Add New Discount Code'}</h2>
          {saved && (
            <div className="alert-success mb-4">
              <IconCheck className="h-4 w-4 shrink-0" />
              <span>Discount {editId ? 'updated' : 'created'} successfully.</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Discount Code</label>
              <input value={form.code} onChange={(e) => setForm(f => ({ ...f, code: e.target.value }))} placeholder="e.g. SILVER6" className="input-field uppercase" />
              {errors.code && <p className="mt-1 text-xs text-rose-400">{errors.code}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Discount Percentage (%)</label>
              <input type="number" value={form.percentage} onChange={(e) => setForm(f => ({ ...f, percentage: e.target.value }))} placeholder="e.g. 10" min="1" max="100" className="input-field" />
              {errors.percentage && <p className="mt-1 text-xs text-rose-400">{errors.percentage}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Description</label>
              <input value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} placeholder="e.g. Silver tier loyalty reward" className="input-field" />
              {errors.description && <p className="mt-1 text-xs text-rose-400">{errors.description}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Minimum Bookings Required</label>
              <input type="number" value={form.minBookings} onChange={(e) => setForm(f => ({ ...f, minBookings: e.target.value }))} placeholder="0" min="0" className="input-field" />
            </div>
            <div className="flex gap-2 pt-1">
              {editId && (
                <button type="button" onClick={() => { setEditId(null); setForm(EMPTY_FORM) }} className="btn-secondary flex-1">Cancel</button>
              )}
              <button type="submit" className="btn-primary flex-1">
                <IconCheck className="h-4 w-4" />
                {editId ? 'Save Changes' : 'Create Code'}
              </button>
            </div>
          </form>

          {/* Tier guide */}
          <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Loyalty Tier Guide</p>
            {[
              { tier: 'New', desc: '0-1 bookings', discount: 0, color: 'text-slate-400' },
              { tier: 'Silver', desc: '2-4 bookings', discount: 6, color: 'text-slate-300' },
              { tier: 'Gold', desc: '5-9 bookings', discount: 12, color: 'text-yellow-300' },
              { tier: 'Platinum', desc: '10+ bookings', discount: 20, color: 'text-cyan-300' },
            ].map((t) => (
              <div key={t.tier} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <div>
                  <p className={`text-sm font-semibold ${t.color}`}>{t.tier}</p>
                  <p className="text-xs text-slate-500">{t.desc}</p>
                </div>
                <span className={`text-sm font-bold ${t.color}`}>{t.discount > 0 ? `${t.discount}% off` : 'No discount'}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Codes list */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">{discounts.length} Discount Code{discounts.length !== 1 ? 's' : ''}</h2>
          </div>
          {discounts.map((d) => (
            <div key={d.id} className={`glass-card flex flex-col gap-3 p-4 transition-opacity ${!d.active ? 'opacity-50' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 text-accent-cyan">
                    <IconWallet className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-base font-bold text-white">{d.code}</p>
                    <p className="text-xs text-slate-400">{d.description}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button onClick={() => handleEdit(d)} className="pill hover:border-accent-cyan/40 hover:text-white transition-colors">Edit</button>
                  <button onClick={() => toggleDiscount(d.id)} className={`pill transition-colors ${d.active ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'text-slate-500 hover:text-white'}`}>
                    {d.active ? 'Active' : 'Inactive'}
                  </button>
                  <button onClick={() => handleDelete(d.id)} className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-500/10 hover:text-rose-400 transition-colors">
                    <IconClose className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="pill border-accent-cyan/30 text-accent-cyan font-bold">{d.percentage}% off</span>
                <span className="pill">Min {d.minBookings || 0} booking{d.minBookings !== 1 ? 's' : ''}</span>
                <span className="pill">Used {d.usageCount || 0} time{d.usageCount !== 1 ? 's' : ''}</span>
              </div>
            </div>
          ))}
          {discounts.length === 0 && (
            <div className="glass-card p-10 text-center text-slate-500">No discount codes yet. Create one.</div>
          )}
        </div>
      </div>
    </div>
  )
}
