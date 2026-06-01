import { Link } from 'react-router-dom'
import type { Station } from '../../types/ev'
import { formatDistance } from '../../utils/location'
import { IconBolt, IconChevronRight, IconMapPin, IconStar } from '../icons'

export function StationCard({
  station,
  distanceKm,
  compact,
  onSelect,
}: {
  station: Station
  distanceKm: number
  compact?: boolean
  onSelect?: () => void
}) {
  const avail = station.available > 0
  const statusLabel =
    station.available === 0 ? 'Full' : station.available <= 2 ? `${station.available} left` : 'Available'
  const statusColor = !avail
    ? 'text-orange-600 bg-orange-500/10'
    : station.available <= 2
      ? 'text-amber-600 bg-amber-500/10'
      : 'text-ev-600 bg-ev-500/10'

  const inner = (
    <div className="flex gap-3">
      <div
        className="w-20 h-20 rounded-2xl bg-cover bg-center shrink-0 relative"
        style={{ backgroundImage: `url(${station.images[0]})` }}
      >
        {station.fastCharging && (
          <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full gradient-accent flex items-center justify-center shadow-sm">
            <IconBolt size={12} className="text-ev-900" />
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[15px] leading-tight">{station.name}</h3>
          <span className="text-xs font-bold text-ev-600 shrink-0">{formatDistance(distanceKm)}</span>
        </div>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5 flex items-center gap-0.5">
          <IconMapPin size={11} />
          {station.area}, {station.city}
        </p>
        <p className="text-[10px] text-[var(--color-text-muted)]">{station.state} · {station.pincode}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="flex items-center gap-0.5 text-xs font-medium">
            <IconStar size={12} className="text-amber-500" />
            {station.rating}
          </span>
          <span className="text-[var(--color-text-muted)] text-xs">·</span>
          <span className="text-xs font-medium">₹{station.pricePerKwh}/kWh</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex gap-1 flex-wrap">
            {station.chargers.slice(0, 2).map((c) => (
              <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-surface-2)] font-medium">
                {c}
              </span>
            ))}
          </div>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${statusColor}`}>{statusLabel}</span>
        </div>
      </div>
      {!compact && !onSelect && (
        <IconChevronRight size={18} className="text-[var(--color-text-muted)] self-center shrink-0" />
      )}
    </div>
  )

  const className = `card-premium block p-4 transition-transform active:scale-[0.99] ${compact ? '' : ''}`

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} className={`w-full text-left ${className}`}>
        {inner}
      </button>
    )
  }

  return (
    <Link to={`/app/stations/${station.id}`} className={className}>
      {inner}
    </Link>
  )
}
