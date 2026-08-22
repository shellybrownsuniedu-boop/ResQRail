// A lightweight, rule-based reply engine for the travel assistant.
// No external API calls - everything runs locally and instantly.

const DESTINATIONS = [
  {
    name: 'Goa',
    blurb:
      'Relaxed beaches, Portuguese-era architecture and a lively nightlife scene. Best visited between November and February.',
  },
  {
    name: 'Manali, Himachal Pradesh',
    blurb:
      'Mountain views, river-side cafés and easy access to trekking trails. Great for a cooler escape between March and June.',
  },
  {
    name: 'Jaipur, Rajasthan',
    blurb:
      'Forts, palaces and vibrant markets — a compact city that is easy to explore in 2-3 days.',
  },
  {
    name: 'Kerala Backwaters',
    blurb:
      'Houseboat stays through calm backwaters, lush greenery and a slower pace of travel.',
  },
  {
    name: 'Rishikesh, Uttarakhand',
    blurb:
      'Riverside ghats, yoga retreats and adventure activities like rafting, set against the Himalayan foothills.',
  },
]

const ITINERARY_TEMPLATES = [
  {
    keyword: 'goa',
    title: '3-Day Goa Itinerary',
    steps: [
      'Day 1: Arrive, settle in near Calangute or Baga, evening at the beach.',
      'Day 2: Explore Old Goa churches in the morning, relax at Anjuna or Vagator in the afternoon.',
      'Day 3: Visit a local market for souvenirs, then a sunset cruise before departure.',
    ],
  },
  {
    keyword: 'jaipur',
    title: '2-Day Jaipur Itinerary',
    steps: [
      'Day 1: Amber Fort in the morning, City Palace and Jantar Mantar in the afternoon.',
      'Day 2: Hawa Mahal at sunrise, local bazaars for textiles and jewellery, Nahargarh Fort at sunset.',
    ],
  },
  {
    keyword: 'manali',
    title: '3-Day Manali Itinerary',
    steps: [
      'Day 1: Arrive, acclimatise, evening walk along the Beas river.',
      'Day 2: Day trip to Solang Valley for adventure activities.',
      'Day 3: Explore Old Manali cafés and local temples before heading back.',
    ],
  },
]

function pickGreeting() {
  return "Hello! I'm your RouteSense travel assistant. I can help you check PNR predictions, plan itineraries, recommend destinations, or explain how booking works. What would you like to know?"
}

function pickDestinationReply() {
  const lines = DESTINATIONS.map((d) => `• ${d.name} — ${d.blurb}`)
  return `Here are a few popular destinations worth considering:\n\n${lines.join(
    '\n'
  )}\n\nLet me know a destination and I can suggest a short itinerary for it.`
}

function findItinerary(lower) {
  return ITINERARY_TEMPLATES.find((t) => lower.includes(t.keyword))
}

export function getAssistantReply(rawText) {
  const text = rawText.trim()
  const lower = text.toLowerCase()

  if (!text) {
    return "I didn't quite catch that — could you rephrase your question?"
  }

  if (/(hello|hi|hey|namaste)/.test(lower)) {
    return pickGreeting()
  }

  if (/(thank|thanks|thank you)/.test(lower)) {
    return "You're welcome! Is there anything else about your trip I can help with?"
  }

  const itinerary = findItinerary(lower)
  if (itinerary) {
    return `${itinerary.title}:\n\n${itinerary.steps.join('\n')}`
  }

  if (/(itinerary|plan a trip|trip plan|travel plan)/.test(lower)) {
    return "I can sketch a quick itinerary for popular spots like Goa, Jaipur or Manali — just tell me which one, or ask me to 'recommend destinations' for more ideas."
  }

  if (/(destination|recommend|where should i (go|visit)|places to visit|visit)/.test(lower)) {
    return pickDestinationReply()
  }

  if (/(loyalty|discount|tier|silver|gold|platinum|reward)/.test(lower)) {
    return "RouteSense has a loyalty rewards system with four tiers:\n\n• New (0–1 trips) — no discount\n• Silver (2–4 trips) — 6% off every booking\n• Gold (5–9 trips) — 12% off every booking\n• Platinum (10+ trips) — 20% off every booking\n\nDiscounts are applied automatically when you book through your logged-in account. Track your tier and history in My Bookings."
  }

  if (/(my booking|booking history|my trip|past booking)/.test(lower)) {
    return "You can view all your past journeys, earned discounts and loyalty tier progress in the 'My Bookings' page — accessible from the navigation bar once you're logged in."
  }

  if (/(admin|operator|manage|management)/.test(lower)) {
    return "RouteSense has a dedicated Admin Panel for operators to manage bookings, view all registered users, configure discount codes and monitor platform activity. Log in with admin credentials to access it."
  }

  if (/(pnr|confirmation probability|travel confidence)/.test(lower)) {
    return "To check your PNR, head to the PNR page and enter your PNR number along with your source and destination (optional). You'll get a confirmation probability, travel confidence score, and a full insight report explaining the prediction."
  }

  if (/(flight|indigo|airline|plane)/.test(lower)) {
    return "Flight options appear automatically alongside trains and buses on the PNR results page when relevant. When you're ready, click 'Book Flight' to be redirected to IndiGo's official booking site in a new tab."
  }

  if (/(train|railway|irctc)/.test(lower)) {
    return "Train alternatives include real Indian Railways services like Rajdhani, Shatabdi, Duronto, Vande Bharat and more. Selecting a train and clicking 'Book Now' redirects you to IRCTC to complete the reservation."
  }

  if (/(bus|redbus)/.test(lower)) {
    return "Bus alternatives are shown with operator type, timings and comfort level. Booking a bus redirects you to RedBus to complete your reservation."
  }

  if (/(book|booking|reserve|reservation)/.test(lower)) {
    return "Once you've selected a route on the PNR page, click 'Proceed to Booking' to review the journey summary. From there, 'Book Now' redirects you to our trusted booking partner (IRCTC, IndiGo or RedBus) to finish your reservation securely."
  }

  if (/(price|cost|fare|cheap|budget)/.test(lower)) {
    return "Every alternative shows its fare upfront so you can compare options. In User-Driven mode, sort by 'Price: Low to High' to find the most affordable choice for your route."
  }

  if (/(ai|automatic|recommend.*route|best option)/.test(lower)) {
    return "Switch to AI-Driven mode on the PNR page and the system will automatically evaluate every alternative on time, cost, comfort and reliability — then highlight the Recommended Best Travel Option for you."
  }

  if (/(map|route preview)/.test(lower)) {
    return "Once you select a route, a live map preview appears showing the path between your source and destination — it updates automatically for any route you choose."
  }

  return "I can help with PNR predictions, route alternatives, itineraries, destination ideas, and how booking works. Try asking something like 'recommend destinations' or 'how does PNR prediction work'."
}
