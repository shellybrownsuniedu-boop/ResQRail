import { Link } from 'react-router-dom'
import { IconLogo } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="section-pad mx-auto max-w-7xl py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <IconLogo className="h-9 w-9" />
              <span className="text-lg font-bold text-white">RouteSense</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              India's next-generation multimodal travel intelligence system. Plan
              smarter, travel calmer.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Product</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li><Link to="/features" className="hover:text-white">Features</Link></li>
              <li><Link to="/pnr" className="hover:text-white">PNR Status</Link></li>
              <li><Link to="/booking" className="hover:text-white">Booking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li><Link to="/reviews" className="hover:text-white">Reviews</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link to="/my-bookings" className="hover:text-white">My Bookings</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/signup" className="hover:text-white">Sign Up</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Stay in the loop</h4>
            <p className="mt-4 text-sm text-slate-400">
              Get journey insights and route updates in your inbox.
            </p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="input-field"
              />
              <button type="submit" className="btn-primary px-4 py-2 text-sm">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} RouteSense. All rights reserved.</p>
          <p>Built for smarter, stress-free journeys across India.</p>
        </div>
      </div>
    </footer>
  )
}
