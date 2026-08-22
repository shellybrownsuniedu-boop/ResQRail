# Smart Multimodal Travel Intelligence System (RouteSense)

A complete, ready-to-run React + Vite + Tailwind CSS web application that
predicts PNR confirmation outcomes and helps travellers discover the best
multimodal alternatives (train, bus, flight) for their journey.

## ✨ Highlights

- **Home** — animated hero, live stats, feature highlights
- **Features** — overview of the prediction engine and planning tools
- **Reviews** — testimonial carousel
- **FAQ** — accordion-style answers
- **Login / Sign Up** — simple authentication UI (username/password and
  name/email/password/confirm-password forms, with cross-links between them)
- **PNR** — the core dashboard:
  - Deterministic, seed-based PNR prediction (every PNR + route → unique,
    repeatable result; works for ANY source/destination you type)
  - Travel Confidence cards:
    - Confirmation Probability (primary, seed-driven score)
    - Travel Confidence Score (**derived** from Confirmation Probability +
      On-Time Reliability + Seat Availability + Transfer Simplicity — always
      moves in line with confirmation odds)
    - On-Time Reliability
    - Seat Availability Score (correlated with Confirmation Probability)
    - Transfer Simplicity Score
  - Structured Insight Report (status, outlook, historical trend, demand reasoning)
  - **User-Driven Planning** — every alternative is listed with no
    recommendation; sort/filter and pick your own route
  - **AI-Driven Planning** — automatically highlights a single
    "Recommended Best Travel Option" based on time, cost, comfort and
    reliability
  - Dynamic Google Maps route preview that updates for ANY source/destination
    pair (e.g. Pune → Delhi vs Bhilai → Vellore)
- **Booking** — review the selected journey summary, then click "Book Now"
  to be redirected (new tab) to a real booking partner:
  - Train → IRCTC
  - Flight → IndiGo
  - Bus → RedBus
  - No internal payment system and no payment success page — RouteSense
    only shows a "Redirecting to secure booking partner…" message.

## 🛠️ Tech Stack

- React 18 + Vite 5
- React Router 6
- Tailwind CSS 3
- Zero external API keys required

## 🚀 Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
travel-intel/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── ConfidenceCard.jsx
    │   ├── Footer.jsx
    │   ├── Icons.jsx
    │   ├── MapEmbed.jsx
    │   ├── Navbar.jsx
    │   ├── RouteCard.jsx
    │   └── StatCounter.jsx
    ├── context/
    │   └── BookingContext.jsx
    ├── pages/
    │   ├── Booking.jsx
    │   ├── FAQ.jsx
    │   ├── Features.jsx
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── NotFound.jsx
    │   ├── PNR.jsx
    │   ├── Reviews.jsx
    │   └── Signup.jsx
    └── utils/
        ├── generateData.js
        └── seedRandom.js
```

## 🔢 How PNR Predictions Work

Every PNR + source + destination combination is hashed into a numeric seed
(`seedRandom.js`), which drives a deterministic pseudo-random generator
(`generateData.js`). This means:

- The **same PNR + route always produces the same result** (repeatable).
- **Different PNRs or routes produce different results** (unique).
- The user can type **any** source/destination — there is no fixed list of
  cities or routes. A small city pool is only used as a deterministic
  fallback when the source/destination fields are left blank.
- No values are hardcoded — confidence scores, ticket status, insight
  reasoning, and every alternative route are generated dynamically from the
  seed.

### Consistent scoring relationships

- **Confirmation Probability** is the primary, independent score for the
  PNR/route.
- **Travel Confidence Score** is *derived* from Confirmation Probability
  (50% weight) plus On-Time Reliability, Seat Availability and Transfer
  Simplicity — it is never an independent random number.
- **Seat Availability Score** is correlated with Confirmation Probability
  (a route with low confirmation odds also tends to have tighter seat
  availability), with seeded variance on top.
- **Ticket status** (Confirmed / RAC / Waitlisted) is tied directly to the
  Confirmation Probability tier.

## 🚆 Train Names

Only real Indian Railways train name series are used: Rajdhani Express,
Shatabdi Express, Duronto Express, Vande Bharat Express, Jan Shatabdi
Express, Garib Rath Express, and Humsafar Express.

## 🗺️ Map Preview

The route preview uses Google's public directions embed
(`https://maps.google.com/maps?saddr=...&daddr=...&output=embed`), which
requires no API key and updates automatically for any selected
source/destination pair.

## 🤖 AI-Driven Planning & Booking

- **AI-Driven mode**: all alternatives are evaluated on time, cost, comfort
  and reliability; the best overall option is highlighted as
  "⭐ Recommended Best Travel Option" and pre-selected.
- **User-Driven mode**: all alternatives are shown with no recommendation —
  sort/filter and pick manually, then click "Proceed to Booking".
- **Book Now**: opens the relevant booking partner (IRCTC / IndiGo / RedBus)
  in a new tab with a "Redirecting to secure booking partner…" message. No
  payment is processed inside the app.

## 📦 Notes

- No payment gateway, transaction system, or internal booking confirmation
  is included.
- All data is mock/dynamic and intended for demonstration purposes.
