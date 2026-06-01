import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { bookings as initialBookings, notifications as initialNotifications } from '../data/mockData'
import type { Booking, BookingDraft, LastBookingSummary, ThemeMode, UserProfile } from '../types/ev'

const STORAGE_KEY = 'tgd-charge-app'

interface PersistedState {
  onboardingDone: boolean
  isAuthenticated: boolean
  theme: ThemeMode
  walletBalance: number
  rewardPoints: number
  greenMiles: number
  sustainabilityScore: number
  level: number
}

interface AppContextValue {
  onboardingDone: boolean
  isAuthenticated: boolean
  theme: ThemeMode
  resolvedTheme: 'light' | 'dark'
  user: UserProfile
  walletBalance: number
  rewardPoints: number
  greenMiles: number
  sustainabilityScore: number
  level: number
  bookings: Booking[]
  notifications: typeof initialNotifications
  bookingDraft: BookingDraft
  lastBooking: LastBookingSummary | null
  showSplash: boolean
  loading: boolean
  snackbar: { message: string; type?: 'success' | 'error' } | null
  completeOnboarding: () => void
  signIn: () => void
  signOut: () => void
  setTheme: (t: ThemeMode) => void
  setBookingDraft: (patch: Partial<BookingDraft>) => void
  clearBookingDraft: () => void
  addBooking: (b: Booking) => LastBookingSummary
  clearLastBooking: () => void
  cancelBooking: (id: string) => void
  rechargeWallet: (amount: number) => void
  showSnackbar: (message: string, type?: 'success' | 'error') => void
  dismissSnackbar: () => void
  markNotificationRead: (id: string) => void
  simulateLoading: (ms?: number) => Promise<void>
}

const defaultUser: UserProfile = {
  name: 'Venkatesh Reddy',
  email: 'venkatesh@example.com',
  phone: '+91 98765 43210',
  memberSince: 'Jan 2025',
  avatar: '',
  defaultCityId: 'hyderabad',
}

const defaultPersisted: PersistedState = {
  onboardingDone: false,
  isAuthenticated: false,
  theme: 'light',
  walletBalance: 1240,
  rewardPoints: 2840,
  greenMiles: 156,
  sustainabilityScore: 78,
  level: 4,
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...defaultPersisted, ...JSON.parse(raw) }
  } catch {
    /* ignore */
  }
  return defaultPersisted
}

function saveState(state: PersistedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [persisted, setPersisted] = useState<PersistedState>(loadState)
  const [bookings, setBookings] = useState(initialBookings)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [bookingDraft, setDraft] = useState<BookingDraft>({})
  const [lastBooking, setLastBooking] = useState<LastBookingSummary | null>(null)
  const [showSplash, setShowSplash] = useState(true)
  const [loading, setLoading] = useState(false)
  const [snackbar, setSnackbar] = useState<AppContextValue['snackbar']>(null)

  const resolvedTheme = useMemo((): 'light' | 'dark' => {
    if (persisted.theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return persisted.theme
  }, [persisted.theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme)
  }, [resolvedTheme])

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 2200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    saveState(persisted)
  }, [persisted])

  const patchPersisted = useCallback((patch: Partial<PersistedState>) => {
    setPersisted((p) => ({ ...p, ...patch }))
  }, [])

  const completeOnboarding = useCallback(() => patchPersisted({ onboardingDone: true }), [patchPersisted])
  const signIn = useCallback(() => patchPersisted({ isAuthenticated: true }), [patchPersisted])
  const signOut = useCallback(() => patchPersisted({ isAuthenticated: false }), [patchPersisted])
  const setTheme = useCallback((theme: ThemeMode) => patchPersisted({ theme }), [patchPersisted])

  const setBookingDraft = useCallback((patch: Partial<BookingDraft>) => {
    setDraft((d) => ({ ...d, ...patch }))
  }, [])

  const clearBookingDraft = useCallback(() => setDraft({}), [])

  const addBooking = useCallback((b: Booking): LastBookingSummary => {
    setBookings((prev) => [b, ...prev])
    patchPersisted({ walletBalance: persisted.walletBalance - b.amount })
    const summary: LastBookingSummary = {
      booking: b,
      stationName: b.stationName,
      city: b.city,
      area: b.area,
    }
    setLastBooking(summary)
    return summary
  }, [patchPersisted, persisted.walletBalance])

  const clearLastBooking = useCallback(() => setLastBooking(null), [])

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' as const } : b)),
    )
    const booking = bookings.find((b) => b.id === id)
    if (booking?.status === 'upcoming') {
      patchPersisted({ walletBalance: persisted.walletBalance + booking.amount })
    }
  }, [bookings, patchPersisted, persisted.walletBalance])

  const rechargeWallet = useCallback((amount: number) => {
    patchPersisted({ walletBalance: persisted.walletBalance + amount })
  }, [patchPersisted, persisted.walletBalance])

  const showSnackbar = useCallback((message: string, type?: 'success' | 'error') => {
    setSnackbar({ message, type })
    setTimeout(() => setSnackbar(null), 3200)
  }, [])

  const dismissSnackbar = useCallback(() => setSnackbar(null), [])

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    )
  }, [])

  const simulateLoading = useCallback(async (ms = 800) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, ms))
    setLoading(false)
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      onboardingDone: persisted.onboardingDone,
      isAuthenticated: persisted.isAuthenticated,
      theme: persisted.theme,
      resolvedTheme,
      user: defaultUser,
      walletBalance: persisted.walletBalance,
      rewardPoints: persisted.rewardPoints,
      greenMiles: persisted.greenMiles,
      sustainabilityScore: persisted.sustainabilityScore,
      level: persisted.level,
      bookings,
      notifications,
      bookingDraft,
      lastBooking,
      showSplash,
      loading,
      snackbar,
      completeOnboarding,
      signIn,
      signOut,
      setTheme,
      setBookingDraft,
      clearBookingDraft,
      addBooking,
      clearLastBooking,
      cancelBooking,
      rechargeWallet,
      showSnackbar,
      dismissSnackbar,
      markNotificationRead,
      simulateLoading,
    }),
    [
      persisted,
      resolvedTheme,
      bookings,
      notifications,
      bookingDraft,
      lastBooking,
      showSplash,
      loading,
      snackbar,
      completeOnboarding,
      signIn,
      signOut,
      setTheme,
      setBookingDraft,
      clearBookingDraft,
      addBooking,
      clearLastBooking,
      cancelBooking,
      rechargeWallet,
      showSnackbar,
      dismissSnackbar,
      markNotificationRead,
      simulateLoading,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
