import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size = 24) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })

export function IconHome({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z" /></svg>
}
export function IconMapPin({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
}
export function IconCalendar({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
}
export function IconGrid({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
}
export function IconBolt({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M13 2 4 14h7l-1 8 10-14h-7l0-6z" fill="currentColor" stroke="none" /></svg>
}
export function IconBack({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M15 18l-6-6 6-6" /></svg>
}
export function IconSearch({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
}
export function IconBell({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
}
export function IconWallet({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="2" y="6" width="20" height="14" rx="2" /><path d="M2 10h20M16 14h2" /></svg>
}
export function IconUser({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
}
export function IconChevronRight({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="m9 18 6-6-6-6" /></svg>
}
export function IconStar({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="m12 2 3 7h7l-5.5 4.5 2 7L12 17l-6.5 3.5 2-7L2 9h7l3-7z" fill="currentColor" stroke="none" /></svg>
}
export function IconFilter({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M4 6h16M7 12h10M10 18h4" /></svg>
}
export function IconLeaf({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M11 20A7 7 0 0 1 9.8 6.9C15 5.5 20 8.5 20 14a7 7 0 0 1-9 6z" /><path d="M11 20V10" /></svg>
}
export function IconShield({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
}
export function IconCar({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M5 17h14v-5l-2-5H7l-2 5v5z" /><circle cx="7.5" cy="17" r="1.5" fill="currentColor" /><circle cx="16.5" cy="17" r="1.5" fill="currentColor" /></svg>
}
export function IconMenu({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}
export function IconClose({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>
}
export function IconCheck({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M20 6 9 17l-5-5" /></svg>
}
export function IconFingerprint({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M12 10a2 2 0 0 0-2 2c0 1.5 1 2 2 3 1.5 1 2 2.5 2 4a6 6 0 0 1-12 0" /><path d="M12 4a8 8 0 0 0-8 8" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4" /></svg>
}
export function IconQr({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3" /></svg>
}
export function IconChart({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M3 20V4M7 16v-4M11 20v-8M15 12v-2M19 8V4" /></svg>
}
export function IconGift({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M12 8v13M3 12h18M8 8c0-2 1.5-4 4-4s4 2 4 4" /></svg>
}
export function IconHelp({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="12" cy="12" r="10" /><path d="M9.5 9a2.5 2.5 0 0 1 4.8 1c0 2-3 2-3 4" /><circle cx="12" cy="17" r=".5" fill="currentColor" /></svg>
}
export function IconSettings({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
}
export function IconNav({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><polygon points="12 2 19 21 12 17 5 21" fill="currentColor" stroke="none" /></svg>
}
export function IconMoon({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" /></svg>
}
export function IconSun({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
}
export function IconGps({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /><circle cx="12" cy="12" r="8" strokeDasharray="4 4" /></svg>
}
export function IconCopy({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>
}
export function IconUPI({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M7 12h3l2-4 2 8 2-4h3" /><rect x="3" y="5" width="18" height="14" rx="2" /></svg>
}
export function IconIndia({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" strokeWidth={1.5} /><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" /></svg>
}
export function IconCharger({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 8h6M12 8v10" /><path d="M8 21h8" /></svg>
}
export function IconHeart({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M12 21s-6-4.4-6-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-6 10-6 10z" /></svg>
}
export function IconPlus({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M12 5v14M5 12h14" /></svg>
}
export function IconChevronDown({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="m6 9 6 6 6-6" /></svg>
}
export function IconHighway({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M4 19 8 5l4 10 4-10 4 14" /></svg>
}
export function IconMall({ size = 24, ...p }: IconProps) {
  return <svg {...base(size)} {...p}><path d="M3 9h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" /><path d="M7 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" /></svg>
}
