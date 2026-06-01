import { TopBar } from '../../components/layout/TopBar'

function MiniChart() {
  const data = [40, 65, 45, 80, 55, 90, 70]
  const max = Math.max(...data)
  const w = 280
  const h = 100
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * h}`)
    .join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24" aria-hidden>
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${points} ${w},${h}`} fill="url(#chartGrad)" />
      <polyline points={points} fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Analytics() {
  return (
    <div className="flex flex-col h-full">
      <TopBar title="Analytics" back />
      <div className="screen-scroll no-nav px-4 page-enter pb-8">
        <div className="grid grid-cols-2 gap-3 mt-4">
          {[
            { label: 'Total charges', value: '47', sub: '+12% this month' },
            { label: 'Total saved', value: '₹4.2k', sub: 'vs petrol' },
            { label: 'CO₂ saved', value: '186 kg', sub: 'Equivalent 8 trees' },
            { label: 'Avg session', value: '42 min', sub: 'DC Fast preferred' },
          ].map((s) => (
            <div key={s.label} className="card-premium p-4">
              <p className="text-xs text-[var(--color-text-muted)]">{s.label}</p>
              <p className="text-xl font-extrabold mt-1">{s.value}</p>
              <p className="text-[10px] text-ev-600 mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="card-premium p-4 mt-6">
          <h3 className="font-bold text-sm">Charging trends</h3>
          <p className="text-xs text-[var(--color-text-muted)]">Last 7 days (kWh)</p>
          <MiniChart />
        </div>

        <div className="card-premium p-4 mt-4">
          <h3 className="font-bold text-sm mb-3">Monthly breakdown</h3>
          {['May', 'Apr', 'Mar'].map((m, i) => (
            <div key={m} className="flex items-center gap-3 mb-3">
              <span className="text-xs w-8">{m}</span>
              <div className="flex-1 h-2 rounded-full bg-surface-3 overflow-hidden">
                <div className="h-full gradient-accent rounded-full" style={{ width: `${90 - i * 20}%` }} />
              </div>
              <span className="text-xs font-semibold">{120 - i * 25} kWh</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
