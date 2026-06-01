/** Copy, offers & perks per booking step — keeps screens lively */

export interface BookingOffer {
  id: string
  badge: string
  title: string
  subtitle: string
  code?: string
}

export interface LifestyleTip {
  emoji: string
  title: string
  body: string
}

export interface StepExperience {
  title: string
  subtitle: string
  lifestyle: LifestyleTip
  offers: BookingOffer[]
}

export const stepExperience: Record<number, StepExperience> = {
  0: {
    title: 'Where are you charging?',
    subtitle: 'Pick your city or tap GPS — we’ll find stations near you.',
    lifestyle: {
      emoji: '🛣️',
      title: 'Plan a stress-free stop',
      body: 'Most sessions are 45–90 min — perfect for a quick break on your route.',
    },
    offers: [
      { id: 'o1', badge: 'NEW', title: 'First booking', subtitle: 'Flat ₹50 off · code WELCOME50', code: 'WELCOME50' },
    ],
  },
  1: {
    title: 'Choose your hub',
    subtitle: 'Sorted by distance · live availability',
    lifestyle: {
      emoji: '☕',
      title: 'While you wait',
      body: 'Many hubs have café, AC lounge & WiFi — relax while your car charges.',
    },
    offers: [
      { id: 'o2', badge: 'HOT', title: 'Weekend fast charge', subtitle: '15% off DC Fast · code FAST15', code: 'FAST15' },
    ],
  },
  2: {
    title: 'Pick your charger',
    subtitle: 'DC Fast for speed · AC for overnight-style top-ups',
    lifestyle: {
      emoji: '⚡',
      title: '~45 min on DC Fast',
      body: 'Grab a cold juice, stretch your legs — your car will be ready before you know it.',
    },
    offers: [
      { id: 'o3', badge: 'PRO', title: 'Members save 10%', subtitle: 'Upgrade to Pro at checkout', code: 'PRO10' },
    ],
  },
  3: {
    title: 'When do you want to charge?',
    subtitle: 'Pick a day · off-peak slots are usually quieter',
    lifestyle: {
      emoji: '😴',
      title: 'Catch a breather',
      body: 'Plug in, put on AC in the lounge, close your eyes for 20 min — we’ll notify you when you’re at 80%.',
    },
    offers: [
      { id: 'o4', badge: 'SAVE', title: 'Off-peak discount', subtitle: 'Book 10 AM–4 PM weekdays · 8% off auto-applied' },
    ],
  },
  4: {
    title: 'Choose your time slot',
    subtitle: 'All times in IST · tap a slot to reserve',
    lifestyle: {
      emoji: '🧃',
      title: 'Juice & chill',
      body: 'Order a smoothie at the café, browse on free WiFi, or take a power nap — your EV’s in good hands.',
    },
    offers: [
      { id: 'o5', badge: 'FREE', title: 'Free parking 1st hour', subtitle: 'At partner malls & IT parks' },
      { id: 'o6', badge: '₹99', title: 'Café combo', subtitle: 'Cold coffee + sandwich at select hubs' },
    ],
  },
  5: {
    title: 'Which car today?',
    subtitle: 'We’ll match the right connector for your EV',
    lifestyle: {
      emoji: '🚗',
      title: 'Sit back in comfort',
      body: 'Many stations offer shaded parking & AC waiting areas — stay cool while we charge.',
    },
    offers: [
      { id: 'o7', badge: '2×', title: 'Double Green Miles', subtitle: 'On your next 3 completed sessions' },
    ],
  },
  6: {
    title: 'Almost there',
    subtitle: 'Review & pay securely',
    lifestyle: {
      emoji: '🌿',
      title: 'You’re driving cleaner',
      body: 'This session helps cut city pollution — thank you for choosing EV.',
    },
    offers: [
      { id: 'o8', badge: 'UPI', title: 'Instant UPI cashback', subtitle: '₹20 back on wallet top-up above ₹500' },
    ],
  },
}

export const amenityPerks: Record<string, LifestyleTip> = {
  WiFi: { emoji: '📶', title: 'Free WiFi', body: 'Catch up on email or stream while you wait.' },
  Café: { emoji: '☕', title: 'Station café', body: 'Fresh juice, coffee & snacks nearby.' },
  'Covered Parking': { emoji: '🅿️', title: 'Shaded parking', body: 'Stay cool — your car won’t bake in the sun.' },
  Lounge: { emoji: '❄️', title: 'AC lounge', body: 'Relax in air-conditioning during your session.' },
  'Premium Lounge': { emoji: '✨', title: 'Premium lounge', body: 'Recliners, AC & refreshments included.' },
  Restrooms: { emoji: '🚻', title: 'Clean restrooms', body: 'Fresh up on long drives.' },
  'Food Court': { emoji: '🍽️', title: 'Food court', body: 'Full meal while DC Fast does its job.' },
  Shop: { emoji: '🛒', title: 'Convenience shop', body: 'Water, snacks & essentials on site.' },
}

export function getTimePeriod(slot: string): 'morning' | 'afternoon' | 'evening' {
  const hour = parseInt(slot.slice(0, 2), 10)
  if (hour < 12) return 'morning'
  if (hour < 17) return 'afternoon'
  return 'evening'
}

export const timePeriodMeta = {
  morning: { label: 'Morning', emoji: '🌅', hint: 'Quieter slots · great with breakfast at café' },
  afternoon: { label: 'Afternoon', emoji: '☀️', hint: 'Off-peak pricing · AC lounge is bliss' },
  evening: { label: 'Evening', emoji: '🌆', hint: 'Busier — book early · grab dinner nearby' },
}

export const popularTimeSlots = ['10:00 – 11:00', '14:00 – 15:00', '18:00 – 19:00']
