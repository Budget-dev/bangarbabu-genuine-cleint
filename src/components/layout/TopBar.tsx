import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { IconBack, IconBell } from '../icons'

interface TopBarProps {
  title?: string
  subtitle?: string
  back?: boolean
  transparent?: boolean
  right?: ReactNode
}

export function TopBar({ title, subtitle, back, transparent, right }: TopBarProps) {
  const navigate = useNavigate()
  const { notifications } = useApp()
  const unread = notifications.filter((n) => !n.read).length

  return (
    <header
      className={`safe-top sticky top-0 z-40 px-4 py-3 flex items-center gap-3 ${
        transparent ? 'bg-transparent' : 'glass border-b border-[var(--color-border)]'
      }`}
    >
      {back && (
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-surface-2)] ripple-host"
          aria-label="Go back"
        >
          <IconBack size={22} />
        </button>
      )}
      <div className="flex-1 min-w-0">
        {title && <h1 className="text-lg font-bold truncate">{title}</h1>}
        {subtitle && <p className="text-xs text-[var(--color-text-muted)] truncate">{subtitle}</p>}
      </div>
      {right ?? (
        <button
          type="button"
          onClick={() => navigate('/app/notifications')}
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-surface-2)] ripple-host"
          aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
        >
          <IconBell size={20} />
          {unread > 0 && (
            <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-ev-500 text-[10px] font-bold text-white flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
      )}
    </header>
  )
}
