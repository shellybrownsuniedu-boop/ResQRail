import { useEffect, useRef, useState } from 'react'

// Animates a number from 0 up to `value` once it scrolls into view.
export default function StatCounter({ value, suffix = '', prefix = '', label, duration = 1400 }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const start = performance.now()

            const tick = (now) => {
              const progress = Math.min((now - start) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setDisplay(Math.round(eased * value))
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration])

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
        <span className="gradient-text-blue">
          {prefix}
          {display.toLocaleString('en-IN')}
          {suffix}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-400 sm:text-base">{label}</p>
    </div>
  )
}
