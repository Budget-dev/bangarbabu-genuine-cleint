import { useApp } from '../../context/AppContext'
import { TopBar } from '../../components/layout/TopBar'

const typeIcons: Record<string, string> = {
  booking: '📅',
  offer: '🎁',
  reminder: '⏰',
  charging: '⚡',
  system: '🔔',
}

export function Notifications() {
  const { notifications, markNotificationRead } = useApp()

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Notifications" back />
      <div className="screen-scroll no-nav px-4 page-enter">
        {notifications.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl">🔔</p>
            <p className="font-semibold mt-4">All caught up</p>
          </div>
        ) : (
          <div className="space-y-2 mt-4 pb-8">
            {notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => markNotificationRead(n.id)}
                className={`w-full card-premium p-4 text-left flex gap-3 ${!n.read ? 'border-l-4 border-l-ev-500' : ''}`}
              >
                <span className="text-2xl">{typeIcons[n.type]}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{n.title}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5 line-clamp-2">{n.body}</p>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{n.time}</p>
                </div>
                {!n.read && <span className="h-2 w-2 rounded-full bg-ev-500 shrink-0 mt-2" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
