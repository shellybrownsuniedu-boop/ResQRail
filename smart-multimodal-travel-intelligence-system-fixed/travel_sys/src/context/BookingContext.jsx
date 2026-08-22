import { createContext, useContext, useState, useEffect } from 'react'

const STORAGE_KEY = 'routesense-selected-booking'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [selection, setSelection] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    try {
      if (selection) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(selection))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // ignore storage errors (e.g. private browsing)
    }
  }, [selection])

  return (
    <BookingContext.Provider value={{ selection, setSelection }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within a BookingProvider')
  return ctx
}
