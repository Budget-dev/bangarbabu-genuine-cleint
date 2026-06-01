export type ChargerType = 'CCS2' | 'AC Type 2' | 'CHAdeMO' | 'DC Fast'

export interface IndianCity {
  id: string
  name: string
  state: string
  lat: number
  lng: number
  areas: string[]
}

export interface Station {
  id: string
  name: string
  address: string
  area: string
  city: string
  cityId: string
  state: string
  pincode: string
  lat: number
  lng: number
  rating: number
  reviewCount: number
  available: number
  total: number
  pricePerKwh: number
  chargers: ChargerType[]
  fastCharging: boolean
  openNow: boolean
  tags: string[]
  images: string[]
  amenities: string[]
  peakHours: string
  hours: string
}

export interface Vehicle {
  id: string
  make: string
  model: string
  year: number
  batteryKwh: number
  connectors: ChargerType[]
  plate: string
  color: string
  stateCode: string
}

export interface Booking {
  id: string
  stationId: string
  stationName: string
  address: string
  city: string
  state: string
  area: string
  charger: ChargerType
  date: string
  timeSlot: string
  vehicleId: string
  amount: number
  status: 'upcoming' | 'completed' | 'cancelled'
  qrCode: string
  bookingRef: string
}

export interface Transaction {
  id: string
  type: 'credit' | 'debit' | 'refund'
  label: string
  amount: number
  date: string
}

export interface Notification {
  id: string
  title: string
  body: string
  type: 'booking' | 'offer' | 'reminder' | 'charging' | 'system'
  time: string
  read: boolean
}

export interface UserProfile {
  name: string
  email: string
  phone: string
  memberSince: string
  avatar: string
  defaultCityId: string
}

export type ThemeMode = 'light' | 'dark' | 'system'

export interface BookingDraft {
  cityId?: string
  area?: string
  stationId?: string
  charger?: ChargerType
  date?: string
  timeSlot?: string
  vehicleId?: string
  paymentMethod?: 'wallet' | 'upi' | 'card'
}

export interface LastBookingSummary {
  booking: Booking
  stationName: string
  city: string
  area: string
}
