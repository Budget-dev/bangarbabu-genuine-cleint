import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { reviews } from '../../data/mockData'
import { useLocation } from '../../context/LocationContext'
import { TopBar } from '../../components/layout/TopBar'
import { Button } from '../../components/ui/Button'
import { IconCharger, IconMapPin, IconNav, IconStar } from '../../components/icons'
import { useApp } from '../../context/AppContext'
import { formatDistance, stationWithDistance } from '../../utils/location'

export function StationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { setBookingDraft } = useApp()
  const { getStationById, referencePoint, setCity, setArea } = useLocation()
  const station = getStationById(id ?? '')
  const [imgIdx, setImgIdx] = useState(0)

  const distanceKm = useMemo(() => {
    if (!station) return 0
    return stationWithDistance(station, referencePoint.lat, referencePoint.lng).distanceKm
  }, [station, referencePoint])

  if (!station) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-6">
        <p className="font-semibold">Station not found</p>
        <Button className="mt-4" onClick={() => navigate('/app/stations')}>
          Back to stations
        </Button>
      </div>
    )
  }

  const book = () => {
    setCity(station.cityId)
    setArea(station.area)
    setBookingDraft({
      stationId: station.id,
      cityId: station.cityId,
      area: station.area,
    })
    navigate(`/app/book?station=${station.id}`)
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${station.lat},${station.lng}`

  return (
    <div className="flex flex-col h-full">
      <TopBar back transparent />
      <div className="screen-scroll no-nav px-0 page-enter">
        <div className="relative h-56">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${station.images[imgIdx] ?? station.images[0]})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[10px] font-bold uppercase bg-white/20 px-2 py-0.5 rounded-full">
              {station.state}
            </span>
            <h1 className="text-xl font-extrabold mt-2">{station.name}</h1>
            <p className="text-sm text-white/90 flex items-center gap-1 mt-1">
              <IconMapPin size={14} />
              {station.area}, {station.city} · {station.pincode}
            </p>
            <p className="text-sm text-white/80 flex items-center gap-2 mt-1">
              <IconStar size={14} className="text-amber-400" />
              {station.rating} ({station.reviewCount}) · {formatDistance(distanceKm)} away
            </p>
          </div>
          {station.images.length > 1 && (
            <div className="absolute bottom-4 right-4 flex gap-1">
              {station.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${i === imgIdx ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
                  aria-label={`Image ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="px-4 -mt-6 relative z-10 space-y-4 pb-28">
          <div className="card-premium p-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-[var(--color-text-muted)]">Live availability</p>
              <p className="text-2xl font-extrabold text-ev-600">
                {station.available}/{station.total}
              </p>
              <p className="text-xs">chargers free now</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[var(--color-text-muted)]">From (excl. GST)</p>
              <p className="text-xl font-bold">
                ₹{station.pricePerKwh}
                <span className="text-sm font-normal">/kWh</span>
              </p>
            </div>
          </div>

          <section>
            <h3 className="font-bold mb-2">Address</h3>
            <p className="text-sm text-[var(--color-text-muted)]">{station.address}</p>
            <p className="text-xs mt-1 font-medium">{station.hours}</p>
          </section>

          <section>
            <h3 className="font-bold mb-2">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {station.amenities.map((a) => (
                <span key={a} className="px-3 py-1.5 rounded-full bg-[var(--color-surface-2)] text-xs font-medium">
                  {a}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-bold mb-2">Chargers (India)</h3>
            {station.chargers.map((c) => (
              <div key={c} className="flex items-center gap-3 p-3 rounded-2xl bg-[var(--color-surface-2)] mb-2">
                <IconCharger size={22} className="text-ev-600" />
                <div>
                  <p className="font-semibold text-sm">{c}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Up to {c.includes('DC') ? '60' : '22'} kW · Bharat DC / AC standard
                  </p>
                </div>
              </div>
            ))}
          </section>

          <section className="card-premium p-4">
            <h3 className="font-bold text-sm">Peak hours (IST)</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">{station.peakHours}</p>
            <p className="text-xs mt-2 text-ev-600">Book off-peak for shorter waits</p>
          </section>

          <section>
            <h3 className="font-bold mb-2">Reviews</h3>
            {reviews.map((r) => (
              <div key={r.id} className="card-premium p-4 mb-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-sm">{r.author}</span>
                  <span className="text-xs text-amber-500 flex items-center gap-0.5">
                    <IconStar size={12} /> {r.rating}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] mt-1">{r.text}</p>
              </div>
            ))}
          </section>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-[var(--color-border)] safe-bottom flex gap-2">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-14 w-14 rounded-2xl border border-[var(--color-border)] flex items-center justify-center ripple-host"
          aria-label="Open in Google Maps"
        >
          <IconNav size={22} className="text-ev-600" />
        </a>
        <Button fullWidth size="lg" onClick={book} className="flex-1">
          Book at this station
        </Button>
      </div>
    </div>
  )
}
