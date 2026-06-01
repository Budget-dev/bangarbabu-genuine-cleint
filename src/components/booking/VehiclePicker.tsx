import type { Vehicle } from '../../types/ev'

export function VehiclePicker({
  vehicles,
  selectedId,
  onSelect,
  compatible,
}: {
  vehicles: Vehicle[]
  selectedId?: string
  onSelect: (id: string) => void
  compatible: (v: Vehicle) => boolean
}) {
  return (
    <div className="space-y-2">
      {vehicles.map((v) => {
        const ok = compatible(v)
        const active = selectedId === v.id
        return (
          <button
            key={v.id}
            type="button"
            disabled={!ok}
            onClick={() => onSelect(v.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ripple-host ${
              active
                ? 'border-ev-500 bg-ev-500/8'
                : 'border-[var(--color-border)] bg-[var(--color-surface)]'
            } ${!ok ? 'opacity-40' : ''}`}
          >
            <span
              className={`h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                active ? 'border-ev-500 bg-ev-500' : 'border-[var(--color-text-muted)]'
              }`}
            >
              {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">
                {v.make} {v.model}
              </p>
              <p className="text-[10px] text-[var(--color-text-muted)]">{v.plate}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
