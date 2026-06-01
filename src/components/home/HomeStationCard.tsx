import { Link } from 'react-router-dom'
import type { Station } from '../../types/ev'
import { formatDistance } from '../../utils/location'
import { IconBolt, IconCharger, IconCheck, IconHeart, IconMapPin, IconStar } from '../icons'

export function HomeStationCard({
  station,
  distanceKm,
}: {
  station: Station
  distanceKm: number
}) {
  const slotsLeft = station.available
  const statusLabel = slotsLeft === 0 ? 'Full' : `${slotsLeft} Left`

  return (
    <Link
      to={`/app/stations/${station.id}`}
      className="block card-premium overflow-hidden transition-transform active:scale-[0.99]"
    >
      <div className="relative h-36 bg-cover bg-center" style={{ backgroundImage: `url(${station.images[0]})` }}>
        <span className="absolute top-2.5 left-2.5 text-[10px] font-bold text-white bg-ev-800/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-0.5">
          <IconMapPin size={10} />
          {formatDistance(distanceKm)}
        </span>
        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm ripple-host"
          aria-label="Save station"
        >
          <IconHeart size={16} className="text-[var(--color-text-muted)]" />
        </button>
      </div>

      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0 flex-1">
            <h3 className="font-bold text-sm truncate">{station.name}</h3>
            <IconCheck size={14} className="text-ev-500 shrink-0" />
          </div>
        </div>

        <p className="text-[11px] text-[var(--color-text-muted)] mt-1 flex items-start gap-1 leading-snug">
          <IconMapPin size={11} className="shrink-0 mt-0.5" />
          <span>
            {station.area}, {station.city}, {station.state} – {station.pincode}
          </span>
        </p>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="flex items-center gap-0.5 text-xs font-semibold">
            <IconStar size={12} className="text-amber-500" />
            {station.rating}
          </span>
          <span className="text-[10px] text-[var(--color-text-muted)]">({station.reviewCount} reviews)</span>
          <span className="text-xs font-bold text-ev-700">₹{station.pricePerKwh}/kWh</span>
        </div>

        <div className="flex items-center justify-between mt-3 gap-2">
          <div className="flex flex-wrap gap-1">
            {station.chargers.slice(0, 2).map((c) => (
              <span
                key={c}
                className="text-[10px] px-2 py-0.5 rounded-md bg-[var(--color-surface-2)] text-[var(--color-text-muted)] font-medium"
              >
                {c}
              </span>
            ))}
            {station.fastCharging && (
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-ev-500/15 text-ev-700 font-semibold flex items-center gap-0.5">
                <IconBolt size={10} /> DC Fast
              </span>
            )}
          </div>
          <span
            className={`shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 ${
              slotsLeft === 0 ? 'bg-orange-500/15 text-orange-700' : 'bg-ev-500/15 text-ev-700'
            }`}
          >
            <IconCharger size={12} />
            {statusLabel}
          </span>
        </div>
      </div>
    </Link>
  )
}
