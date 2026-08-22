function scoreColor(value) {
  if (value >= 75) return 'text-emerald-400'
  if (value >= 45) return 'text-amber-400'
  return 'text-rose-400'
}

function ringColor(value) {
  if (value >= 75) return '#34d399'
  if (value >= 45) return '#fbbf24'
  return '#fb7185'
}

export default function ConfidenceCard({ icon: Icon, label, value, suffix = '%' }) {
  const radius = 30
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference

  return (
    <div className="glass-card flex flex-col items-center gap-3 p-5 text-center transition-transform duration-300 hover:-translate-y-1">
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 70 70" className="h-20 w-20 -rotate-90">
          <circle cx="35" cy="35" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="35"
            cy="35"
            r={radius}
            fill="none"
            stroke={ringColor(value)}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-lg font-bold ${scoreColor(value)}`}>
            {value}{suffix}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300 sm:text-sm">
        {Icon && <Icon className="h-4 w-4 text-accent-cyan" />}
        <span>{label}</span>
      </div>
    </div>
  )
}
