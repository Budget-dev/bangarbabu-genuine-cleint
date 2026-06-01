import { NavLink, useLocation } from 'react-router-dom'
import { IconCalendar, IconGrid, IconHome, IconMapPin } from '../icons'

const tabs = [
  { to: '/app/home', icon: IconHome, label: 'Home' },
  { to: '/app/stations', icon: IconMapPin, label: 'Stations' },
  { to: '/app/book', icon: IconCalendar, label: 'Book', fab: true },
  { to: '/app/bookings', icon: IconCalendar, label: 'Bookings', alt: true },
  { to: '/app/menu', icon: IconGrid, label: 'Menu' },
]

export function BottomNav() {
  const location = useLocation()
  /** Hide when screen has its own bottom CTA (booking flow, station detail) */
  const hideBottomNav =
    location.pathname.startsWith('/app/book') ||
    /^\/app\/stations\/[^/]+$/.test(location.pathname)

  if (hideBottomNav) return null

  return (
    <nav
      className="absolute bottom-0 left-0 right-0 z-50 glass border-t border-[var(--color-border)] safe-bottom"
      aria-label="Main navigation"
    >
      <div className="flex items-end justify-around h-[72px] px-2 pb-1">
        {tabs.map((tab) => {
          if (tab.fab) {
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  `relative -top-5 flex flex-col items-center ${isActive ? 'text-ev-600' : 'text-[var(--color-text-muted)]'}`
                }
                aria-label={tab.label}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full gradient-accent fab-pulse shadow-lg shadow-ev-500/30">
                  <tab.icon size={26} className="text-ev-900" />
                </span>
                <span className="text-[10px] font-semibold mt-1">{tab.label}</span>
              </NavLink>
            )
          }
          const Icon = tab.alt
            ? ({ size, className }: { size?: number; className?: string }) => (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M8 2v4M16 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
                </svg>
              )
            : tab.icon
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center min-w-[56px] min-h-[48px] gap-1 text-[10px] font-medium transition-colors ${isActive ? 'text-ev-600' : 'text-[var(--color-text-muted)]'}`
              }
            >
              <Icon size={22} />
              <span>{tab.label}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
