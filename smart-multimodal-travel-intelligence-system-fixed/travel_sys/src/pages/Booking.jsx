import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { useApp, getTierForBookings } from '../context/AppContext'
import { fareToDisplay, getBookingPartner } from '../utils/generateData'
import { SectionGlow, DotGrid } from '../components/BackgroundDecor'
import {
  IconTrain, IconBus, IconPlane, IconClock, IconWallet,
  IconArrowRight, IconSeat, IconShield, IconStar, IconCheck,
} from '../components/Icons'

const TYPE_ICON = { Train: IconTrain, Bus: IconBus, Flight: IconPlane }

export default function Booking() {
  const { selection, setSelection } = useBooking()
  const { currentUser, isLoggedIn, getUserBookings, addBooking } = useApp()
  const navigate = useNavigate()
  const [redirectMessage, setRedirectMessage] = useState('')
  const [bookingRecorded, setBookingRecorded] = useState(false)

  useEffect(() => {
    if (!redirectMessage) return
    const t = setTimeout(() => setRedirectMessage(''), 5000)
    return () => clearTimeout(t)
  }, [redirectMessage])

  const userBookings = useMemo(() => {
    if (!isLoggedIn || !currentUser) return []
    return getUserBookings(currentUser.id)
  }, [isLoggedIn, currentUser, getUserBookings])

  const { tier, discount, color, badge } = getTierForBookings(userBookings.length)
  const discountedFare = selection?.option
    ? Math.round(selection.option.fare * (1 - discount / 100))
    : 0
  const savedAmount = selection?.option ? selection.option.fare - discountedFare : 0

  if (!selection || !selection.option) {
    return (
      <div className="section-pad relative mx-auto max-w-2xl py-24 text-center">
        <SectionGlow />
        <span className="pill">Booking</span>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">No journey selected yet</h1>
        <p className="mt-3 text-slate-400">Check your PNR and select a route to continue.</p>
        <Link to="/pnr" className="btn-primary mt-8">Check PNR Status <IconArrowRight className="h-4 w-4" /></Link>
      </div>
    )
  }

  const { option, pnr } = selection
  const Icon = TYPE_ICON[option.type] || IconTrain
  const partner = getBookingPartner(option.type)

  const handleBookNow = () => {
    setRedirectMessage(`Redirecting to ${partner.name} — our trusted ${option.type.toLowerCase()} booking partner…`)
    // Record booking in app store (persists loyalty progress)
    if (isLoggedIn && currentUser && !bookingRecorded) {
      addBooking({
        userId: currentUser.id,
        userName: currentUser.name,
        pnr,
        type: option.type,
        name: option.name,
        source: option.source,
        destination: option.destination,
        fare: option.fare,
        departure: option.departure,
        arrival: option.arrival,
        duration: option.duration,
      })
      setBookingRecorded(true)
    }
    window.open(partner.url, '_blank', 'noopener,noreferrer')
  }

  const handleStartNew = () => { setSelection(null); navigate('/pnr') }

  return (
    <div className="section-pad relative mx-auto max-w-4xl py-16">
      <SectionGlow />
      <DotGrid className="opacity-60" />

      <div className="text-center">
        <span className="pill">Booking</span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">Review your journey</h1>
        <p className="mt-4 text-slate-400">Confirm the details below, then continue to {partner.name} to complete your booking securely.</p>
      </div>

      {/* Loyalty discount callout */}
      {isLoggedIn && (
        <div className={`glass-card mt-8 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${discount > 0 ? 'border border-emerald-400/30 bg-emerald-400/5' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-accent-cyan">
              <IconStar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {discount > 0
                  ? `${tier} Loyalty Discount Applied — ${discount}% off`
                  : `${tier} Member — Earn rewards with each booking`}
              </p>
              <p className="text-xs text-slate-400">
                {discount > 0
                  ? `You save ₹${savedAmount.toLocaleString('en-IN')} on this trip.`
                  : `Complete ${2 - userBookings.length > 0 ? 2 - userBookings.length : 0} more trip${2 - userBookings.length !== 1 ? 's' : ''} to unlock Silver (6% off).`}
              </p>
            </div>
          </div>
          {discount > 0 && (
            <div className="shrink-0 text-right">
              <p className="text-xs text-slate-400 line-through">₹{option.fare.toLocaleString('en-IN')}</p>
              <p className="text-xl font-extrabold text-emerald-400">₹{discountedFare.toLocaleString('en-IN')}</p>
            </div>
          )}
        </div>
      )}

      <div className="glass-card mt-6 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-cyan">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-semibold text-white">{option.name}</p>
            <p className="text-xs text-slate-400">{option.type} · {option.number} · PNR {pnr}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-center sm:grid-cols-4">
          <div>
            <p className="text-sm font-semibold text-white">{option.departure}</p>
            <p className="truncate text-xs text-slate-400">{option.source}</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <IconClock className="h-4 w-4 text-accent-cyan" />
            <p className="mt-1 text-xs text-slate-400">{option.duration}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{option.arrival}</p>
            <p className="truncate text-xs text-slate-400">{option.destination}</p>
          </div>
          <div>
            <p className="flex items-center justify-center gap-1 text-sm font-semibold text-white">
              <IconWallet className="h-4 w-4 text-accent-cyan" />
              {discount > 0 ? `₹${discountedFare.toLocaleString('en-IN')}` : fareToDisplay(option.fare)}
            </p>
            <p className="text-xs text-slate-400">{discount > 0 ? `${discount}% off` : 'Fare'}</p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-400">{option.routeSummary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="pill flex items-center gap-1"><IconSeat className="h-3.5 w-3.5" />{option.seatAvailability}</span>
          <span className="pill">Comfort: {option.comfortLevel}/5</span>
          <span className="pill">On-Time: {option.onTimeReliability}%</span>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
          <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
          <p className="text-sm leading-relaxed text-slate-400">
            Review your travel details before proceeding. Once confirmed, you will be redirected to our trusted booking partner to complete your reservation securely and efficiently.
          </p>
        </div>

        {bookingRecorded && (
          <div className="alert-success mt-4">
            <IconCheck className="h-4 w-4 shrink-0" />
            <span>Trip recorded to your loyalty account. Your tier progress has been updated.</span>
          </div>
        )}

        {redirectMessage && (
          <div className="alert-info mt-4">
            <IconArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
            <span>{redirectMessage}</span>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button onClick={handleStartNew} className="btn-secondary w-full sm:flex-1">Plan Another Journey</button>
          <Link to="/pnr" className="btn-secondary w-full sm:flex-1 text-center">Back to Alternatives</Link>
          <button onClick={handleBookNow} className="btn-primary w-full sm:flex-1">
            Book {option.type} via {partner.name} <IconArrowRight className="h-4 w-4" />
          </button>
        </div>

        {isLoggedIn && (
          <p className="mt-4 text-center text-xs text-slate-500">
            View your booking history and loyalty tier in{' '}
            <Link to="/my-bookings" className="text-accent-cyan hover:underline">My Bookings</Link>
          </p>
        )}
      </div>
    </div>
  )
}
