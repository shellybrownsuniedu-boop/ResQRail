// Central application store using React Context + localStorage.
// Manages two modes: 'admin' and 'user'.
// Admin credentials: username=admin  password=admin123
// Regular users: created via signup.
// Data is persisted in localStorage under namespaced keys.

import { createContext, useContext, useState, useCallback } from 'react'

const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123' }
const STORAGE_KEYS = {
  currentUser: 'rs_current_user',
  users: 'rs_users',
  bookings: 'rs_bookings',
  discounts: 'rs_discounts',
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}
function generateId() {
  return Math.random().toString(36).slice(2, 10).toUpperCase()
}

// Discount tier logic — purely based on number of completed bookings
export function getTierForBookings(count) {
  if (count >= 10) return { tier: 'Platinum', discount: 20, color: 'text-cyan-300', badge: 'bg-cyan-400/10 border-cyan-400/30' }
  if (count >= 5)  return { tier: 'Gold',     discount: 12, color: 'text-yellow-300', badge: 'bg-yellow-400/10 border-yellow-400/30' }
  if (count >= 2)  return { tier: 'Silver',   discount: 6,  color: 'text-slate-300',  badge: 'bg-slate-400/10 border-slate-400/30' }
  return               { tier: 'New',      discount: 0,  color: 'text-slate-400',  badge: 'bg-white/5 border-white/10' }
}

// ── Seed data so the admin panel never looks empty ────────────────────────────
function seedInitialData() {
  let users = load(STORAGE_KEYS.users, null)
  if (users) return  // already seeded

  const demoUsers = [
    { id: 'U1', name: 'Priya Sharma', email: 'priya@example.com', username: 'priya.sharma', password: 'demo', createdAt: new Date(Date.now()-8e6*1000).toISOString(), role: 'user' },
    { id: 'U2', name: 'Arjun Mehta', email: 'arjun@example.com', username: 'arjun.mehta', password: 'demo', createdAt: new Date(Date.now()-5e6*1000).toISOString(), role: 'user' },
    { id: 'U3', name: 'Sneha Iyer', email: 'sneha@example.com', username: 'sneha.iyer', password: 'demo', createdAt: new Date(Date.now()-2e6*1000).toISOString(), role: 'user' },
  ]

  const demoBookings = [
    { id: 'B001', userId: 'U1', userName: 'Priya Sharma', pnr: '1234567890', type: 'Train', name: 'Rajdhani Express', source: 'New Delhi', destination: 'Mumbai', fare: 1850, departure: '06:00', arrival: '22:30', duration: '16h 30m', bookedAt: new Date(Date.now()-7e6*1000).toISOString(), discountApplied: 0, status: 'Confirmed' },
    { id: 'B002', userId: 'U1', userName: 'Priya Sharma', pnr: '2345678901', type: 'Flight', name: 'IndiGo', source: 'Mumbai', destination: 'Bengaluru', fare: 4200, departure: '09:15', arrival: '11:00', duration: '1h 45m', bookedAt: new Date(Date.now()-6e5*1000).toISOString(), discountApplied: 6, status: 'Confirmed' },
    { id: 'B003', userId: 'U2', userName: 'Arjun Mehta', pnr: '3456789012', type: 'Bus', name: 'Volvo Multi-Axle Sleeper', source: 'Pune', destination: 'Goa', fare: 950, departure: '21:00', arrival: '06:30', duration: '9h 30m', bookedAt: new Date(Date.now()-4e5*1000).toISOString(), discountApplied: 0, status: 'Confirmed' },
    { id: 'B004', userId: 'U2', userName: 'Arjun Mehta', pnr: '4567890123', type: 'Train', name: 'Shatabdi Express', source: 'Jaipur', destination: 'New Delhi', fare: 780, departure: '06:15', arrival: '10:45', duration: '4h 30m', bookedAt: new Date(Date.now()-2e5*1000).toISOString(), discountApplied: 6, status: 'Confirmed' },
    { id: 'B005', userId: 'U3', userName: 'Sneha Iyer', pnr: '5678901234', type: 'Train', name: 'Vande Bharat Express', source: 'Chennai', destination: 'Bengaluru', fare: 620, departure: '07:00', arrival: '10:45', duration: '3h 45m', bookedAt: new Date(Date.now()-1e4*1000).toISOString(), discountApplied: 0, status: 'Confirmed' },
  ]

  const demoDiscounts = [
    { id: 'D001', code: 'SILVER6', percentage: 6, description: 'Silver tier loyalty reward', minBookings: 2, active: true, usageCount: 2 },
    { id: 'D002', code: 'GOLD12',  percentage: 12, description: 'Gold tier loyalty reward', minBookings: 5, active: true, usageCount: 0 },
    { id: 'D003', code: 'PLAT20', percentage: 20, description: 'Platinum tier loyalty reward', minBookings: 10, active: true, usageCount: 0 },
    { id: 'D004', code: 'WELCOME', percentage: 5, description: 'First booking welcome bonus', minBookings: 0, active: true, usageCount: 3 },
  ]

  save(STORAGE_KEYS.users, demoUsers)
  save(STORAGE_KEYS.bookings, demoBookings)
  save(STORAGE_KEYS.discounts, demoDiscounts)
}

