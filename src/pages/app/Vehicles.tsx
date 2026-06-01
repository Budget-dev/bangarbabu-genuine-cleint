import { vehicles } from '../../data/mockData'
import { TopBar } from '../../components/layout/TopBar'
import { Button } from '../../components/ui/Button'
import { IconCar } from '../../components/icons'
import { useApp } from '../../context/AppContext'

export function Vehicles() {
  const { showSnackbar } = useApp()

  return (
    <div className="flex flex-col h-full">
      <TopBar title="My vehicles" back />
      <div className="screen-scroll no-nav px-4 page-enter">
        <div className="space-y-4 mt-4 pb-24">
          {vehicles.map((v) => (
            <div key={v.id} className="card-premium p-4">
              <div className="flex gap-4">
                <div className="h-14 w-14 rounded-2xl bg-ev-500/10 flex items-center justify-center">
                  <IconCar size={28} className="text-ev-600" />
                </div>
                <div className="flex-1">
                  <p className="font-bold">{v.make} {v.model}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{v.year} · {v.color}</p>
                  <p className="text-xs font-mono mt-1">{v.plate}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[var(--color-border)] grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-[var(--color-text-muted)]">Battery</p>
                  <p className="font-semibold">{v.batteryKwh} kWh</p>
                </div>
                <div>
                  <p className="text-[var(--color-text-muted)]">Connectors</p>
                  <p className="font-semibold">{v.connectors.join(', ')}</p>
                </div>
              </div>
              <p className="text-xs text-ev-600 mt-3">12 charging sessions</p>
            </div>
          ))}
        </div>
        <div className="fixed bottom-20 left-4 right-4 max-w-[398px] mx-auto">
          <Button fullWidth onClick={() => showSnackbar('Add vehicle flow')}>
            + Add vehicle
          </Button>
        </div>
      </div>
    </div>
  )
}
