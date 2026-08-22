import { createRng, randInt, pick, pickUnique, shuffle } from './seedRandom'

// A pool of major Indian cities used only as a deterministic fallback when
// the user does not specify a source / destination. This does NOT restrict
// what the user can type - any source/destination is supported.
export const CITIES = [
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Chennai',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Patna',
  'Kochi',
  'Bhilai',
  'Vellore',
  'Nagpur',
  'Indore',
  'Surat',
  'Coimbatore',
]

// Real Indian Railways train name series only.
const TRAIN_NAMES = [
  'Rajdhani Express',
  'Shatabdi Express',
  'Duronto Express',
  'Vande Bharat Express',
  'Jan Shatabdi Express',
  'Garib Rath Express',
  'Humsafar Express',
]

const BUS_OPERATORS = [
  'Volvo Multi-Axle Sleeper',
  'Scania AC Seater/Sleeper',
  'State Transport Express',
  'Mercedes Multi-Axle',
  'Non-AC Seater Express',
  'Electric Sleeper Coach',
]

const FLIGHT_OPERATORS = [
  'IndiGo',
  'Air India',
  'Vistara',
  'SpiceJet',
  'Akasa Air',
  'Air India Express',
]

const TICKET_CLASSES = ['SL', '3A', '2A', '1A', 'CC']
const QUOTAS = ['GN', 'CK', 'PT', 'RLWL', 'GNWL']

const DEMAND_REASONS = [
  'an upcoming festival period that historically pushes demand up sharply on this corridor',
  'a long weekend that has increased leisure travel bookings across this route',
  'high recurring demand from daily office and business commuters on this corridor',
  'seasonal wedding-season travel that typically congests reserved quotas',
  'school and college vacation travel that increases family group bookings',
  'a major regional event near the destination that is drawing additional travellers',
  'routine mid-week demand with no unusual congestion factors detected',
  'monsoon-related schedule adjustments that are affecting confirmation patterns',
]

const TREND_PHRASES = [
  'Over the last 30 days, waitlisted tickets at a similar position on this route have shown a steady upward movement towards confirmation.',
  'Historical patterns on this route show that tickets booked at this stage usually shift by 8-15 positions in the final two days before departure.',
  'Past trends indicate that this train consistently clears a large portion of its waitlist within 24 hours of departure.',
  'Similar bookings in previous months on this corridor have confirmed at a moderate but steady pace.',
  'This route has shown fluctuating confirmation trends, with some months clearing quickly and others remaining tight until chart preparation.',
  'Data from comparable journeys suggests confirmation chances improve significantly after the first chart is prepared.',
]

// External booking partners - used when "Book Now" is clicked.
// No internal payment flow: users are redirected to the real partner site.
export const BOOKING_PARTNERS = {
  Train: { name: 'IRCTC', url: 'https://www.irctc.co.in/nget/train-search' },
  Flight: { name: 'IndiGo', url: 'https://www.goindigo.in/' },
  Bus: { name: 'RedBus', url: 'https://www.redbus.in/' },
}

export function getBookingPartner(type) {
  return BOOKING_PARTNERS[type] || BOOKING_PARTNERS.Train
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(value)))
}

function pad(num) {
  return String(num).padStart(2, '0')
}

function minutesToHHMM(mins) {
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  return `${pad(h)}:${pad(m)}`
}

