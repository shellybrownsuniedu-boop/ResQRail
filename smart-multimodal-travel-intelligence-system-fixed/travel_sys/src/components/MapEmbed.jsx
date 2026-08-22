import { IconMapPin } from './Icons'

// Uses the public Google Maps directions embed (no API key required) so the
// map updates dynamically based on the selected route's source/destination.
export default function MapEmbed({ source, destination }) {
  if (!source || !destination) return null

  const src = `https://maps.google.com/maps?saddr=${encodeURIComponent(
    source
  )}&daddr=${encodeURIComponent(destination)}&output=embed`

  return (
    <div className="glass-card overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <IconMapPin className="h-4 w-4 text-accent-cyan" />
          Route Preview
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="pill">{source}</span>
          <span>→</span>
          <span className="pill">{destination}</span>
        </div>
      </div>
      <div className="h-72 w-full sm:h-96">
        <iframe
          key={`${source}-${destination}`}
          title="Route map"
          src={src}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
