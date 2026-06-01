import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Button } from '../../components/ui/Button'
import { IconBolt, IconLeaf, IconMapPin, IconShield } from '../../components/icons'

const slides = [
  {
    step: '1',
    icon: IconBolt,
    title: 'Charge smarter',
    desc: 'Book fast, reliable slots at premium stations across India. Real-time availability at your fingertips.',
    accent: 'from-ev-500/20 to-transparent',
  },
  {
    step: '2',
    icon: IconMapPin,
    title: 'Discover anywhere',
    desc: 'Smart search, filters, and maps help you find the perfect charger — highway, mall, or home.',
    accent: 'from-electric/20 to-transparent',
  },
  {
    step: '3',
    icon: IconLeaf,
    title: 'Drive the future',
    desc: 'Track CO₂ saved, earn Green Miles, and join a community building a sustainable tomorrow.',
    accent: 'from-emerald/20 to-transparent',
  },
]

export function Onboarding() {
  const { step } = useParams()
  const navigate = useNavigate()
  const { completeOnboarding } = useApp()
  const idx = Math.min(Math.max(parseInt(step ?? '1', 10) - 1, 0), 2)
  const slide = slides[idx]
  const Icon = slide.icon

  const next = () => {
    if (idx < 2) navigate(`/onboarding/${idx + 2}`)
    else {
      completeOnboarding()
      navigate('/auth/sign-in', { replace: true })
    }
  }

  const skip = () => {
    completeOnboarding()
    navigate('/auth/sign-in', { replace: true })
  }

  return (
    <div className="flex flex-col h-full page-enter">
      <div className="flex justify-between items-center px-6 pt-12 safe-top">
        <span className="text-xs font-semibold text-[var(--color-text-muted)]">
          {idx + 1} / 3
        </span>
        <button type="button" onClick={skip} className="text-sm font-medium text-ev-600">
          Skip
        </button>
      </div>

      <div className={`flex-1 flex flex-col items-center justify-center px-8 bg-gradient-to-b ${slide.accent}`}>
        <div className="h-28 w-28 rounded-[2rem] gradient-accent flex items-center justify-center mb-10 shadow-2xl shadow-ev-500/20">
          <Icon size={52} className="text-ev-900" />
        </div>
        <h2 className="text-2xl font-extrabold text-center tracking-tight">{slide.title}</h2>
        <p className="text-[var(--color-text-muted)] text-center mt-4 leading-relaxed max-w-sm">{slide.desc}</p>
      </div>

      <div className="px-6 pb-12 safe-bottom space-y-4">
        <div className="flex justify-center gap-2 mb-2">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-8 bg-ev-500' : 'w-1.5 bg-[var(--color-surface-3)]'}`}
            />
          ))}
        </div>
        <Button fullWidth size="lg" onClick={next}>
          {idx < 2 ? 'Continue' : 'Get Started'}
        </Button>
        {idx === 2 && (
          <p className="text-center text-xs text-[var(--color-text-muted)] flex items-center justify-center gap-1">
            <IconShield size={14} /> Bank-grade secure payments
          </p>
        )}
      </div>
    </div>
  )
}
