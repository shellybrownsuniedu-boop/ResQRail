import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { generatePNRData, getBookingPartner } from '../utils/generateData'
import { useBooking } from '../context/BookingContext'
import ConfidenceCard from '../components/ConfidenceCard'
import RouteCard from '../components/RouteCard'
import MapEmbed from '../components/MapEmbed'
import { SectionGlow, DotGrid } from '../components/BackgroundDecor'
import {
  IconGauge,
  IconShield,
  IconClock,
  IconSeat,
  IconRoute,
  IconSparkles,
  IconUsers,
  IconArrowRight,
  IconCheck,
} from '../components/Icons'

const SORT_OPTIONS = [
  { value: 'best', label: 'Best Match' },
  { value: 'price', label: 'Price: Low to High' },
  { value: 'duration', label: 'Duration: Shortest First' },
  { value: 'comfort', label: 'Comfort: Highest First' },
  { value: 'arrival', label: 'Arrival Time: Earliest' },
]

function timeToMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export default function PNR() {
  const navigate = useNavigate()
  const { setSelection } = useBooking()

  const [form, setForm] = useState({ pnr: '', source: '', destination: '' })
  const [data, setData] = useState(null)
  const [mode, setMode] = useState('ai') // 'ai' | 'user'
  const [sortBy, setSortBy] = useState('best')
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [redirectMessage, setRedirectMessage] = useState('')

  useEffect(() => {
    if (!redirectMessage) return
    const timer = setTimeout(() => setRedirectMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [redirectMessage])

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const pnr = form.pnr.trim()
    if (!pnr) {
      setError('Please enter a PNR number to continue.')
      return
    }
    if (!/^[a-zA-Z0-9]{4,12}$/.test(pnr)) {
      setError('PNR should be 4-12 letters/numbers.')
      return
    }
    setError('')
    const result = generatePNRData(pnr, form.source, form.destination)
    setData(result)
    setMode('ai')
    setSortBy('best')
    setSelectedId(result.alternatives[result.recommendedIndex]?.id ?? null)
    setRedirectMessage('')
  }

  const sortedAlternatives = useMemo(() => {
    if (!data) return []
    const list = [...data.alternatives]
    switch (sortBy) {
      case 'price':
        return list.sort((a, b) => a.fare - b.fare)
      case 'duration':
        return list.sort((a, b) => a.durationMinutes - b.durationMinutes)
      case 'comfort':
        return list.sort((a, b) => b.comfortLevel - a.comfortLevel)
      case 'arrival':
        return list.sort((a, b) => timeToMinutes(a.arrival) - timeToMinutes(b.arrival))
      default:
        return list
    }
  }, [data, sortBy])

  const selectedOption = data
    ? data.alternatives.find((o) => o.id === selectedId) || null
    : null

  const handleSelect = (option) => {
    setSelectedId(option.id)
  }

  const handleProceedToBooking = () => {
    if (!selectedOption || !data) return
    setSelection({
      pnr: data.pnr,
      option: selectedOption,
    })
    navigate('/booking')
  }

  const handleModeChange = (newMode) => {
    setMode(newMode)
    if (newMode === 'ai' && data) {
      setSelectedId(data.alternatives[data.recommendedIndex]?.id ?? null)
    }
  }

  const handleBookNow = (option) => {
    const partner = getBookingPartner(option.type)
    setRedirectMessage(`Redirecting to secure booking partner… (${partner.name})`)
    window.open(partner.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="section-pad relative mx-auto max-w-7xl py-16">
      <SectionGlow />
      <DotGrid className="opacity-60" />
      <div className="mx-auto max-w-2xl text-center">
        <span className="pill">PNR Status & Predictions</span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Journey Status &amp; Insights
        </h1>
        <p className="mt-4 text-slate-400">
          Enter your PNR number to generate a live confidence breakdown and a
          full set of multimodal alternatives for your journey.
        </p>
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="glass-card mx-auto mt-10 grid max-w-3xl gap-4 p-6 sm:grid-cols-3 sm:p-8"
      >
        <div className="sm:col-span-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-400">
            PNR Number *
          </label>
          <input
            name="pnr"
            value={form.pnr}
            onChange={handleChange}
            placeholder="e.g. 4815162342"
            className="input-field"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-400">
            Source (optional)
          </label>
          <input
            name="source"
            value={form.source}
            onChange={handleChange}
            placeholder="e.g. Pune"
            className="input-field"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-400">
            Destination (optional)
          </label>
          <input
            name="destination"
            value={form.destination}
            onChange={handleChange}
            placeholder="e.g. New Delhi"
            className="input-field"
          />
        </div>

        {error && (
          <p className="text-sm text-rose-400 sm:col-span-3">{error}</p>
        )}

        <div className="sm:col-span-3">
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Predict & Plan My Journey
            <IconArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* Dashboard */}
      {data && (
        <div className="mt-14 space-y-10">
          {/* Header summary */}
          <div className="glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-sm text-slate-400">
                PNR <span className="font-semibold text-white">{data.pnr}</span> ·{' '}
                {data.source} → {data.destination}
              </p>
              <p className="mt-1 text-2xl font-bold text-white">
                {data.ticketStatus.current}{' '}
                <span className="text-base font-normal text-slate-400">
                  ({data.ticketStatus.label})
                </span>
              </p>
            </div>
            <div className="flex gap-2">
              <span className="pill">{data.ticketStatus.ticketClass} Class</span>
              <span className="pill">{data.ticketStatus.quota} Quota</span>
            </div>
          </div>

          {/* Confidence cards */}
          <div>
            <h2 className="mb-4 text-xl font-bold text-white">Travel Confidence Overview</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <ConfidenceCard
                icon={IconGauge}
                label="Confirmation Probability"
                value={data.confirmationProbability}
              />
              <ConfidenceCard
                icon={IconShield}
                label="Travel Confidence Score"
                value={data.travelConfidenceScore}
              />
              <ConfidenceCard
                icon={IconClock}
                label="On-Time Reliability"
                value={data.onTimeReliability}
              />
              <ConfidenceCard
                icon={IconSeat}
                label="Seat Availability Score"
                value={data.seatAvailabilityScore}
              />
              <ConfidenceCard
                icon={IconRoute}
                label="Transfer Simplicity Score"
                value={data.transferSimplicityScore}
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Travel Confidence Score is calculated from Confirmation
              Probability together with On-Time Reliability, Seat Availability
              and Transfer Simplicity — it always moves in line with your
              confirmation odds.
            </p>
          </div>

          {/* AI Insight Report */}
          <div className="glass-card p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-cyan">
                <IconSparkles className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Insight Report</h2>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-slate-300">
              <p className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                {data.insightReport.statusLine}
              </p>
              <p className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                {data.insightReport.outlook}
              </p>
              <p className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                {data.insightReport.historicalTrend}
              </p>
              <p className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                {data.insightReport.demandReasoning}
              </p>
            </div>
          </div>

          {/* Redirect toast */}
          {redirectMessage && (
            <div className="alert-info">
              <IconArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
              <span>{redirectMessage}</span>
            </div>
          )}

          {/* Mode toggle */}
          <div>
            <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="text-xl font-bold text-white">Plan Your Alternatives</h2>
              <div className="glass-card flex w-full gap-1 p-1 sm:w-auto">
                <button
                  onClick={() => handleModeChange('user')}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 sm:flex-none ${
                    mode === 'user'
                      ? 'bg-gradient-to-r from-accent-blue to-accent-cyan text-white shadow-glow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <IconUsers className="h-4 w-4" />
                  User-Driven
                </button>
                <button
                  onClick={() => handleModeChange('ai')}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 sm:flex-none ${
                    mode === 'ai'
                      ? 'bg-gradient-to-r from-accent-blue to-accent-cyan text-white shadow-glow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <IconSparkles className="h-4 w-4" />
                  AI-Driven
                </button>
              </div>
            </div>

            {mode === 'user' ? (
              <div className="space-y-6">
                <div className="glass-card flex items-start gap-3 p-4">
                  <IconUsers className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                  <p className="text-sm text-slate-300">
                    Every available alternative is listed below. Sort and
                    compare them yourself, then select the route that suits
                    you best before proceeding to booking.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-slate-400">Sort by:</span>
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSortBy(opt.value)}
                      className={`pill transition-colors duration-200 ${
                        sortBy === opt.value
                          ? 'border-accent-cyan/50 bg-accent-cyan/10 text-white'
                          : 'hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedAlternatives.map((option) => (
                    <RouteCard
                      key={option.id}
                      option={option}
                      isRecommended={false}
                      isSelected={option.id === selectedId}
                      onSelect={handleSelect}
                      onBookNow={handleBookNow}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="alert-info">
                  <IconSparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                  <p>
                    The system evaluated every available option for time,
                    cost, comfort and reliability, then automatically selected
                    the best overall route for you — no manual comparison
                    required.
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {data.alternatives.map((option, idx) => (
                    <RouteCard
                      key={option.id}
                      option={option}
                      isRecommended={idx === data.recommendedIndex}
                      isSelected={option.id === selectedId}
                      onSelect={handleSelect}
                      onBookNow={handleBookNow}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Map */}
          {selectedOption && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Route Preview</h2>
              <MapEmbed source={data.source} destination={data.destination} />
            </div>
          )}

          {/* Proceed to booking */}
          {selectedOption && (
            <div className="glass-card sticky bottom-4 flex flex-col items-center justify-between gap-4 p-5 sm:flex-row sm:p-6">
              <div className="text-center sm:text-left">
                <p className="text-sm text-slate-400">Selected journey</p>
                <p className="font-semibold text-white">
                  {selectedOption.name} · {selectedOption.departure} →{' '}
                  {selectedOption.arrival}
                </p>
              </div>
              <button onClick={handleProceedToBooking} className="btn-primary w-full sm:w-auto">
                Proceed to Booking
                <IconArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
