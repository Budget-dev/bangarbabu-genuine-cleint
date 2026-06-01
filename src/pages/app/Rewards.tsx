import { rewardsBadges } from '../../data/mockData'
import { TopBar } from '../../components/layout/TopBar'
import { useApp } from '../../context/AppContext'
import { IconBolt, IconLeaf, IconMapPin, IconMoon } from '../../components/icons'

const badgeIcons: Record<string, typeof IconBolt> = {
  bolt: IconBolt,
  leaf: IconLeaf,
  moon: IconMoon,
  map: IconMapPin,
}

export function Rewards() {
  const { rewardPoints, greenMiles, sustainabilityScore, level } = useApp()

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Rewards" back />
      <div className="screen-scroll no-nav px-4 page-enter">
        <div className="mt-4 rounded-3xl gradient-accent p-6 text-ev-900">
          <p className="text-sm font-medium opacity-80">Your points · India network</p>
          <p className="text-4xl font-extrabold">{rewardPoints.toLocaleString('en-IN')}</p>
          <div className="flex gap-6 mt-4 text-sm font-semibold">
            <div>
              <p className="opacity-70">Level</p>
              <p className="text-xl">{level}</p>
            </div>
            <div>
              <p className="opacity-70">Green Miles</p>
              <p className="text-xl">{greenMiles}</p>
            </div>
            <div>
              <p className="opacity-70">Eco Score</p>
              <p className="text-xl">{sustainabilityScore}%</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold">Level progress</span>
            <span className="text-[var(--color-text-muted)]">2,840 / 3,500 XP</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--color-surface-3)] overflow-hidden">
            <div className="h-full w-[81%] gradient-accent rounded-full" />
          </div>
        </div>

        <h3 className="font-bold mt-8 mb-3">Badges</h3>
        <div className="grid grid-cols-2 gap-3 pb-8">
          {rewardsBadges.map((b) => {
            const Icon = badgeIcons[b.icon] ?? IconBolt
            return (
              <div
                key={b.id}
                className={`card-premium p-4 text-center ${b.earned ? '' : 'opacity-50 grayscale'}`}
              >
                <div className="h-12 w-12 rounded-2xl bg-ev-500/10 flex items-center justify-center mx-auto">
                  <Icon size={28} className="text-ev-600" />
                </div>
                <p className="font-semibold text-sm mt-2">{b.name}</p>
                {b.earned && <span className="text-[10px] text-ev-600 font-bold">EARNED</span>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
