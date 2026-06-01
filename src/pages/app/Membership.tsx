import { membershipPlans } from '../../data/mockData'
import { TopBar } from '../../components/layout/TopBar'
import { Button } from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'

export function Membership() {
  const { showSnackbar } = useApp()

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Membership" back />
      <div className="screen-scroll no-nav px-4 page-enter">
        <p className="text-sm text-[var(--color-text-muted)] mt-2">Unlock premium benefits and save on every charge.</p>

        <div className="mt-6 space-y-4 pb-8">
          {membershipPlans.map((plan) => (
            <div
              key={plan.id}
              className={`card-premium p-5 relative ${'popular' in plan && plan.popular ? 'ring-2 ring-ev-500' : ''}`}
            >
              {'popular' in plan && plan.popular && (
                <span className="absolute -top-2 right-4 text-[10px] font-bold uppercase bg-ev-500 text-white px-2 py-0.5 rounded-full">
                  Popular
                </span>
              )}
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-extrabold">{plan.name}</h3>
                <p className="text-right">
                  <span className="text-2xl font-extrabold">{plan.price === 0 ? 'Free' : `₹${plan.price}`}</span>
                  {plan.price > 0 && <span className="text-xs text-[var(--color-text-muted)]">{plan.period}</span>}
                </p>
              </div>
              <ul className="mt-4 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm flex items-center gap-2">
                    <span className="text-ev-600">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Button
                fullWidth
                className="mt-4"
                variant={plan.id === 'pro' ? 'primary' : 'secondary'}
                onClick={() => showSnackbar(`${plan.name} plan selected`)}
              >
                {plan.price === 0 ? 'Current plan' : 'Upgrade'}
              </Button>
            </div>
          ))}
        </div>

        <div className="card-premium p-4 mb-8">
          <h4 className="font-bold text-sm">Savings calculator</h4>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">10 charges/month @ ₹180 avg</p>
          <p className="text-2xl font-extrabold text-ev-600 mt-2">Save ₹1,620/year with Pro</p>
        </div>
      </div>
    </div>
  )
}
