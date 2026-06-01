import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useLocation } from '../../context/LocationContext'
import { HomeStationCard } from '../../components/home/HomeStationCard'
import { StationCardSkeleton } from '../../components/ui/Skeleton'
import {
  IconBell,
  IconCalendar,
  IconChevronDown,
  IconGps,
  IconMapPin,
  IconPlus,
  IconSearch,
  IconStar,
  IconWallet,
} from '../../components/icons'
import { formatINR } from '../../utils/location'

export function Home() {
  const navigate = useNavigate()
  const { user, walletBalance, rewardPoints, greenMiles, notifications } = useApp()
  const {
    cities,
    selectedCityId,
    selectedCity,
    usingGps,
    locationLoading,
    setCity,
    detectLocation,
    getStations,
  } = useLocation()
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const unread = notifications.filter((n) => !n.read).length
  const nearby = getStations({ nearUser: true }).slice(0, 1)

  useEffect(() => {
    void detectLocation()
    const t = setTimeout(() => setLoading(false), 400)
    requestAnimationFrame(() => setMounted(true))
    return () => clearTimeout(t)
  }, [])

  const filteredCities = searchQuery
    ? cities.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.state.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : cities

  return (
    <div className="flex flex-col h-full home-screen-bg">
      {/* Top bar */}
      <header className={`safe-top px-4 pt-3 pb-1 ${mounted ? 'home-enter' : 'opacity-0'}`}>
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/app/stations')}
            className="flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)] ripple-host"
          >
            <IconMapPin size={14} className="text-ev-600" />
            {selectedCity.name}, {selectedCity.state}
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/app/notifications')}
              className="relative h-9 w-9 rounded-full bg-white border border-[var(--color-border)] flex items-center justify-center shadow-sm ripple-host"
              aria-label="Notifications"
            >
              <IconBell size={18} />
              {unread > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-ev-500 ring-2 ring-white" />
              )}
            </button>
            <div className="flex items-center h-9 rounded-full bg-white border border-[var(--color-border)] shadow-sm overflow-hidden pl-2.5 pr-0.5">
              <Link to="/app/wallet" className="flex items-center gap-1 text-xs font-bold text-ev-800">
                <IconWallet size={15} className="text-ev-600" />
                {formatINR(walletBalance)}
              </Link>
              <Link
                to="/app/wallet"
                className="ml-1 h-7 w-7 rounded-full bg-ev-500/15 flex items-center justify-center text-ev-700 ripple-host"
                aria-label="Add money"
              >
                <IconPlus size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-3">
          <h1 className="text-xl font-extrabold tracking-tight">Hi, {user.name.split(' ')[0]} 👋</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
            Let&apos;s power a greener tomorrow 🌿
          </p>
        </div>
      </header>

      <div className="screen-scroll no-scrollbar px-4 pb-2">
        {/* Hero */}
        <section
          className={`relative mt-2 rounded-3xl overflow-hidden min-h-[168px] home-hero-card ${mounted ? 'home-enter' : 'opacity-0'}`}
          style={{ animationDelay: '0.06s' }}
        >
          <div className="absolute inset-0 gradient-hero" />
          <div className="absolute inset-0 home-hero-landmarks opacity-30" />
          <div className="absolute right-0 bottom-0 w-[55%] h-full bg-[url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80')] bg-cover bg-center opacity-90 mask-image-gradient" />
          <div className="relative z-10 p-4 flex flex-col justify-between min-h-[168px] max-w-[58%]">
            <div>
              <h2 className="text-lg font-extrabold text-white leading-tight">
                Charge across <span className="text-electric">India</span>
              </h2>
              <p className="text-[11px] text-white/80 mt-1.5 leading-snug">
                Find reliable EV charging stations anytime, anywhere.
              </p>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                onClick={() => navigate('/app/book')}
                className="home-cta-primary flex-1 h-9 rounded-xl gradient-accent text-ev-900 text-xs font-bold flex items-center justify-center gap-1 shadow-md"
              >
                <IconCalendar size={14} /> Book Now
              </button>
              <button
                type="button"
                onClick={() => navigate('/app/stations')}
                className="home-cta-secondary flex-1 h-9 rounded-xl bg-black/25 text-white text-xs font-semibold flex items-center justify-center gap-1 border border-white/20 backdrop-blur-sm"
              >
                <IconMapPin size={14} /> Find Stations
              </button>
            </div>
          </div>
        </section>

        {/* Quick actions */}
        <div
          className={`grid grid-cols-4 gap-2 mt-4 ${mounted ? 'home-enter' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          {[
            { label: 'Book', icon: IconCalendar, to: '/app/book' },
            { label: 'Wallet', icon: IconWallet, to: '/app/wallet' },
            { label: 'Rewards', icon: IconStar, to: '/app/rewards' },
            { label: 'Map', icon: IconMapPin, to: '/app/stations' },
          ].map(({ label, icon: Icon, to }, i) => (
            <Link
              key={label}
              to={to}
              className="home-quick-action flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-white border border-[var(--color-border)] shadow-sm"
              style={{ animationDelay: `${0.12 + i * 0.03}s` }}
            >
              <div className="h-9 w-9 rounded-xl bg-ev-500/10 flex items-center justify-center">
                <Icon size={20} className="text-ev-600 home-icon-bounce" />
              </div>
              <span className="text-[11px] font-semibold text-[var(--color-text)]">{label}</span>
            </Link>
          ))}
        </div>

        {/* Your location */}
        <section
          className={`mt-4 card-premium p-3.5 ${mounted ? 'home-enter' : 'opacity-0'}`}
          style={{ animationDelay: '0.16s' }}
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold">Your Location</p>
            <button
              type="button"
              onClick={() => detectLocation()}
              disabled={locationLoading}
              className="flex items-center gap-1 text-[10px] font-semibold text-ev-600 ripple-host"
            >
              <IconGps size={12} />
              Change
            </button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`h-2 w-2 rounded-full ${usingGps ? 'bg-ev-500 gps-pulse' : 'bg-[var(--color-text-muted)]'}`} />
            <span className="text-xs font-medium">{usingGps ? 'Using GPS' : 'City centre'}</span>
          </div>
          <div className="relative mb-2">
            <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="search"
              placeholder="Search city or area"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-xs focus:outline-none focus:ring-2 focus:ring-ev-500/25"
            />
          </div>
          <div className="relative">
            <IconMapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ev-600 pointer-events-none" />
            <select
              value={selectedCityId}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-10 pl-9 pr-8 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-sm font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-ev-500/25"
            >
              {(searchQuery ? filteredCities : cities).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}, {c.state}
                </option>
              ))}
            </select>
            <IconChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none" />
          </div>
        </section>

        {/* Stats bar */}
        <div
          className={`mt-3 rounded-2xl gradient-hero flex items-stretch text-white overflow-hidden ${mounted ? 'home-enter' : 'opacity-0'}`}
          style={{ animationDelay: '0.2s' }}
        >
          {[
            { value: greenMiles, label: 'Kilometers Driven', icon: '🛣️' },
            { value: rewardPoints.toLocaleString('en-IN'), label: 'Green Points Earned', icon: '⚡' },
            { value: '22+', label: 'Trees Saved', icon: '🌳' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`flex-1 py-3 px-2 text-center ${i > 0 ? 'border-l border-white/15' : ''}`}
            >
              <span className="text-base block" aria-hidden>
                {stat.icon}
              </span>
              <p className="text-lg font-extrabold leading-tight mt-0.5">{stat.value}</p>
              <p className="text-[9px] text-white/75 leading-tight mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Nearby stations */}
        <section className="mt-4 mb-2">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-bold">Nearby Stations</h3>
            <Link to="/app/stations" className="text-xs font-semibold text-ev-600">
              View all &gt;
            </Link>
          </div>
          {loading ? (
            <StationCardSkeleton />
          ) : nearby[0] ? (
            <HomeStationCard station={nearby[0]} distanceKm={nearby[0].distanceKm} />
          ) : (
            <p className="text-sm text-[var(--color-text-muted)] text-center py-6">No stations nearby</p>
          )}
        </section>
      </div>
    </div>
  )
}
