import type { IndianCity } from '../types/ev'

/** Major Indian metros & EV hubs — TGD Charge network */
export const indianCities: IndianCity[] = [
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    lat: 17.385,
    lng: 78.4867,
    areas: ['Hitech City', 'Gachibowli', 'Banjara Hills', 'Kondapur', 'Madhapur', 'Secunderabad', 'Kukatpally'],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    lat: 12.9716,
    lng: 77.5946,
    areas: ['Whitefield', 'Electronic City', 'Koramangala', 'Indiranagar', 'MG Road', 'Hebbal', 'Marathahalli'],
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    lat: 19.076,
    lng: 72.8777,
    areas: ['Bandra', 'Andheri', 'Powai', 'BKC', 'Thane', 'Navi Mumbai', 'Worli'],
  },
  {
    id: 'delhi',
    name: 'Delhi NCR',
    state: 'Delhi',
    lat: 28.6139,
    lng: 77.209,
    areas: ['Connaught Place', 'Gurgaon Sector 29', 'Noida Sector 62', 'Dwarka', 'Aerocity', 'Saket'],
  },
  {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    lat: 18.5204,
    lng: 73.8567,
    areas: ['Hinjewadi', 'Kharadi', 'Baner', 'Viman Nagar', 'Koregaon Park', 'Wakad'],
  },
  {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    lat: 13.0827,
    lng: 80.2707,
    areas: ['OMR', 'T Nagar', 'Anna Nagar', 'Velachery', 'Porur', 'Guindy'],
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    lat: 23.0225,
    lng: 72.5714,
    areas: ['SG Highway', 'Satellite', 'Vastrapur', 'Maninagar', 'GIFT City'],
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    lat: 22.5726,
    lng: 88.3639,
    areas: ['Salt Lake', 'Park Street', 'New Town', 'Howrah', 'Rajarhat'],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    lat: 26.9124,
    lng: 75.7873,
    areas: ['Malviya Nagar', 'Vaishali Nagar', 'Mansarovar', 'C-Scheme', 'Ajmer Road'],
  },
  {
    id: 'kochi',
    name: 'Kochi',
    state: 'Kerala',
    lat: 9.9312,
    lng: 76.2673,
    areas: ['Kakkanad', 'Edapally', 'Marine Drive', 'Vyttila', 'Aluva'],
  },
]

export function getCityById(id: string) {
  return indianCities.find((c) => c.id === id)
}

export const INDIAN_STATES = [...new Set(indianCities.map((c) => c.state))].sort()
