import type { StepExperience } from '../../data/bookingExperience'

export function BookingStepHeader({ experience }: { experience: StepExperience }) {
  return (
    <div className="mt-3 mb-4">
      <h2 className="text-xl font-extrabold tracking-tight leading-tight">{experience.title}</h2>
      <p className="text-sm text-[var(--color-text-muted)] mt-1">{experience.subtitle}</p>
    </div>
  )
}

export function LifestyleCard({ tip, className = '' }: { tip: StepExperience['lifestyle']; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-ev-900 via-ev-800 to-ev-700 text-white ${className}`}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-electric/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
      <div className="relative flex gap-3">
        <span className="text-3xl shrink-0" aria-hidden>
          {tip.emoji}
        </span>
        <div>
          <p className="font-bold text-sm">{tip.title}</p>
          <p className="text-xs text-white/85 mt-1 leading-relaxed">{tip.body}</p>
        </div>
      </div>
    </div>
  )
}

export function OfferStrip({ offers }: { offers: StepExperience['offers'] }) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
      {offers.map((o) => (
        <div
          key={o.id}
          className="shrink-0 w-[min(100%,260px)] rounded-2xl border border-ev-500/25 bg-gradient-to-r from-ev-500/10 to-electric/5 p-3"
        >
          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-ev-700 bg-ev-500/20 px-2 py-0.5 rounded-full">
            {o.badge}
          </span>
          <p className="font-bold text-sm mt-2">{o.title}</p>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{o.subtitle}</p>
          {o.code && (
            <p className="text-[10px] font-mono font-bold text-ev-600 mt-2">Code: {o.code}</p>
          )}
        </div>
      ))}
    </div>
  )
}

export function StationAmenityPerks({ amenities }: { amenities: string[] }) {
  if (amenities.length === 0) return null
  const shown = amenities.slice(0, 4)
  return (
    <div className="rounded-2xl bg-[var(--color-surface-2)] p-3">
      <p className="text-[10px] font-bold uppercase text-[var(--color-text-muted)] tracking-wide mb-2">
        At this station
      </p>
      <div className="flex flex-wrap gap-2">
        {shown.map((a) => (
          <span
            key={a}
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-white border border-[var(--color-border)] shadow-sm"
          >
            {a === 'WiFi' && '📶 '}
            {a === 'Café' && '☕ '}
            {(a.includes('Lounge') || a.includes('lounge')) && '❄️ '}
            {a === 'Restrooms' && '🚻 '}
            {a}
          </span>
        ))}
      </div>
    </div>
  )
}
