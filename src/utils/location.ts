import type { Station } from '../types/ev'

const EARTH_RADIUS_KM = 6371

/** Haversine distance in km */
export function distanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`
  if (km < 10) return `${km.toFixed(1)} km`
  return `${Math.round(km)} km`
}

export function stationWithDistance(
  station: Station,
  userLat: number,
  userLng: number,
): Station & { distanceKm: number } {
  return {
    ...station,
    distanceKm: Math.round(distanceKm(userLat, userLng, station.lat, station.lng) * 10) / 10,
  }
}

export function sortByDistance<T extends { distanceKm: number }>(list: T[]): T[] {
  return [...list].sort((a, b) => a.distanceKm - b.distanceKm)
}

export function formatIndianDate(iso: string): string {
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatIndianTimeSlot(slot: string): string {
  return slot.replace(' – ', ' – ') + ' IST'
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
