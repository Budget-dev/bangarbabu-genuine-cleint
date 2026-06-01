import { Link } from 'react-router-dom'
import { TopBar } from '../../components/layout/TopBar'
import {
  IconChart,
  IconCar,
  IconGift,
  IconHelp,
  IconSettings,
  IconUser,
  IconWallet,
} from '../../components/icons'

const menuItems = [
  { to: '/app/profile', label: 'Profile', icon: IconUser, desc: 'Account & preferences' },
  { to: '/app/wallet', label: 'Wallet', icon: IconWallet, desc: 'Balance & transactions' },
  { to: '/app/membership', label: 'Membership', icon: IconGift, desc: 'Plans & benefits' },
  { to: '/app/rewards', label: 'Rewards', icon: IconGift, desc: 'Points & badges' },
  { to: '/app/vehicles', label: 'Vehicles', icon: IconCar, desc: 'Manage your EVs' },
  { to: '/app/analytics', label: 'Analytics', icon: IconChart, desc: 'Usage & savings' },
  { to: '/app/settings', label: 'Settings', icon: IconSettings, desc: 'Theme & privacy' },
  { to: '/app/help', label: 'Help', icon: IconHelp, desc: 'FAQ & support' },
]

export function Menu() {
  return (
    <div className="flex flex-col h-full">
      <TopBar title="Menu" />
      <div className="screen-scroll px-4 page-enter">
        <div className="mt-4 space-y-2 pb-4">
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="card-premium p-4 flex items-center gap-4 ripple-host"
            >
              <div className="h-12 w-12 rounded-2xl bg-ev-500/10 flex items-center justify-center text-ev-600">
                <item.icon size={24} />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{item.label}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-center text-[10px] text-[var(--color-text-muted)] pb-4">TGD Charge v1.0.0</p>
      </div>
    </div>
  )
}
