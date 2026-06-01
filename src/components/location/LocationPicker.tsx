import { useEffect } from 'react'
import { useLocation } from '../../context/LocationContext'
import { IconGps, IconMapPin } from '../icons'

interface LocationPickerProps {
  showAreas?: boolean
  compact?: boolean
  onCityChange?: (cityId: string) => void
}

export function LocationPicker({ showAreas = true, compact, onCityChange }: LocationPickerProps) {
  const {
    cities,
    selectedCityId,
    selectedCity,
    selectedArea,
    usingGps,
    locationLoading,
    locationError,
    setCity,
    setArea,
    detectLocation,
  } = useLocation()

  useEffect(() => {
    onCityChange?.(selectedCityId)
  }, [selectedCityId, onCityChange])

  const gpsH = compact ? 'h-9' : 'h-10'
  const selectH = compact ? 'h-9 text-xs' : 'h-10 text-sm'

  return (
    <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
      <button
        type="button"
        onClick={() => detectLocation()}
        disabled={locationLoading}
        className={`w-full flex items-center justify-center gap-1.5 ${gpsH} rounded-xl text-xs font-semibold ripple-host transition-all ${
          usingGps ? 'gradient-accent text-ev-900' : 'bg-ev-500/10 text-ev-700 border border-ev-500/20'
        }`}
      >
        {locationLoading ? (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          <IconGps size={16} />
        )}
        {locationLoading ? 'Locating…' : usingGps ? 'GPS on' : 'Use my location'}
      </button>

      {locationError && (
        <p className="text-[10px] text-amber-700 bg-amber-500/10 px-2 py-1 rounded-lg" role="status">
          {locationError}
        </p>
      )}

      <label className="block">
        <span className="text-[10px] font-bold uppercase text-[var(--color-text-muted)] flex items-center gap-1">
          <IconMapPin size={12} /> City
        </span>
        <select
          value={selectedCityId}
          onChange={(e) => {
            setCity(e.target.value)
            onCityChange?.(e.target.value)
          }}
          className={`mt-1 w-full ${selectH} px-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] font-medium focus:outline-none focus:ring-2 focus:ring-ev-500/30`}
          aria-label="Select city"
        >
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}, {c.state}
            </option>
          ))}
        </select>
      </label>

      {showAreas && selectedCity.areas.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setArea(null)}
            className={`shrink-0 h-8 px-2.5 rounded-full text-[11px] font-semibold ${
              !selectedArea ? 'gradient-accent text-ev-900' : 'bg-[var(--color-surface-2)]'
            }`}
          >
            All
          </button>
          {selectedCity.areas.map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => setArea(area)}
              className={`shrink-0 h-8 px-2.5 rounded-full text-[11px] font-semibold ${
                selectedArea === area ? 'gradient-accent text-ev-900' : 'bg-[var(--color-surface-2)]'
              }`}
            >
              {area}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
