const steps = ['Location', 'Station', 'Charger', 'Date', 'Time', 'Vehicle', 'Pay']

export function BookingProgress({ current }: { current: number }) {
  return (
    <div className="px-3 py-2.5 shrink-0">
      <div className="flex items-center justify-between gap-0.5">
        {steps.map((_, i) => (
          <div key={i} className="flex flex-col items-center flex-1 min-w-0">
            <div
              className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 ${
                i < current
                  ? 'bg-ev-500 text-white scale-95'
                  : i === current
                    ? 'gradient-accent text-ev-900 ring-[3px] ring-ev-500/25 scale-110'
                    : 'bg-[var(--color-surface-3)] text-[var(--color-text-muted)]'
              }`}
            >
              {i < current ? '✓' : i + 1}
            </div>
            {i === current && (
              <span className="text-[8px] font-semibold text-ev-600 mt-1 truncate max-w-full">
                {steps[i]}
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="text-[10px] text-center text-[var(--color-text-muted)] mt-1.5">
        Step {current + 1} of {steps.length}
      </p>
    </div>
  )
}
