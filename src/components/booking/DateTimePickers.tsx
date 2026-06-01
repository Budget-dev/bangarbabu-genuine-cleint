import { useMemo, useState } from 'react'
import { IconChevronRight } from '../icons'

const chipBase =
  'shrink-0 h-9 min-w-[52px] px-2.5 rounded-full text-xs font-semibold transition-all ripple-host'

export function CompactMonthDatePicker({
  selected,
  onSelect,
}: {
  selected?: string
  onSelect: (value: string) => void
}) {
  const today = useMemo(() => new Date(), [])
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))

  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

  const days = useMemo(() => {
    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const last = new Date(year, month + 1, 0).getDate()
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const list: { value: string; day: number; weekday: string; disabled: boolean }[] = []
    for (let d = 1; d <= last; d++) {
      const date = new Date(year, month, d)
      const value = date.toISOString().slice(0, 10)
      list.push({
        value,
        day: d,
        weekday: date.toLocaleDateString('en-IN', { weekday: 'short' }),
        disabled: date < start,
      })
    }
    return list
  }, [viewDate])

  const prevMonth = () => {
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
  }
  const nextMonth = () => {
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
  }

  const canPrev =
    viewDate.getFullYear() > today.getFullYear() ||
    (viewDate.getFullYear() === today.getFullYear() && viewDate.getMonth() > today.getMonth())

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={prevMonth}
          disabled={!canPrev}
          className="h-8 w-8 rounded-full bg-[var(--color-surface-2)] flex items-center justify-center disabled:opacity-30 rotate-180"
          aria-label="Previous month"
        >
          <IconChevronRight size={16} />
        </button>
        <p className="text-sm font-bold">{monthLabel}</p>
        <button
          type="button"
          onClick={nextMonth}
          className="h-8 w-8 rounded-full bg-[var(--color-surface-2)] flex items-center justify-center"
          aria-label="Next month"
        >
          <IconChevronRight size={16} />
        </button>
      </div>
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {days.map((d) => {
          const active = selected === d.value
          return (
            <button
              key={d.value}
              type="button"
              disabled={d.disabled}
              onClick={() => onSelect(d.value)}
              className={`${chipBase} flex flex-col items-center justify-center min-w-[48px] h-11 ${
                active
                  ? 'gradient-accent text-ev-900'
                  : d.disabled
                    ? 'opacity-35 bg-[var(--color-surface-3)]'
                    : 'bg-[var(--color-surface-2)] text-[var(--color-text)]'
              }`}
            >
              <span className="text-[9px] opacity-80">{d.weekday}</span>
              <span>{d.day}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function CompactTimePicker({
  slots,
  selected,
  onSelect,
}: {
  slots: string[]
  selected?: string
  onSelect: (slot: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {slots.map((t) => {
        const active = selected === t
        return (
          <button
            key={t}
            type="button"
            onClick={() => onSelect(t)}
            className={`${chipBase} ${active ? 'gradient-accent text-ev-900' : 'bg-[var(--color-surface-2)]'}`}
          >
            {t.replace(' – ', '–')}
          </button>
        )
      })}
    </div>
  )
}
