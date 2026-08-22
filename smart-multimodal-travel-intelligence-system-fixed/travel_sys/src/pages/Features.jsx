import { Link } from 'react-router-dom'
import { SectionGlow, DotGrid } from '../components/BackgroundDecor'
import {
  IconSparkles,
  IconRoute,
  IconGauge,
  IconWallet,
  IconShield,
  IconArrowRight,
  IconClock,
} from '../components/Icons'

const FEATURES = [
  {
    icon: IconSparkles,
    title: 'Prediction Engine',
    description:
      'Every PNR is analysed through a dynamic scoring model that estimates confirmation probability, factoring in current ticket status, quota, class and seasonal demand patterns.',
  },
  {
    icon: IconRoute,
    title: 'Multimodal Route Optimization',
    description:
      'Trains, buses and flights are evaluated together on a single timeline, so you can see every realistic way to reach your destination — not just one mode of transport.',
  },
  {
    icon: IconGauge,
    title: 'Smart Alternative Finder',
    description:
      'When confirmation looks uncertain, the system instantly surfaces backup journeys ranked by how well they fit your travel window.',
  },
  {
    icon: IconWallet,
    title: 'Cost Optimization System',
    description:
      'Fares across every alternative are compared side by side, helping you balance affordability against speed and comfort without overspending.',
  },
  {
    icon: IconClock,
    title: 'Real-Time Insights UI',
    description:
      'A live dashboard layout presents confidence scores, demand reasoning and route comparisons in a clean, glanceable format.',
  },
  {
    icon: IconShield,
    title: 'Travel Confidence Scoring',
    description:
      'A composite score blending reliability, comfort and transfer simplicity gives you one number that reflects how smooth your journey is likely to be.',
  },
]

export default function Features() {
  return (
    <div className="section-pad relative mx-auto max-w-7xl py-20">
      <SectionGlow />
      <DotGrid />
      <div className="mx-auto max-w-2xl text-center">
        <span className="pill">Platform Capabilities</span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Built for travelers who value clarity and seamless journey planning
        </h1>
        <p className="mt-4 text-slate-400">
          Every feature in RouteSense is designed around one goal: helping you
          make a confident travel decision in seconds, not hours.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="glass-card group p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-cyan transition-transform duration-300 group-hover:scale-110">
              <feature.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="glass-card mt-16 flex flex-col items-center gap-4 px-6 py-12 text-center sm:px-12">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          See it in action with your own PNR
        </h2>
        <p className="max-w-xl text-slate-400">
          Enter any PNR number to generate a live confidence breakdown and a
          full list of multimodal alternatives for your route.
        </p>
        <Link to="/pnr" className="btn-primary mt-2">
          Check PNR Status
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
