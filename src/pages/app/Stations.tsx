import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocation } from '../../context/LocationContext'
import { StationCard } from '../../components/stations/StationCard'
import { LocationPicker } from '../../components/location/LocationPicker'
import { TopBar } from '../../components/layout/TopBar'
import { BottomSheet } from '../../components/ui/BottomSheet'
import { IconFilter, IconHighway, IconMall, IconMapPin, IconSearch } from '../../components/icons'
import type { ChargerType } from '../../types/ev'

type ChipFilter = 'all' | 'nearby' | 'highway' | 'mall' | 'fast'

export function Stations() {
  const navigate = useNavigate()
  const { getStations, usingGps, detectLocation } = useLocation()
  const [query, setQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [chip, setChip] = useState<ChipFilter>('nearby')
  const [sort, setSort] = useState<'distance' | 'rating' | 'price'>('distance')
  const [filters, setFilters] = useState({
    fastOnly: false,
    openNow: false,
    charger: '' as ChargerType | '',
  })

  useEffect(() => {
    void detectLocation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const filtered = useMemo(() => {
    let list = getStations({ query, nearUser: usingGps || chip === 'nearby' })

    if (chip === 'highway') list = list.filter((s) => s.tags.some((t) => t.toLowerCase().includes('highway') || t.includes('NH')))
    if (chip === 'mall') list = list.filter((s) => s.tags.some((t) => t.toLowerCase().includes('mall')))
    if (chip === 'fast') list = list.filter((s) => s.fastCharging)

    if (filters.fastOnly) list = list.filter((s) => s.fastCharging)
    if (filters.openNow) list = list.filter((s) => s.openNow)
    if (filters.charger) list = list.filter((s) => s.chargers.includes(filters.charger as ChargerType))

    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    if (sort === 'price') list.sort((a, b) => a.pricePerKwh - b.pricePerKwh)

    return list
  }, [getStations, query, chip, filters, sort, usingGps])

  const chips: { id: ChipFilter; label: string; icon?: typeof IconMapPin }[] = [
    { id: 'nearby', label: 'Nearby', icon: IconMapPin },
    { id: 'highway', label: 'Highway', icon: IconHighway },
    { id: 'mall', label: 'Malls', icon: IconMall },
    { id: 'fast', label: 'DC Fast' },
  ]

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Find stations" subtitle={`${filtered.length} in India network`} />
      <div className="screen-scroll px-4 page-enter">
        <div className="mt-2">
          <LocationPicker compact />
        </div>

        <div className="relative mt-3">
          <IconSearch size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="search"
            placeholder="Search city, area, PIN, station…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 pl-11 pr-4 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-ev-500/30"
          />
        </div>

        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
          {chips.map((c) => {
            const Icon = c.icon
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setChip(c.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 ${
                  chip === c.id ? 'gradient-accent text-ev-900' : 'bg-[var(--color-surface-2)]'
                }`}
              >
                {Icon && <Icon size={14} />}
                {c.label}
              </button>
            )
          })}
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="shrink-0 px-3 py-2 rounded-full bg-[var(--color-surface-2)] flex items-center gap-1"
          >
            <IconFilter size={16} /> More
          </button>
        </div>

        <div className="mt-4 h-40 rounded-2xl bg-ev-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_20%_50%,#00e676_0%,transparent_45%),radial-gradient(circle_at_80%_30%,#22c55e_0%,transparent_40%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center">
            <IconMapPin size={28} className="text-electric mb-2" />
            <p className="text-sm font-semibold">India map · {filtered.length} stations</p>
            <p className="text-xs text-white/70 mt-1">
              {usingGps ? 'Sorted by your GPS location' : 'Enable GPS for nearest first'}
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4 mb-2">
          <p className="text-xs text-[var(--color-text-muted)]">All prices in ₹ (INR) per kWh</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="text-xs font-semibold text-ev-600 bg-transparent"
            aria-label="Sort stations"
          >
            <option value="distance">Nearest</option>
            <option value="rating">Top rated</option>
            <option value="price">Lowest price</option>
          </select>
        </div>

        <div className="space-y-3 pb-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 card-premium">
              <p className="font-semibold">No stations found</p>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">Try another city or clear filters</p>
            </div>
          ) : (
            filtered.map((s) => <StationCard key={s.id} station={s} distanceKm={s.distanceKm} />)
          )}
        </div>
      </div>

      <BottomSheet open={filterOpen} onClose={() => setFilterOpen(false)} title="Filters">
        <div className="space-y-4">
          {[
            { key: 'fastOnly' as const, label: 'DC fast charging only' },
            { key: 'openNow' as const, label: 'Open now' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center justify-between py-2">
              <span className="font-medium">{label}</span>
              <input
                type="checkbox"
                checked={filters[key]}
                onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.checked }))}
                className="h-6 w-6 accent-ev-500"
              />
            </label>
          ))}
          <p className="text-sm font-semibold mt-4">Connector (India standard)</p>
          {(['CCS2', 'AC Type 2', 'DC Fast'] as ChargerType[]).map((c) => (
            <label key={c} className="flex items-center gap-3 py-2">
              <input
                type="radio"
                name="charger"
                checked={filters.charger === c}
                onChange={() => setFilters((f) => ({ ...f, charger: c }))}
              />
              {c}
            </label>
          ))}
          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="w-full h-12 mt-4 rounded-2xl gradient-accent text-ev-900 font-bold"
          >
            Show {filtered.length} stations
          </button>
        </div>
      </BottomSheet>

      <button
        type="button"
        onClick={() => navigate('/app/book')}
        className="fixed bottom-24 right-4 max-w-[398px] ml-auto mr-4 h-12 px-5 rounded-full gradient-accent text-ev-900 font-bold text-sm shadow-lg fab-pulse z-40 ripple-host"
      >
        Book near me
      </button>
    </div>
  )
}
