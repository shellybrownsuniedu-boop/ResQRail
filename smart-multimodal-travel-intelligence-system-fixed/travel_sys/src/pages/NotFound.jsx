import { Link } from 'react-router-dom'
import { SectionGlow, FloatingParticles } from '../components/BackgroundDecor'

export default function NotFound() {
  return (
    <div className="section-pad relative mx-auto flex max-w-3xl flex-col items-center py-32 text-center">
      <SectionGlow />
      <FloatingParticles />
      <p className="pill mb-4">404</p>
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
        This route doesn't exist on our map.
      </h1>
      <p className="mt-3 text-slate-400">
        Let's get you back on track to a smarter journey.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  )
}
