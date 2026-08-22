import { Link } from 'react-router-dom'
import StatCounter from '../components/StatCounter'
import { FloatingParticles, DotGrid, SectionGlow } from '../components/BackgroundDecor'
import {
  IconArrowRight,
  IconSparkles,
  IconRoute,
  IconGauge,
  IconShield,
} from '../components/Icons'

const HIGHLIGHTS = [
  {
    icon: IconGauge,
    title: 'Live Confidence Scoring',
    description:
      'Every PNR is broken down into confirmation probability, reliability and comfort scores so you know exactly where you stand.',
  },
  {
    icon: IconRoute,
    title: 'Multimodal Alternatives',
    description:
      'Compare trains, buses and flights side by side, ranked by speed, cost, comfort and timing for your exact route.',
  },
  {
    icon: IconSparkles,
    title: 'AI-Driven Recommendations',
    description:
      'Let the system automatically evaluate every option and surface the single best route — no manual comparison needed.',
  },
  {
    icon: IconShield,
    title: 'Reliable, Transparent Insights',
    description:
      'Clear, structured reasoning behind every prediction so you can plan with confidence, not guesswork.',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="section-pad relative mx-auto max-w-7xl pt-20 pb-24 sm:pt-28 sm:pb-32">
        <DotGrid />
        <FloatingParticles />
        <div className="flex flex-col items-center text-center">
          <span className="pill mb-6 animate-fadeUp">
            India's next-generation multimodal travel intelligence system
          </span>

          <h1 className="max-w-4xl animate-fadeUp text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text-dark">Travel Smarter, </span>
            <span className="gradient-text-blue">Not Stressfully</span>
          </h1>

          <p
            className="mt-6 max-w-2xl animate-fadeUp text-base text-slate-400 sm:text-lg"
            style={{ animationDelay: '0.1s' }}
          >
            Predict waitlist confirmation chances and discover the best travel
            alternatives using intelligent journey planning. Never miss your
            trip again.
          </p>

          <div
            className="mt-10 flex animate-fadeUp flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: '0.2s' }}
          >
            <Link to="/pnr" className="btn-primary w-full sm:w-auto">
              Check PNR Status
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pnr" className="btn-secondary w-full sm:w-auto">
              Get Started Free
            </Link>
            <Link to="/features" className="btn-ghost w-full sm:w-auto">
              Learn More
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Floating preview card */}
        <div className="relative mx-auto mt-20 max-w-4xl animate-fadeUp" style={{ animationDelay: '0.3s' }}>
          <div className="glass-card animate-floaty p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-400">PNR Confirmation Outlook</p>
                <p className="mt-1 text-2xl font-bold text-white">
                  Confirmation Probability:{' '}
                  <span className="gradient-text-blue">82%</span>
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { label: 'Confidence', value: '88%' },
                  { label: 'On-Time', value: '76%' },
                  { label: 'Comfort', value: '4.3/5' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center"
                  >
                    <p className="text-lg font-bold text-white">{s.value}</p>
                    <p className="text-xs text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-pad relative mx-auto max-w-7xl pb-20">
        <SectionGlow />
        <div className="glass-card grid grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4 sm:px-10">
          <StatCounter value={94} suffix="%" label="Prediction Accuracy" />
          <StatCounter value={128450} label="Journeys Optimized" />
          <StatCounter value={342} prefix="₹" suffix="L+" label="Money Saved" />
          <StatCounter value={3120} suffix="+" label="Routes Covered" />
        </div>
      </section>

      {/* Highlights */}
      <section className="section-pad relative mx-auto max-w-7xl pb-24">
        <DotGrid />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Everything you need before you board
          </h2>
          <p className="mt-3 text-slate-400">
            One dashboard for your ticket status, confidence scores and the
            smartest way to get from A to B.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="glass-card group p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 text-accent-cyan">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad mx-auto max-w-7xl pb-24">
        <div className="glass-card relative overflow-hidden px-6 py-14 text-center sm:px-12">
          <div className="absolute inset-0 -z-10 bg-grid-glow opacity-60" />
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to plan your next journey with confidence?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Enter your PNR and let RouteSense map out every possibility — from
            confirmation odds to the fastest backup route.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/pnr" className="btn-primary w-full sm:w-auto">
              Check PNR Status
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/features" className="btn-secondary w-full sm:w-auto">
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
