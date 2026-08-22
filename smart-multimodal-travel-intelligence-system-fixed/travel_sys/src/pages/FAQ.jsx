import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SectionGlow, DotGrid } from '../components/BackgroundDecor'
import { IconChevronDown, IconArrowRight } from '../components/Icons'

const FAQS = [
  {
    question: 'How does PNR prediction work?',
    answer:
      'When you enter a PNR, the system reads its ticket details — class, quota, current status and route — and runs them through a scoring model that estimates confirmation probability, travel confidence, on-time reliability, seat availability and transfer simplicity. The result is presented as a set of scores along with a structured insight report explaining the reasoning.',
  },
  {
    question: 'How are alternative routes generated?',
    answer:
      'Based on your source and destination, the system generates a set of realistic train, bus and flight options for that corridor, each with its own timings, fares, comfort levels and reliability scores. These are then ranked either manually by you (User-Driven Planning) or automatically by the recommendation engine (AI-Driven Planning).',
  },
  {
    question: 'How accurate is the system?',
    answer:
      'Predictions are generated using a deterministic model seeded by your PNR, so the same PNR always produces the same consistent result. While this is a planning and decision-support tool rather than an official confirmation source, the scoring is designed to mirror real-world patterns such as seasonal demand, quota behaviour and route congestion.',
  },
  {
    question: 'Can I book directly through RouteSense?',
    answer:
      'RouteSense itself does not process payments or tickets. Once you select an alternative route and proceed to booking, you can review the full journey summary and then click "Book Now" to be redirected — in a new tab — to a trusted booking partner (IRCTC for trains, IndiGo for flights, or RedBus for buses) to complete your booking securely.',
  },
  {
    question: 'What is the difference between User-Driven and AI-Driven planning?',
    answer:
      'User-Driven Planning shows you every available alternative and lets you filter by price, duration, comfort or arrival time so you can choose yourself. AI-Driven Planning automatically evaluates all options against a balanced set of criteria and highlights a single "Recommended Best Travel Option" for you.',
  },
  {
    question: 'Does the map update when I choose a different route?',
    answer:
      'Yes. As soon as you select a different alternative, the embedded map refreshes to show the path between your source and destination for that specific option.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="section-pad relative mx-auto max-w-4xl py-20">
      <SectionGlow />
      <DotGrid />
      <div className="text-center">
        <span className="pill">Support</span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Frequently asked questions
        </h1>
        <p className="mt-4 text-slate-400">
          Everything you need to know about how RouteSense predicts, plans and
          books your journeys.
        </p>
      </div>

      <div className="mt-12 space-y-3">
        {FAQS.map((faq, i) => {
          const isOpen = openIndex === i
          return (
            <div key={faq.question} className="glass-card overflow-hidden">
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-white">{faq.question}</span>
                <IconChevronDown
                  className={`h-5 w-5 shrink-0 text-accent-cyan transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
                style={{ display: 'grid' }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="glass-card mt-14 flex flex-col items-center gap-4 px-6 py-12 text-center sm:px-12">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Still have questions?
        </h2>
        <p className="max-w-xl text-slate-400">
          The fastest way to understand RouteSense is to try it with a real
          PNR and see the dashboard for yourself.
        </p>
        <Link to="/pnr" className="btn-primary mt-2">
          Check PNR Status
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
