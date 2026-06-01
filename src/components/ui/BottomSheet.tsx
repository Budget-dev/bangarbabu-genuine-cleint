import { useEffect, type ReactNode } from 'react'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export function BottomSheet({ open, onClose, title, children }: BottomSheetProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[90] flex flex-col justify-end max-w-[430px] mx-auto left-0 right-0">
      <button type="button" className="flex-1 bg-black/40 overlay-enter" onClick={onClose} aria-label="Close" />
      <div className="bg-[var(--color-surface)] rounded-t-3xl sheet-enter safe-bottom max-h-[80vh] overflow-hidden flex flex-col">
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-[var(--color-surface-3)]" />
        </div>
        {title && <h2 className="px-6 pb-4 text-lg font-bold">{title}</h2>}
        <div className="overflow-y-auto px-6 pb-8 no-scrollbar">{children}</div>
      </div>
    </div>
  )
}
