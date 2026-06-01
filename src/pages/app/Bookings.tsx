import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { TopBar } from '../../components/layout/TopBar'
import { ConfirmDialog } from '../../components/ui/Modal'
import { IconQr } from '../../components/icons'
import type { Booking } from '../../types/ev'

type Tab = 'upcoming' | 'completed' | 'cancelled'

export function Bookings() {
  const { bookings, cancelBooking, showSnackbar } = useApp()
  const [tab, setTab] = useState<Tab>('upcoming')
  const [selected, setSelected] = useState<Booking | null>(null)
  const [cancelId, setCancelId] = useState<string | null>(null)

  const filtered = bookings.filter((b) => b.status === tab)

  return (
    <div className="flex flex-col h-full">
      <TopBar title="My bookings" />
      <div className="px-4 flex gap-2 mt-2">
        {(['upcoming', 'completed', 'cancelled'] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize ${
              tab === t ? 'gradient-accent text-ev-900' : 'bg-surface-2 text-[var(--color-text-muted)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="screen-scroll px-4 mt-4 page-enter">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">📅</p>
            <p className="font-semibold">No {tab} bookings</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">Book your next charge session</p>
          </div>
        ) : (
          <div className="space-y-3 pb-4">
            {filtered.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelected(b)}
                className="w-full card-premium p-4 text-left ripple-host"
              >
                <div className="flex justify-between">
                  <p className="font-bold text-sm">{b.stationName}</p>
                  <span className="text-sm font-bold text-ev-600">₹{b.amount}</span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  {b.area}, {b.city} · {b.state}
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">{b.date} · {b.timeSlot} IST</p>
                <p className="text-xs mt-1 font-mono text-ev-600">{b.bookingRef}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center max-w-[430px] mx-auto">
          <button type="button" className="absolute inset-0 bg-black/50" onClick={() => setSelected(null)} aria-label="Close" />
          <div className="relative w-full bg-[var(--color-surface)] rounded-t-3xl p-6 sheet-enter safe-bottom">
            <h3 className="font-bold text-lg">{selected.stationName}</h3>
            <p className="text-sm text-[var(--color-text-muted)]">{selected.address}</p>
            {selected.status === 'upcoming' && (
              <div className="mt-6 flex flex-col items-center p-6 bg-surface-2 rounded-2xl">
                <div className="h-32 w-32 border-4 border-dashed border-ev-500/30 rounded-2xl flex items-center justify-center">
                  <IconQr size={64} className="text-ev-600 opacity-50" />
                </div>
                <p className="text-xs font-mono mt-3 text-[var(--color-text-muted)]">{selected.qrCode}</p>
                <p className="text-xs mt-1">Show at station</p>
              </div>
            )}
            <div className="mt-4 space-y-2 text-sm">
              <p><strong>Ref:</strong> <span className="font-mono">{selected.bookingRef}</span></p>
              <p><strong>Location:</strong> {selected.area}, {selected.city}, {selected.state}</p>
              <p><strong>Date:</strong> {selected.date}</p>
              <p><strong>Time:</strong> {selected.timeSlot} IST</p>
              <p><strong>Charger:</strong> {selected.charger}</p>
            </div>
            {selected.status === 'upcoming' && (
              <div className="flex gap-2 mt-6">
                <button type="button" className="flex-1 h-12 rounded-2xl border font-medium" onClick={() => showSnackbar('Reschedule opened')}>
                  Reschedule
                </button>
                <button
                  type="button"
                  className="flex-1 h-12 rounded-2xl bg-red-500/10 text-red-600 font-medium"
                  onClick={() => setCancelId(selected.id)}
                >
                  Cancel
                </button>
              </div>
            )}
            <button type="button" className="w-full mt-4 text-sm text-[var(--color-text-muted)]" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!cancelId}
        onClose={() => setCancelId(null)}
        onConfirm={() => {
          if (cancelId) {
            cancelBooking(cancelId)
            showSnackbar('Booking cancelled. Refund credited.')
            setSelected(null)
          }
        }}
        title="Cancel booking?"
        message="Full refund will be credited to your wallet."
        confirmLabel="Cancel booking"
        danger
      />
    </div>
  )
}
