import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useLocation } from '../../context/LocationContext'
import { timeSlots, vehicles } from '../../data/mockData'
import { CompactMonthDatePicker, CompactTimePicker } from '../../components/booking/DateTimePickers'
import { BookingProgress } from '../../components/booking/BookingProgress'
import { BookingSuccess } from '../../components/booking/BookingSuccess'
import { BookingStepShell } from '../../components/booking/BookingStepShell'
import { VehiclePicker } from '../../components/booking/VehiclePicker'
import { LocationPicker } from '../../components/location/LocationPicker'
import { TopBar } from '../../components/layout/TopBar'
import { Button } from '../../components/ui/Button'
import { StationCard } from '../../components/stations/StationCard'
import { IconBolt, IconCharger, IconUPI, IconWallet } from '../../components/icons'
import type { ChargerType } from '../../types/ev'
import { formatINR } from '../../utils/location'

export function BookingFlow() {
  const [searchParams] = useSearchParams()
  const preselectedStation = searchParams.get('station')

  const {
    bookingDraft,
    setBookingDraft,
    clearBookingDraft,
    addBooking,
    lastBooking,
    clearLastBooking,
    walletBalance,
    simulateLoading,
  } = useApp()

  const {
    selectedCityId,
    selectedArea,
    setCity,
    setArea,
    getStations,
    getStationById,
    usingGps,
  } = useLocation()

  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const station = getStationById(bookingDraft.stationId ?? '')

  useEffect(() => {
    if (preselectedStation) {
      const s = getStationById(preselectedStation)
      if (s) {
        setCity(s.cityId)
        setArea(s.area)
        setBookingDraft({ stationId: s.id, cityId: s.cityId, area: s.area })
        setStep(1)
      }
    }
  }, [preselectedStation, getStationById, setCity, setArea, setBookingDraft])

  useEffect(() => {
    setBookingDraft({ cityId: selectedCityId, area: selectedArea ?? undefined })
  }, [selectedCityId, selectedArea, setBookingDraft])

  const nearbyStations = useMemo(
    () => getStations({ cityId: selectedCityId, area: selectedArea, nearUser: usingGps }),
    [getStations, selectedCityId, selectedArea, usingGps],
  )

  const amount = useMemo(() => {
    const base = station?.pricePerKwh ?? 18
    const mult = bookingDraft.charger?.includes('DC') ? 1.4 : 1
    return Math.round(base * 10 * mult * 1.18)
  }, [station, bookingDraft.charger])

  const next = () => {
    setError('')
    const checks: [number, boolean, string][] = [
      [0, !!selectedCityId, 'Select your city or use GPS'],
      [1, !!bookingDraft.stationId, 'Select a station'],
      [2, !!bookingDraft.charger, 'Select a charger'],
      [3, !!bookingDraft.date, 'Pick month & date'],
      [4, !!bookingDraft.timeSlot, 'Pick a time slot'],
      [5, !!bookingDraft.vehicleId, 'Select your vehicle'],
    ]
    const fail = checks.find(([s, ok]) => step === s && !ok)
    if (fail) {
      setError(fail[2])
      return
    }
    if (step === 6 && walletBalance < amount) {
      setError(`Need ${formatINR(amount)} in wallet`)
      return
    }
    if (step < 6) setStep(step + 1)
  }

  const confirm = async () => {
    if (!station || !bookingDraft.charger || !bookingDraft.date || !bookingDraft.timeSlot || !bookingDraft.vehicleId) return
    setLoading(true)
    await simulateLoading(1200)
    const ref = `TGD${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${String(Math.floor(Math.random() * 900) + 100)}`
    addBooking({
      id: `bk-${Date.now()}`,
      stationId: station.id,
      stationName: station.name,
      address: station.address,
      city: station.city,
      state: station.state,
      area: station.area,
      charger: bookingDraft.charger,
      date: bookingDraft.date,
      timeSlot: bookingDraft.timeSlot,
      vehicleId: bookingDraft.vehicleId,
      amount,
      status: 'upcoming',
      qrCode: ref,
      bookingRef: ref,
    })
    clearBookingDraft()
    setShowSuccess(true)
    setLoading(false)
  }

  if (showSuccess && lastBooking) {
    return (
      <BookingSuccess
        summary={lastBooking}
        onDone={() => {
          clearLastBooking()
          setShowSuccess(false)
        }}
      />
    )
  }

  const footerDisabled =
    (step === 1 && !bookingDraft.stationId) ||
    (step === 2 && !bookingDraft.charger) ||
    (step === 3 && !bookingDraft.date) ||
    (step === 4 && !bookingDraft.timeSlot) ||
    (step === 5 && !bookingDraft.vehicleId)

  const footerLabel =
    step === 6 ? `Pay ${formatINR(amount)}` : step === 0 ? 'Next' : 'Continue'

  return (
    <div className="flex flex-col h-full min-h-0">
      <TopBar title="Book charging" back />
      <BookingProgress current={step} />
      {error && (
        <p className="px-4 py-1.5 text-xs text-red-600 bg-red-500/10 mx-4 rounded-lg shrink-0" role="alert">
          {error}
        </p>
      )}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-2 page-enter">
        {step === 0 && (
          <BookingStepShell step={0}>
            <LocationPicker onCityChange={(id) => setBookingDraft({ cityId: id, stationId: undefined })} />
          </BookingStepShell>
        )}

        {step === 1 && (
          <BookingStepShell step={1}>
            <LocationPicker compact showAreas />
            <div className="space-y-2 max-h-[50vh] overflow-y-auto no-scrollbar">
              {nearbyStations.map((s) => (
                <div
                  key={s.id}
                  className={`rounded-xl ring-2 ${bookingDraft.stationId === s.id ? 'ring-ev-500' : 'ring-transparent'}`}
                >
                  <StationCard
                    station={s}
                    distanceKm={s.distanceKm}
                    compact
                    onSelect={() => {
                      setBookingDraft({ stationId: s.id })
                      setError('')
                    }}
                  />
                </div>
              ))}
            </div>
          </BookingStepShell>
        )}

        {step === 2 && station && (
          <BookingStepShell step={2}>
            <p className="text-xs text-[var(--color-text-muted)] -mt-1">{station.name}</p>
            <div className="space-y-1.5">
              {station.chargers.map((c) => {
                const active = bookingDraft.charger === c
                const isDc = c.includes('DC')
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setBookingDraft({ charger: c as ChargerType })
                      setError('')
                    }}
                    className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl border text-left ripple-host ${
                      active ? 'border-ev-500 bg-ev-500/8' : 'border-[var(--color-border)]'
                    }`}
                  >
                    {isDc ? (
                      <IconBolt size={18} className="text-ev-600 shrink-0" />
                    ) : (
                      <IconCharger size={18} className="text-ev-600 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{c}</p>
                      <p className="text-[10px] text-[var(--color-text-muted)]">
                        {isDc ? '~45 min' : '~90 min'} · ₹{station.pricePerKwh}/kWh
                      </p>
                    </div>
                    {active && <span className="text-ev-600 text-xs font-bold">✓</span>}
                  </button>
                )
              })}
            </div>
          </BookingStepShell>
        )}

        {step === 3 && (
          <BookingStepShell step={3}>
            <CompactMonthDatePicker
              selected={bookingDraft.date}
              onSelect={(v) => {
                setBookingDraft({ date: v })
                setError('')
              }}
            />
          </BookingStepShell>
        )}

        {step === 4 && (
          <BookingStepShell step={4}>
            <CompactTimePicker
              slots={timeSlots}
              selected={bookingDraft.timeSlot}
              onSelect={(t) => {
                setBookingDraft({ timeSlot: t })
                setError('')
              }}
            />
          </BookingStepShell>
        )}

        {step === 5 && (
          <BookingStepShell step={5}>
            <VehiclePicker
              vehicles={vehicles}
              selectedId={bookingDraft.vehicleId}
              onSelect={(id) => {
                setBookingDraft({ vehicleId: id })
                setError('')
              }}
              compatible={(v) => station?.chargers.some((c) => v.connectors.includes(c)) ?? true}
            />
          </BookingStepShell>
        )}

        {step === 6 && (
          <BookingStepShell step={6}>
            <div className="rounded-xl border border-[var(--color-border)] p-3 text-xs space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--color-text-muted)]">When</span>
                <span className="font-medium text-right">
                  {bookingDraft.date} · {bookingDraft.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-muted)]">Station</span>
                <span className="font-medium truncate max-w-[55%]">{station?.name}</span>
              </div>
              <div className="flex justify-between font-bold pt-1 border-t border-[var(--color-border)]">
                <span>Total</span>
                <span className="text-ev-600">{formatINR(amount)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              {[
                { id: 'wallet' as const, label: 'Wallet', icon: IconWallet },
                { id: 'upi' as const, label: 'UPI', icon: IconUPI },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBookingDraft({ paymentMethod: id })}
                  className={`flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl text-xs font-semibold ripple-host ${
                    (bookingDraft.paymentMethod ?? 'wallet') === id
                      ? 'gradient-accent text-ev-900'
                      : 'bg-[var(--color-surface-2)]'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
          </BookingStepShell>
        )}
      </div>

      <div className="shrink-0 z-[60] px-4 py-2.5 border-t border-[var(--color-border)] safe-bottom bg-[var(--color-surface)]">
        <Button
          fullWidth
          size="sm"
          loading={loading}
          disabled={footerDisabled}
          onClick={step === 6 ? confirm : next}
        >
          {footerLabel}
        </Button>
      </div>
    </div>
  )
}
