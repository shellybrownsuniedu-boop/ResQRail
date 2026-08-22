import { useState } from 'react'
import { SectionGlow, DotGrid } from '../components/BackgroundDecor'
import { IconStar, IconArrowRight } from '../components/Icons'

const REVIEWS = [
  {
    name: 'Ananya Sharma',
    role: 'Frequent Traveller, Bengaluru',
    rating: 5,
    story:
      'My ticket was WL 34 two days before departure. RouteSense showed it was unlikely to confirm and pointed me to a bus that arrived only an hour later. I booked it without stress and reached on time.',
  },
  {
    name: 'Rohit Verma',
    role: 'Software Engineer, Pune',
    rating: 5,
    story:
      'The AI-driven mode picked a flight I hadn\u2019t even considered. It was slightly more expensive but saved me almost five hours compared to my original train. Genuinely useful.',
  },
  {
    name: 'Priya Nair',
    role: 'Marketing Manager, Kochi',
    rating: 4,
    story:
      'I liked being able to compare every train, bus and flight option on one screen. The confidence scores made it easy to explain to my family why I was switching plans.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Student, Jaipur',
    rating: 5,
    story:
      'The insight report explained exactly why my waitlist position was unlikely to move because of festival demand. That context alone was worth checking before I left home.',
  },
  {
    name: 'Sneha Iyer',
    role: 'Consultant, Hyderabad',
    rating: 4,
    story:
      'Switching between user-driven and AI-driven planning was smooth. I manually filtered by comfort first, then let the AI confirm my choice was actually the best balance.',
  },
  {
    name: 'Vikram Singh',
    role: 'Business Owner, Lucknow',
    rating: 5,
    story:
      'The map view updating instantly when I picked a different route made it so much easier to visualise the journey before booking. Clean and fast experience overall.',
  },
]

export default function Reviews() {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((i) => (i + 1) % REVIEWS.length)
  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)

  const visible = [
    REVIEWS[index],
    REVIEWS[(index + 1) % REVIEWS.length],
    REVIEWS[(index + 2) % REVIEWS.length],
  ]

  return (
    <div className="section-pad relative mx-auto max-w-7xl py-20">
      <SectionGlow />
      <DotGrid />
      <div className="mx-auto max-w-2xl text-center">
        <span className="pill">Traveller Stories</span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Loved by travellers across India
        </h1>
        <p className="mt-4 text-slate-400">
          Real journeys, real decisions made easier with confidence scoring and
          smart alternatives.
        </p>
      </div>

      <div className="mt-14">
        <div className="grid gap-6 lg:grid-cols-3">
          {visible.map((review, i) => (
            <div
              key={`${review.name}-${i}`}
              className="glass-card flex flex-col p-7 transition-all duration-500"
            >
              <div className="flex items-center gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <IconStar
                    key={starIdx}
                    className={`h-4 w-4 ${
                      starIdx < review.rating ? 'opacity-100' : 'opacity-20'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                "{review.story}"
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue to-accent-cyan text-sm font-bold text-white">
                  {review.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{review.name}</p>
                  <p className="text-xs text-slate-400">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="btn-secondary h-10 w-10 rounded-full p-0"
            aria-label="Previous reviews"
          >
            <IconArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-accent-cyan' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="btn-secondary h-10 w-10 rounded-full p-0"
            aria-label="Next reviews"
          >
            <IconArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