seedInitialData()

// ── Context ───────────────────────────────────────────────────────────────────
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => load(STORAGE_KEYS.currentUser, null))
  const [users, setUsersState] = useState(() => load(STORAGE_KEYS.users, []))
  const [bookings, setBookingsState] = useState(() => load(STORAGE_KEYS.bookings, []))
  const [discounts, setDiscountsState] = useState(() => load(STORAGE_KEYS.discounts, []))

  const persistUsers = (v) => { setUsersState(v); save(STORAGE_KEYS.users, v) }
  const persistBookings = (v) => { setBookingsState(v); save(STORAGE_KEYS.bookings, v) }
  const persistDiscounts = (v) => { setDiscountsState(v); save(STORAGE_KEYS.discounts, v) }

  // ── Auth ──────────────────────────────────────────────────────────────────
  const login = useCallback((username, password) => {
    // Admin check
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const adminUser = { id: 'ADMIN', name: 'Administrator', username: 'admin', role: 'admin' }
      setCurrentUser(adminUser)
      save(STORAGE_KEYS.currentUser, adminUser)
      return { ok: true, role: 'admin' }
    }
    // Regular user check
    const found = load(STORAGE_KEYS.users, []).find(
      (u) => u.username === username && u.password === password
    )
    if (found) {
      const usr = { id: found.id, name: found.name, username: found.username, email: found.email, role: 'user' }
      setCurrentUser(usr)
      save(STORAGE_KEYS.currentUser, usr)
      return { ok: true, role: 'user' }
    }
    return { ok: false, error: 'Invalid username or password.' }
  }, [])

  const signup = useCallback((name, email, username, password) => {
    const existing = load(STORAGE_KEYS.users, [])
    if (existing.find((u) => u.username === username)) {
      return { ok: false, error: 'Username already taken.' }
    }
    if (existing.find((u) => u.email === email)) {
      return { ok: false, error: 'Email already registered.' }
    }
    const newUser = { id: 'U' + generateId(), name, email, username, password, createdAt: new Date().toISOString(), role: 'user' }
    const updated = [...existing, newUser]
    persistUsers(updated)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    setCurrentUser(null)
    save(STORAGE_KEYS.currentUser, null)
  }, [])

  // ── Bookings ──────────────────────────────────────────────────────────────
  const addBooking = useCallback((bookingData) => {
    const all = load(STORAGE_KEYS.bookings, [])
    const userBookingCount = all.filter((b) => b.userId === bookingData.userId).length
    const { discount } = getTierForBookings(userBookingCount)
    const discountedFare = Math.round(bookingData.fare * (1 - discount / 100))
    const booking = {
      id: 'B' + generateId(),
      ...bookingData,
      discountApplied: discount,
      finalFare: discountedFare,
      status: 'Confirmed',
      bookedAt: new Date().toISOString(),
    }
    const updated = [...all, booking]
    persistBookings(updated)
    return booking
  }, [])

  const getUserBookings = useCallback((userId) => {
    return load(STORAGE_KEYS.bookings, []).filter((b) => b.userId === userId)
  }, [])

  // ── Discounts ─────────────────────────────────────────────────────────────
  const addDiscount = useCallback((data) => {
    const all = load(STORAGE_KEYS.discounts, [])
    const newD = { id: 'D' + generateId(), ...data, usageCount: 0 }
    const updated = [...all, newD]
    persistDiscounts(updated)
  }, [])

  const toggleDiscount = useCallback((id) => {
    const all = load(STORAGE_KEYS.discounts, [])
    persistDiscounts(all.map((d) => d.id === id ? { ...d, active: !d.active } : d))
  }, [])

  const deleteDiscount = useCallback((id) => {
    persistDiscounts(load(STORAGE_KEYS.discounts, []).filter((d) => d.id !== id))
  }, [])

  const updateDiscount = useCallback((id, changes) => {
    persistDiscounts(load(STORAGE_KEYS.discounts, []).map((d) => d.id === id ? { ...d, ...changes } : d))
  }, [])

  const deleteBooking = useCallback((id) => {
    persistBookings(load(STORAGE_KEYS.bookings, []).filter((b) => b.id !== id))
  }, [])

  // Reload from storage (after mutations)
  const refresh = useCallback(() => {
    setUsersState(load(STORAGE_KEYS.users, []))
    setBookingsState(load(STORAGE_KEYS.bookings, []))
    setDiscountsState(load(STORAGE_KEYS.discounts, []))
  }, [])

  const isAdmin = currentUser?.role === 'admin'
  const isLoggedIn = !!currentUser

  return (
    <AppContext.Provider value={{
      currentUser, isAdmin, isLoggedIn,
      users, bookings, discounts,
      login, signup, logout,
      addBooking, getUserBookings,
      addDiscount, toggleDiscount, deleteDiscount, updateDiscount, deleteBooking,
      refresh,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
