import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { LastBookingSummary } from '../../types/ev'
import { formatIndianDate, formatINR } from '../../utils/location'
import { Button } from '../ui/Button'
import {
  IconCalendar,
  IconCheck,
  IconCopy,
  IconLeaf,
  IconMapPin,
  IconQr,
} from '../icons'

interface BookingSuccessProps {
  summary: LastBookingSummary
  onDone?: () => void
}

export function BookingSuccess({ summary, onDone }: BookingSuccessProps) {
  const navigate = useNavigate()
  const { booking } = summary
  const [copied, setCopied] = useState(false)
  const [showCheck, setShowCheck] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowCheck(true), 100)
    return () => clearTimeout(t)
  }, [])

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(booking.bookingRef)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface)] page-enter">
      <div className="flex-1 overflow-y-auto px-6 pt-12 safe-top pb-6">
        <div className="flex flex-col items-center text-center">
          <div
            className={`relative h-24 w-24 rounded-full gradient-accent flex items-center justify-center transition-all duration-500 ${
              showCheck ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          >
            <IconCheck size={48} className="text-ev-900" strokeWidth={3} />
            <span className="absolute inset-0 rounded-full border-4 border-ev-500/30 animate-ping" />
          </div>
          <h1 className="text-2xl font-extrabold mt-6">Booking confirmed!</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-2 max-w-xs">
            Your slot at {summary.stationName} is reserved. Show QR at the station.
          </p>
        </div>

        <div className="card-premium p-5 mt-8 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold uppercase text-ev-600 tracking-wider">Booking reference</p>
              <p className="font-mono font-bold text-lg mt-0.5">{booking.bookingRef}</p>
            </div>
            <button
              type="button"
              onClick={copyRef}
              className="flex items-center gap-1 text-xs font-semibold text-ev-600 px-3 py-2 rounded-xl bg-ev-500/10 ripple-host"
            >
              <IconCopy size={14} />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="h-px bg-[var(--color-border)]" />

          <div className="flex gap-4">
            <div className="h-20 w-20 rounded-2xl bg-ev-900 flex items-center justify-center shrink-0">
              <IconQr size={40} className="text-electric opacity-90" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <p className="font-bold text-sm truncate">{booking.stationName}</p>
              <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1 mt-1">
                <IconMapPin size={12} />
                {booking.area}, {booking.city}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">{booking.state} · PIN area</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-[var(--color-surface-2)] rounded-xl p-3">
              <p className="text-[10px] text-[var(--color-text-muted)] uppercase font-bold">Date</p>
              <p className="font-semibold mt-0.5 flex items-center gap-1">
                <IconCalendar size={14} className="text-ev-600" />
                {formatIndianDate(booking.date).split(',')[0]}
              </p>
            </div>
            <div className="bg-[var(--color-surface-2)] rounded-xl p-3">
              <p className="text-[10px] text-[var(--color-text-muted)] uppercase font-bold">Time (IST)</p>
              <p className="font-semibold mt-0.5">{booking.timeSlot}</p>
            </div>
            <div className="bg-[var(--color-surface-2)] rounded-xl p-3">
              <p className="text-[10px] text-[var(--color-text-muted)] uppercase font-bold">Charger</p>
              <p className="font-semibold mt-0.5">{booking.charger}</p>
            </div>
            <div className="bg-[var(--color-surface-2)] rounded-xl p-3">
              <p className="text-[10px] text-[var(--color-text-muted)] uppercase font-bold">Paid</p>
              <p className="font-extrabold text-ev-600 mt-0.5">{formatINR(booking.amount)}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-2xl bg-ev-500/10 flex gap-3 items-start">
          <IconLeaf size={22} className="text-ev-600 shrink-0 mt-0.5" />
          <div className="text-left text-sm">
            <p className="font-semibold">You&apos;re driving cleaner</p>
            <p className="text-[var(--color-text-muted)] text-xs mt-0.5">
              Est. 12 kg CO₂ saved vs petrol for this session. +50 Green Miles added.
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-[var(--color-text-muted)] mt-6">
          Cancellation free up to 2 hours before slot · Full wallet refund
        </p>
      </div>

      <div className="p-4 glass border-t border-[var(--color-border)] safe-bottom space-y-2">
        <Button
          fullWidth
          size="lg"
          onClick={() => {
            onDone?.()
            navigate('/app/bookings')
          }}
        >
          View my booking
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => {
            onDone?.()
            navigate('/app/home')
          }}
        >
          Back to home
        </Button>
      </div>
    </div>
  )
}
