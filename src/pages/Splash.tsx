import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { IconBolt } from '../components/icons'

export function Splash() {
  const navigate = useNavigate()
  const { showSplash, onboardingDone, isAuthenticated } = useApp()

  useEffect(() => {
    if (showSplash) return
    if (!onboardingDone) navigate('/onboarding/1', { replace: true })
    else if (!isAuthenticated) navigate('/auth/sign-in', { replace: true })
    else navigate('/app/home', { replace: true })
  }, [showSplash, onboardingDone, isAuthenticated, navigate])

  return (
    <div className="app-frame gradient-hero flex flex-col items-center justify-center text-white safe-top safe-bottom">
      <div className="relative mb-8">
        <div className="h-24 w-24 rounded-3xl gradient-accent flex items-center justify-center fab-pulse">
          <IconBolt size={48} className="text-ev-900" />
        </div>
        <div className="absolute -inset-4 rounded-[2rem] border border-white/10" />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight">TGD Charge</h1>
      <p className="text-ev-300/90 text-sm mt-2 font-medium">Premium EV Charging</p>
      <div className="mt-12 flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-white/40 animate-pulse"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
