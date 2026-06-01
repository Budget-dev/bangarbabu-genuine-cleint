import { TopBar } from '../../components/layout/TopBar'
import { useApp } from '../../context/AppContext'
import type { ThemeMode } from '../../types/ev'
import { IconMoon, IconSun } from '../../components/icons'

export function Settings() {
  const { theme, setTheme, showSnackbar } = useApp()

  const themes: { id: ThemeMode; label: string; icon: typeof IconSun }[] = [
    { id: 'light', label: 'Light', icon: IconSun },
    { id: 'dark', label: 'Dark', icon: IconMoon },
    { id: 'system', label: 'System', icon: IconSun },
  ]

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Settings" back />
      <div className="screen-scroll no-nav px-4 page-enter pb-8">
        <section className="mt-4">
          <h3 className="text-xs font-bold uppercase text-[var(--color-text-muted)] mb-2">Appearance</h3>
          <div className="card-premium p-2 flex gap-2">
            {themes.map((t) => {
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`flex-1 py-3 rounded-xl flex flex-col items-center gap-1 text-xs font-semibold ${
                    theme === t.id ? 'gradient-accent text-ev-900' : ''
                  }`}
                >
                  <Icon size={20} />
                  {t.label}
                </button>
              )
            })}
          </div>
        </section>

        {[
          { title: 'Notifications', items: ['Booking alerts', 'Offers & promos', 'Charging complete', 'Reminders'] },
          { title: 'Privacy', items: ['Location access', 'Usage analytics', 'Marketing emails'] },
          { title: 'Security', items: ['Change password', 'Two-factor auth', 'Biometric login'] },
        ].map((section) => (
          <section key={section.title} className="mt-6">
            <h3 className="text-xs font-bold uppercase text-[var(--color-text-muted)] mb-2">{section.title}</h3>
            <div className="card-premium divide-y divide-[var(--color-border)]">
              {section.items.map((item) => (
                <label key={item} className="flex items-center justify-between p-4">
                  <span className="text-sm font-medium">{item}</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    onChange={() => showSnackbar('Preference saved')}
                    className="h-5 w-5 accent-ev-500"
                  />
                </label>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-6">
          <h3 className="text-xs font-bold uppercase text-[var(--color-text-muted)] mb-2">Language</h3>
          <select className="w-full card-premium p-4 text-sm font-medium bg-transparent">
            <option>English</option>
            <option>हिन्दी</option>
            <option>తెలుగు</option>
          </select>
        </section>
      </div>
    </div>
  )
}
