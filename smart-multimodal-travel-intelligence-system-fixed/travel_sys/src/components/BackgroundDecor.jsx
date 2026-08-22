// Subtle, premium background decorations shared across pages.
// All elements are absolutely positioned, low-opacity and pointer-events: none
// so they never interfere with content or interaction.

// A set of soft, blurred gradient blobs - gives sections gentle depth
// without changing the overall dark color theme.
export function SectionGlow({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
      aria-hidden="true"
    >
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-blue/10 blur-3xl animate-drift" />
      <div
        className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent-violet/10 blur-3xl animate-drift"
        style={{ animationDelay: '2.5s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-cyan/10 blur-3xl animate-drift"
        style={{ animationDelay: '5s' }}
      />
    </div>
  )
}

// A faint dot-grid texture, useful behind hero / large empty areas.
export function DotGrid({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 dot-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_40%,transparent_100%)] ${className}`}
      aria-hidden="true"
    />
  )
}

// Deterministic positions for floating particles - no randomness so output
// stays stable across renders.
const PARTICLES = [
  { top: '12%', left: '8%', size: 3, delay: '0s', duration: '5s' },
  { top: '22%', left: '85%', size: 2, delay: '0.6s', duration: '6s' },
  { top: '35%', left: '20%', size: 2, delay: '1.2s', duration: '4.5s' },
  { top: '48%', left: '70%', size: 3, delay: '1.8s', duration: '5.5s' },
  { top: '60%', left: '12%', size: 2, delay: '0.3s', duration: '6.5s' },
  { top: '70%', left: '90%', size: 2, delay: '2.1s', duration: '5s' },
  { top: '15%', left: '45%', size: 2, delay: '1.5s', duration: '7s' },
  { top: '80%', left: '38%', size: 3, delay: '0.9s', duration: '6s' },
  { top: '40%', left: '55%', size: 2, delay: '2.6s', duration: '4.8s' },
  { top: '90%', left: '65%', size: 2, delay: '0.4s', duration: '5.8s' },
  { top: '5%', left: '65%', size: 2, delay: '1.1s', duration: '6.2s' },
  { top: '55%', left: '5%', size: 3, delay: '1.9s', duration: '5.2s' },
]

// Soft glowing white particles - a premium, minimal "AI/SaaS" touch for the
// homepage hero. Kept low-opacity so it never distracts from content.
export function FloatingParticles({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            boxShadow: '0 0 6px 1px rgba(255,255,255,0.5)',
          }}
        />
      ))}
    </div>
  )
}
