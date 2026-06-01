import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { indianStations } from '../data/indianStations'
import { getCityById, indianCities } from '../data/indiaLocations'
import type { Station } from '../types/ev'
import { sortByDistance, stationWithDistance } from '../utils/location'

export type StationWithDistance = Station & { distanceKm: number }

interface LocationContextValue {
  cities: typeof indianCities
  selectedCityId: string
  selectedCity: (typeof indianCities)[0]
  selectedArea: string | null
  userPosition: { lat: number; lng: number } | null
  usingGps: boolean
  locationLoading: boolean
  locationError: string | null
  setCity: (cityId: string) => void
  setArea: (area: string | null) => void
  detectLocation: () => Promise<void>
  getStations: (opts?: {
    cityId?: string
    area?: string | null
    query?: string
    nearUser?: boolean
  }) => StationWithDistance[]
  getStationById: (id: string) => Station | undefined
  referencePoint: { lat: number; lng: number }
}

const LocationContext = createContext<LocationContextValue | null>(null)

const DEFAULT_CITY = 'hyderabad'

export function LocationProvider({ children }: { children: ReactNode }) {
  const [selectedCityId, setSelectedCityId] = useState(DEFAULT_CITY)
  const [selectedArea, setSelectedArea] = useState<string | null>(null)
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null)
  const [usingGps, setUsingGps] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)

  const selectedCity = useMemo(
    () => getCityById(selectedCityId) ?? indianCities[0],
    [selectedCityId],
  )

  const referencePoint = useMemo(() => {
    if (userPosition) return userPosition
    return { lat: selectedCity.lat, lng: selectedCity.lng }
  }, [userPosition, selectedCity])

  const setCity = useCallback((cityId: string) => {
    setSelectedCityId(cityId)
    setSelectedArea(null)
    setLocationError(null)
    const city = getCityById(cityId)
    if (city && !userPosition) {
      /* keep city center as reference until GPS */
    }
  }, [userPosition])

  const setArea = useCallback((area: string | null) => {
    setSelectedArea(area)
  }, [])

  const detectLocation = useCallback(async () => {
    setLocationLoading(true)
    setLocationError(null)

    if (!navigator.geolocation) {
      setLocationError('Location not supported on this device')
      setLocationLoading(false)
      return
    }

    return new Promise<void>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude: lat, longitude: lng } = pos.coords
          setUserPosition({ lat, lng })
          setUsingGps(true)

          let nearestCity = indianCities[0]
          let minDist = Infinity
          for (const city of indianCities) {
            const d =
              (city.lat - lat) ** 2 + (city.lng - lng) ** 2
            if (d < minDist) {
              minDist = d
              nearestCity = city
            }
          }
          setSelectedCityId(nearestCity.id)
          setLocationLoading(false)
          resolve()
        },
        () => {
          const city = getCityById(selectedCityId) ?? indianCities[0]
          setUserPosition({ lat: city.lat, lng: city.lng })
          setUsingGps(false)
          setLocationError('Could not access GPS. Using city centre.')
          setLocationLoading(false)
          resolve()
        },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
      )
    })
  }, [selectedCityId])

  const getStations = useCallback(
    (opts?: {
      cityId?: string
      area?: string | null
      query?: string
      nearUser?: boolean
    }) => {
      const cityId = opts?.cityId ?? selectedCityId
      const area = opts?.area !== undefined ? opts.area : selectedArea
      const q = opts?.query?.toLowerCase().trim() ?? ''

      let list = indianStations.filter((s) => s.cityId === cityId)

      if (area) {
        list = list.filter((s) => s.area === area)
      }

      if (q) {
        list = list.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.area.toLowerCase().includes(q) ||
            s.address.toLowerCase().includes(q) ||
            s.city.toLowerCase().includes(q) ||
            s.pincode.includes(q) ||
            s.state.toLowerCase().includes(q),
        )
      }

      const ref = opts?.nearUser && userPosition ? userPosition : referencePoint
      const withDist = list.map((s) => stationWithDistance(s, ref.lat, ref.lng))
      return sortByDistance(withDist)
    },
    [selectedCityId, selectedArea, referencePoint, userPosition],
  )

  const getStationById = useCallback((id: string) => indianStations.find((s) => s.id === id), [])

  const value = useMemo<LocationContextValue>(
    () => ({
      cities: indianCities,
      selectedCityId,
      selectedCity,
      selectedArea,
      userPosition,
      usingGps,
      locationLoading,
      locationError,
      setCity,
      setArea,
      detectLocation,
      getStations,
      getStationById,
      referencePoint,
    }),
    [
      selectedCityId,
      selectedCity,
      selectedArea,
      userPosition,
      usingGps,
      locationLoading,
      locationError,
      setCity,
      setArea,
      detectLocation,
      getStations,
      getStationById,
      referencePoint,
    ],
  )

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
}

export function useLocation() {
  const ctx = useContext(LocationContext)
  if (!ctx) throw new Error('useLocation must be used within LocationProvider')
  return ctx
}
