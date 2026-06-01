import { useEffect, type ReactNode } from 'react'
import { IconClose } from '../icons'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center" role="dialog" aria-modal>
      <button
        type="button"
        className="absolute inset-0 bg-black/50 overlay-enter"
        onClick={onClose}
        aria-label="Close"
      />
      <div className="relative w-full max-w-[430px] mx-auto bg-[var(--color-surface)] rounded-t-3xl sm:rounded-3xl p-6 sheet-enter safe-bottom max-h-[85vh] overflow-y-auto">
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">{title}</h2>
            <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-surface-2" aria-label="Close">
              <IconClose size={20} />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  danger,
}: {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
  danger?: boolean
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-[var(--color-text-muted)] text-sm mb-6">{message}</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 h-12 rounded-2xl border border-[var(--color-border)] font-medium"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm()
            onClose()
          }}
          className={`flex-1 h-12 rounded-2xl font-semibold text-white ${danger ? 'bg-red-500' : 'gradient-accent text-ev-900'}`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
