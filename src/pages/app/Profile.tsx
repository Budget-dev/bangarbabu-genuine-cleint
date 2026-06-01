import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { TopBar } from '../../components/layout/TopBar'
import { IconChevronRight, IconSettings } from '../../components/icons'

const links = [
  { to: '/app/vehicles', label: 'My vehicles' },
  { to: '/app/wallet', label: 'Payment & wallet' },
  { to: '/app/membership', label: 'Membership' },
  { to: '/app/settings', label: 'Settings' },
  { to: '/app/help', label: 'Help center' },
]

export function Profile() {
  const { user, signOut } = useApp()

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Profile"
        back
        right={
          <Link to="/app/settings" className="p-2 rounded-full bg-surface-2" aria-label="Settings">
            <IconSettings size={20} />
          </Link>
        }
      />
      <div className="screen-scroll no-nav px-4 page-enter">
        <div className="flex flex-col items-center mt-6">
          <div className="h-24 w-24 rounded-full gradient-accent flex items-center justify-center text-3xl font-extrabold text-ev-900">
            {user.name.charAt(0)}
          </div>
          <h2 className="text-xl font-extrabold mt-4">{user.name}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">{user.email}</p>
          <span className="mt-2 text-xs font-bold text-ev-600 bg-ev-500/10 px-3 py-1 rounded-full">
            Pro Member · since {user.memberSince}
          </span>
        </div>

        <div className="card-premium mt-8 divide-y divide-[var(--color-border)]">
          {[
            ['Phone', user.phone],
            ['Member since', user.memberSince],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between p-4 text-sm">
              <span className="text-[var(--color-text-muted)]">{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
        </div>

        <nav className="card-premium mt-4 divide-y divide-[var(--color-border)]">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center justify-between p-4 text-sm font-medium ripple-host">
              {l.label}
              <IconChevronRight size={18} className="text-[var(--color-text-muted)]" />
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={signOut}
          className="w-full mt-6 mb-8 h-12 rounded-2xl text-red-600 font-semibold bg-red-500/10"
        >
          Sign out
        </button>
      </div>
    </div>
  )
}
