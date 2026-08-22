import {
  IconTrain,
  IconBus,
  IconPlane,
  IconClock,
  IconWallet,
  IconSeat,
  IconStar,
  IconArrowRight,
  IconCheck,
} from './Icons'
import { fareToDisplay } from '../utils/generateData'

const TYPE_ICON = {
  Train: IconTrain,
  Bus: IconBus,
  Flight: IconPlane,
}

export default function RouteCard({ option, isRecommended, isSelected, onSelect, onBookNow }) {
  const Icon = TYPE_ICON[option.type] || IconTrain

  return (
    <div
      className={`glass-card card-hover group relative flex flex-col gap-4 p-5 sm:p-6 ${
        isRecommended ? 'ring-2 ring-accent-cyan/60' : ''
      } ${isSelected ? 'ring-2 ring-accent-blue' : ''}`}
    >
      {isRecommended && (
        <div className="absolute -top-3 left-5 flex items-center gap-1 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-3 py-1 text-xs font-semibold text-white shadow-glow">
          <IconStar className="h-3.5 w-3.5" />
          Recommended Best Travel Option
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-cyan transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">{option.name}</p>
            <p className="text-xs text-slate-400">
              {option.type} · {option.number}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="flex items-center justify-end gap-1 text-lg font-bold text-white">
            <IconWallet className="h-4 w-4 text-accent-cyan" />
            {fareToDisplay(option.fare)}
          </p>
          <p className="text-xs text-slate-400">per passenger</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center">
        <div>
          <p className="text-sm font-semibold text-white">{option.departure}</p>
          <p className="truncate text-xs text-slate-400">{option.source}</p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <IconClock className="h-4 w-4 text-accent-cyan" />
          <p className="mt-1 text-xs text-slate-400">{option.duration}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{option.arrival}</p>
          <p className="truncate text-xs text-slate-400">{option.destination}</p>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-slate-400">{option.routeSummary}</p>

      <div className="flex flex-wrap items-center gap-2">
        <span className="pill flex items-center gap-1">
          <IconSeat className="h-3.5 w-3.5" />
          {option.seatAvailability}
        </span>
        <span className="pill">Comfort: {option.comfortLevel}/5</span>
        <span className="pill">On-Time: {option.onTimeReliability}%</span>
      </div>

      <div className="mt-1 flex flex-col gap-2 sm:flex-row">
        <button
          onClick={() => onSelect(option)}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
            isSelected
              ? 'bg-gradient-to-r from-accent-blue to-accent-cyan text-white shadow-glow'
              : 'border border-white/15 bg-white/5 text-slate-100 hover:border-white/30 hover:bg-white/10'
          }`}
        >
          {isSelected ? (
            <>
              <IconCheck className="h-4 w-4" />
              Selected
            </>
          ) : (
            'Select This Route'
          )}
        </button>

        {onBookNow && (
          <button
            onClick={() => onBookNow(option)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-all duration-300 hover:border-accent-cyan/40 hover:bg-accent-cyan/10 hover:text-white"
          >
            Book {option.type}
            <IconArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
