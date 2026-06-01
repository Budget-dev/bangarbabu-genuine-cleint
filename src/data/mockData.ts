import type { Booking, Notification, Transaction, Vehicle } from '../types/ev'
import { indianStations } from './indianStations'

export { indianStations as stations }
export { indianCities } from './indiaLocations'

export const vehicles: Vehicle[] = [
  {
    id: 'v-1',
    make: 'Tata',
    model: 'Nexon EV',
    year: 2024,
    batteryKwh: 40.5,
    connectors: ['CCS2', 'AC Type 2'],
    plate: 'TS 09 EV 2847',
    color: 'Midnight Blue',
    stateCode: 'TS',
  },
  {
    id: 'v-2',
    make: 'MG',
    model: 'ZS EV',
    year: 2023,
    batteryKwh: 50.3,
    connectors: ['CCS2', 'AC Type 2'],
    plate: 'TS 07 EV 9102',
    color: 'Pearl White',
    stateCode: 'TS',
  },
  {
    id: 'v-3',
    make: 'Mahindra',
    model: 'XUV400',
    year: 2024,
    batteryKwh: 39.4,
    connectors: ['CCS2', 'AC Type 2'],
    plate: 'KA 03 EV 5521',
    color: 'Forest Green',
    stateCode: 'KA',
  },
]

export const bookings: Booking[] = [
  {
    id: 'bk-1',
    stationId: 'st-hyd-1',
    stationName: 'TGD Hitech City Hub',
    address: 'Plot 42, Madhapur, Hitech City',
    city: 'Hyderabad',
    state: 'Telangana',
    area: 'Hitech City',
    charger: 'DC Fast',
    date: '2026-06-02',
    timeSlot: '10:00 – 11:00',
    vehicleId: 'v-1',
    amount: 180,
    status: 'upcoming',
    qrCode: 'TGD-BK-2847',
    bookingRef: 'TGD20260602001',
  },
  {
    id: 'bk-2',
    stationId: 'st-hyd-2',
    stationName: 'Gachibowli Express',
    address: 'DLF Cyber City, Gachibowli',
    city: 'Hyderabad',
    state: 'Telangana',
    area: 'Gachibowli',
    charger: 'CCS2',
    date: '2026-05-28',
    timeSlot: '14:00 – 15:00',
    vehicleId: 'v-1',
    amount: 156,
    status: 'completed',
    qrCode: 'TGD-BK-9101',
    bookingRef: 'TGD20260528042',
  },
  {
    id: 'bk-3',
    stationId: 'st-hyd-4',
    stationName: 'Kondapur Green Station',
    address: 'KPHB Phase 3, Kondapur',
    city: 'Hyderabad',
    state: 'Telangana',
    area: 'Kondapur',
    charger: 'AC Type 2',
    date: '2026-05-20',
    timeSlot: '09:00 – 10:30',
    vehicleId: 'v-2',
    amount: 95,
    status: 'cancelled',
    qrCode: 'TGD-BK-3301',
    bookingRef: 'TGD20260520018',
  },
]

export const transactions: Transaction[] = [
  { id: 'tx-1', type: 'debit', label: 'Booking – Hitech City, Hyderabad', amount: 180, date: '1 Jun 2026' },
  { id: 'tx-2', type: 'credit', label: 'Wallet recharge (UPI)', amount: 500, date: '30 May 2026' },
  { id: 'tx-3', type: 'refund', label: 'Cancelled booking – Kondapur', amount: 95, date: '21 May 2026' },
  { id: 'tx-4', type: 'debit', label: 'Booking – Gachibowli', amount: 156, date: '28 May 2026' },
]

export const notifications: Notification[] = [
  {
    id: 'n-1',
    title: 'Slot confirmed — Hyderabad',
    body: 'TGD Hitech City Hub on 2 Jun, 10:00 AM. Booking ref TGD20260602001.',
    type: 'booking',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n-2',
    title: 'FAST20 — Weekend offer',
    body: '20% off DC Fast at partner stations in Telangana & Karnataka.',
    type: 'offer',
    time: '5h ago',
    read: false,
  },
  {
    id: 'n-3',
    title: 'Charging complete',
    body: 'Gachibowli Express session ended. ₹156 debited from wallet.',
    type: 'charging',
    time: '2d ago',
    read: true,
  },
  {
    id: 'n-4',
    title: 'Reminder — Tomorrow 10 AM',
    body: 'Your slot at TGD Hitech City Hub, Madhapur is in 24 hours.',
    type: 'reminder',
    time: '1d ago',
    read: true,
  },
]

export const timeSlots = [
  '06:00 – 07:00',
  '07:00 – 08:00',
  '08:00 – 09:00',
  '09:00 – 10:00',
  '10:00 – 11:00',
  '11:00 – 12:00',
  '12:00 – 13:00',
  '14:00 – 15:00',
  '15:00 – 16:00',
  '17:00 – 18:00',
  '18:00 – 19:00',
  '19:00 – 20:00',
  '20:00 – 21:00',
]

export const reviews = [
  { id: 'r-1', author: 'Arjun M.', rating: 5, text: 'Best hub in Hitech City. UPI & wallet both work smoothly.', date: 'May 2026' },
  { id: 'r-2', author: 'Priya K.', rating: 4, text: 'Great for office commute in Gachibowli. Peak hours busy.', date: 'Apr 2026' },
  { id: 'r-3', author: 'Rahul S.', rating: 5, text: 'Premium lounge at Banjara Hills is worth it. CCS2 always available.', date: 'Apr 2026' },
]

export const faqItems = [
  { q: 'How do I book by my location?', a: 'Tap "Use my location" on Book or Stations, allow GPS, and we show nearest chargers in your city sorted by distance.' },
  { q: 'Which cities does TGD Charge cover?', a: 'Hyderabad, Bengaluru, Mumbai, Delhi NCR, Pune, Chennai, Ahmedabad, Kolkata, Jaipur, and Kochi — expanding monthly.' },
  { q: 'Can I cancel or reschedule?', a: 'Yes, from My Bookings up to 2 hours before your slot. Full refund to wallet for Indian bookings.' },
  { q: 'What payment methods work in India?', a: 'TGD Wallet, UPI (GPay, PhonePe, Paytm), debit/credit cards, and net banking. GST invoice available.' },
]

export const membershipPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 0,
    period: 'Free forever',
    features: ['All Indian cities', 'Wallet & UPI', 'Standard slots'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 299,
    period: '/month',
    popular: true,
    features: ['10% off nationwide', 'Priority slots', 'Free cancellation', '24/7 Hindi + English support'],
  },
  {
    id: 'business',
    name: 'Business',
    price: 999,
    period: '/month',
    features: ['Fleet dashboard', 'GST billing', 'Dedicated manager', 'Multi-city access'],
  },
]

export const rewardsBadges = [
  { id: 'b1', name: 'First Charge', icon: 'bolt', earned: true },
  { id: 'b2', name: 'Green Pioneer', icon: 'leaf', earned: true },
  { id: 'b3', name: 'Night Owl', icon: 'moon', earned: false },
  { id: 'b4', name: 'Bharat Explorer', icon: 'map', earned: false },
]

export const evNewsIndia = [
  { title: 'FAME III subsidies expand to 12 more states', tag: 'Policy' },
  { title: 'NH44 now has fast chargers every 50 km', tag: 'Infrastructure' },
  { title: 'Tata Nexon EV crosses 1 lakh sales in India', tag: 'Market' },
]
