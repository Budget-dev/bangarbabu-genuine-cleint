import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Button } from '../../components/ui/Button'
import { IconBolt, IconFingerprint } from '../../components/icons'

export function SignIn() {
  const navigate = useNavigate()
  const { signIn, simulateLoading, showSnackbar } = useApp()
  const [email, setEmail] = useState('venkatesh@example.com')
  const [password, setPassword] = useState('••••••••')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await simulateLoading(1000)
    signIn()
    showSnackbar('Welcome back to TGD Charge!')
    navigate('/app/home', { replace: true })
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full page-enter px-6">
      <div className="pt-16 safe-top text-center">
        <div className="inline-flex h-16 w-16 rounded-2xl gradient-accent items-center justify-center mb-4">
          <IconBolt size={32} className="text-ev-900" />
        </div>
        <h1 className="text-2xl font-extrabold">Welcome back</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Sign in to TGD Charge</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-4 flex-1">
        <label className="block">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full h-14 px-4 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-ev-500/40"
            required
            autoComplete="email"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full h-14 px-4 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-ev-500/40"
            required
            autoComplete="current-password"
          />
        </label>
        <div className="flex justify-end">
          <Link to="/auth/forgot-password" className="text-sm font-medium text-ev-600">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" fullWidth size="lg" loading={loading}>
          Sign In
        </Button>
      </form>

      <div className="pb-8 safe-bottom space-y-4">
        <button
          type="button"
          onClick={() => navigate('/auth/biometric')}
          className="w-full h-14 rounded-2xl border border-[var(--color-border)] flex items-center justify-center gap-2 font-medium ripple-host"
        >
          <IconFingerprint size={22} className="text-ev-600" />
          Use biometrics
        </button>
        <p className="text-center text-sm text-[var(--color-text-muted)]">
          New here?{' '}
          <Link to="/auth/sign-up" className="text-ev-600 font-semibold">
            Create account
          </Link>
        </p>
      </div>
    </div>
  )
}
