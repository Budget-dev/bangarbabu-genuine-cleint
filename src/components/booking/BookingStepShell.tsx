import type { ReactNode } from 'react'
import { stepExperience } from '../../data/bookingExperience'

/** Compact step wrapper — no coupon cards, minimal vertical space */
export function BookingStepShell({
  step,
  children,
}: {
  step: number
  children: ReactNode
}) {
  const exp = stepExperience[step]

  return (
    <div className="space-y-3">
      {exp && (
        <div>
          <h2 className="text-base font-bold leading-snug">{exp.title}</h2>
          <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5 leading-snug line-clamp-2">
            {exp.lifestyle.emoji} {exp.lifestyle.body}
          </p>
        </div>
      )}
      {children}
    </div>
  )
}