function formatDuration(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}h ${pad(m)}m`
}

// Derive a readable ticket status string from the confirmation probability.
// Status tiers are directly tied to confirmationProbability so the displayed
// status always matches the score shown on the dashboard.
function buildTicketStatus(rng, confirmationProbability) {
  const ticketClass = pick(rng, TICKET_CLASSES)
  const quota = pick(rng, QUOTAS)

  if (confirmationProbability >= 80) {
    return {
      current: `CNF / ${ticketClass}${randInt(rng, 1, 3)}`,
      label: 'Confirmed',
      ticketClass,
      quota,
    }
  }
  if (confirmationProbability >= 55) {
    return {
      current: `RAC ${randInt(rng, 2, 28)}`,
      label: 'RAC (Reservation Against Cancellation)',
      ticketClass,
      quota,
    }
  }
  // Lower confirmation probability -> higher (worse) waitlist number.
  const wlNumber = clamp(100 - confirmationProbability + randInt(rng, -8, 8), 4, 140)
  return {
    current: `WL ${wlNumber}`,
    label: 'Waitlisted',
    ticketClass,
    quota,
  }
}

// Build the structured "AI insight report" shown on the dashboard.
function buildInsightReport(rng, { ticketStatus, confirmationProbability, source, destination }) {
  const demandReason = pick(rng, DEMAND_REASONS)
  const trend = pick(rng, TREND_PHRASES)

  let outlook
  if (confirmationProbability >= 80) {
    outlook =
      'Your ticket is in a strong position. Based on current trends, this booking is highly likely to remain confirmed with minimal risk of downgrade.'
  } else if (confirmationProbability >= 55) {
    outlook =
      'Your ticket is moving towards confirmation. RAC status typically guarantees a berth, with a fair chance of full confirmation closer to the travel date.'
  } else if (confirmationProbability >= 30) {
    outlook =
      'Your ticket has a moderate chance of confirmation. It is recommended to track status closely and keep a backup travel option ready.'
  } else {
    outlook =
      'Your ticket currently has a low confirmation probability. We strongly recommend reviewing the alternative routes below as a backup plan.'
  }

  return {
    statusLine: `Current status: ${ticketStatus.current} (${ticketStatus.label}) in ${ticketStatus.ticketClass} class under ${ticketStatus.quota} quota.`,
    outlook,
    historicalTrend: trend,
    demandReasoning: `Demand on the ${source} to ${destination} corridor is currently influenced by ${demandReason}`,
  }
}

// Generate a single alternative travel option (train, bus or flight).
// An optional forceType lets callers guarantee a particular mode appears
// (e.g. always including at least one Train and one Flight option).
function buildAlternative(rng, index, source, destination, forceType) {
  let type = forceType
  if (!type) {
    const typeRoll = rng()
    if (typeRoll < 0.45) type = 'Train'
    else if (typeRoll < 0.75) type = 'Bus'
    else type = 'Flight'
  }

  let name, number, baseSpeedMinPerHop, baseFare, comfortBase

  if (type === 'Train') {
    name = pick(rng, TRAIN_NAMES)
    number = String(randInt(rng, 12000, 22999))
    baseSpeedMinPerHop = randInt(rng, 360, 900) // 6 to 15 hours
    baseFare = randInt(rng, 450, 2800)
    comfortBase = randInt(rng, 3, 5)
  } else if (type === 'Bus') {
    name = pick(rng, BUS_OPERATORS)
    number = `${pick(rng, ['KA', 'MH', 'TN', 'AP', 'DL', 'UP'])}-${randInt(rng, 10, 99)}-${pick(
      rng,
      ['A', 'B', 'C', 'D']
    )}${randInt(rng, 100, 999)}`
    baseSpeedMinPerHop = randInt(rng, 300, 780) // 5 to 13 hours
    baseFare = randInt(rng, 350, 2000)
    comfortBase = randInt(rng, 2, 4)
  } else {
    name = pick(rng, FLIGHT_OPERATORS)
    number = `${name.slice(0, 2).toUpperCase()}-${randInt(rng, 100, 999)}`
    baseSpeedMinPerHop = randInt(rng, 75, 210) // 1.25 to 3.5 hours
    baseFare = randInt(rng, 2200, 9500)
    comfortBase = randInt(rng, 3, 5)
  }

  const departureMinutes = randInt(rng, 0, 23 * 60 + 45)
  const durationMinutes = baseSpeedMinPerHop
  const arrivalMinutes = departureMinutes + durationMinutes

  const onTimeReliability = clamp(randInt(rng, 55, 99))
  const seatScore = clamp(randInt(rng, 20, 100))

  let seatAvailability
  if (seatScore >= 70) seatAvailability = 'Readily Available'
  else if (seatScore >= 40) seatAvailability = 'Limited Seats'
  else seatAvailability = 'Few Seats Left'

  const comfortLevel = clamp(comfortBase + (rng() > 0.5 ? 1 : 0), 1, 5)

  const routeSummaries = [
    `Direct ${type.toLowerCase()} connectivity from ${source} to ${destination} with no major interchange required.`,
    `Operates via a primary corridor connecting ${source} and ${destination}, suitable for most travel needs.`,
    `A reliable ${type.toLowerCase()} option linking ${source} to ${destination}, popular among regular commuters.`,
    `Connects ${source} to ${destination} with consistent scheduling across the week.`,
  ]

  return {
    id: `opt-${index}`,
    type,
    name,
    number,
    departure: minutesToHHMM(departureMinutes),
    arrival: minutesToHHMM(arrivalMinutes),
    durationMinutes,
    duration: formatDuration(durationMinutes),
    fare: baseFare,
    seatAvailability,
    seatAvailabilityScore: seatScore,
    comfortLevel,
    onTimeReliability,
    routeSummary: pick(rng, routeSummaries),
    source,
    destination,
  }
}

// Score each alternative for the AI-driven recommendation engine.
// Lower duration & fare are better; higher comfort & reliability are better.
function scoreAlternative(option, ranges) {
  const durationScore = 1 - (option.durationMinutes - ranges.minDuration) / (ranges.durationSpan || 1)
  const fareScore = 1 - (option.fare - ranges.minFare) / (ranges.fareSpan || 1)
  const comfortScore = option.comfortLevel / 5
  const reliabilityScore = option.onTimeReliability / 100
  const seatScore = option.seatAvailabilityScore / 100

  // Weighted balance: speed and cost matter most, then comfort & reliability.
  return (
    durationScore * 0.32 +
    fareScore * 0.28 +
    comfortScore * 0.18 +
    reliabilityScore * 0.15 +
    seatScore * 0.07
  )
}

function pickRecommended(alternatives) {
  const durations = alternatives.map((a) => a.durationMinutes)
  const fares = alternatives.map((a) => a.fare)
  const ranges = {
    minDuration: Math.min(...durations),
    durationSpan: Math.max(...durations) - Math.min(...durations),
    minFare: Math.min(...fares),
    fareSpan: Math.max(...fares) - Math.min(...fares),
  }

  let bestIndex = 0
  let bestScore = -Infinity
  alternatives.forEach((option, idx) => {
    const score = scoreAlternative(option, ranges)
    if (score > bestScore) {
      bestScore = score
      bestIndex = idx
    }
  })
  return bestIndex
}

// Main entry point: given a PNR (and optional source/destination), generate
// a fully deterministic but unique dataset for the dashboard.
//
// All scoring is internally consistent:
//  - confirmationProbability is the primary, independent seed-driven score.
//  - travelConfidenceScore is DERIVED from confirmationProbability plus
//    on-time reliability and transfer simplicity (no independent randomness).
//  - seatAvailabilityScore is correlated with confirmationProbability since
//    a route with poor confirmation odds also tends to have tighter seat
//    availability across alternatives.
export function generatePNRData(pnrRaw, sourceInput, destinationInput) {
  const pnr = String(pnrRaw).trim()

  // Seed includes source/destination so the same PNR with a different route
  // still produces a coherent (but different) result for that route.
  const seedKey = `${pnr}|${sourceInput?.trim().toLowerCase() || ''}|${destinationInput?.trim().toLowerCase() || ''}`
  const rng = createRng(seedKey)

  // Resolve source / destination - use user input if provided, otherwise
  // deterministically pick two distinct cities based on the PNR seed.
  // The user can type ANY source/destination - this is only a fallback.
  let source = sourceInput?.trim()
  let destination = destinationInput?.trim()

  if (!source || !destination) {
    const [cityA, cityB] = pickUnique(rng, CITIES, 2)
    if (!source) source = cityA
    if (!destination) destination = cityB
    if (source.toLowerCase() === destination.toLowerCase()) {
      destination = cityB === source ? cityA : cityB
    }
  }

  // --- Core scoring (consistent, derived relationships) ---

  // 1. Confirmation probability: primary independent score for this PNR/route.
  const confirmationProbability = clamp(randInt(rng, 8, 99))

  // 2. On-time reliability: depends on the route itself (independent of the
  //    ticket's confirmation chances), but kept within a realistic band.
  const onTimeReliability = clamp(randInt(rng, 45, 98))

  // 3. Transfer simplicity: depends on route complexity (independent of
  //    ticket confirmation), realistic band.
  const transferSimplicityScore = clamp(randInt(rng, 50, 100))

  // 4. Seat availability: correlated with confirmation probability - a route
  //    with low confirmation odds tends to also have constrained seat
  //    availability across alternatives, with some seeded variance.
  const seatAvailabilityScore = clamp(
    confirmationProbability * 0.6 + randInt(rng, 0, 40)
  )

  // 5. Travel Confidence Score: a derived composite that DEPENDS on
  //    confirmation probability (the dominant factor) plus on-time
  //    reliability, seat availability and transfer simplicity.
  const travelConfidenceScore = clamp(
    confirmationProbability * 0.5 +
      onTimeReliability * 0.2 +
      seatAvailabilityScore * 0.15 +
      transferSimplicityScore * 0.15
  )

  const ticketStatus = buildTicketStatus(rng, confirmationProbability)
  const insightReport = buildInsightReport(rng, {
    ticketStatus,
    confirmationProbability,
    source,
    destination,
  })

  const alternativeCount = randInt(rng, 5, 7)
  const alternatives = []

  // Guarantee a multimodal mix: every result includes at least one Train
  // and one Flight option (in addition to any organically generated ones),
  // so users always have a "Book Train" and "Book Flight" choice to compare.
  const forcedTypes = ['Train', 'Flight']
  for (let i = 0; i < alternativeCount; i++) {
    const forceType = forcedTypes[i] || null
    alternatives.push(buildAlternative(rng, i + 1, source, destination, forceType))
  }

  const shuffledAlternatives = shuffle(rng, alternatives)
  const recommendedIndex = pickRecommended(shuffledAlternatives)

  return {
    pnr,
    source,
    destination,
    confirmationProbability,
    travelConfidenceScore,
    onTimeReliability,
    seatAvailabilityScore,
    transferSimplicityScore,
    ticketStatus,
    insightReport,
    alternatives: shuffledAlternatives,
    recommendedIndex,
    generatedAt: new Date().toISOString(),
  }
}

export function fareToDisplay(fare) {
  return `₹${fare.toLocaleString('en-IN')}`
}
