import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Button } from '../../components/ui/Button'
import { IconBack } from '../../components/icons'

export function SignUp() {
  const navigate = useNavigate()
  const { simulateLoading } = useApp()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await simulateLoading(800)
    navigate('/auth/otp')
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full page-enter">
      <div className="px-4 pt-4 safe-top">
        <button type="button" onClick={() => navigate(-1)} className="p-2 rounded-full bg-surface-2" aria-label="Back">
          <IconBack size={22} />
        </button>
      </div>
      <div className="px-6 flex-1">
        <h1 className="text-2xl font-extrabold mt-4">Create account</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Join the premium EV network</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {['Full name', 'Email', 'Phone', 'Password'].map((label) => (
            <label key={label} className="block">
              <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase">{label}</span>
              <input
                type={label === 'Password' ? 'password' : label === 'Email' ? 'email' : 'text'}
                className="mt-1.5 w-full h-14 px-4 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-ev-500/40"
                required
              />
            </label>
          ))}
          <Button type="submit" fullWidth size="lg" loading={loading} className="mt-6">
            Continue
          </Button>
        </form>
        <p className="text-center text-sm text-[var(--color-text-muted)] mt-6 pb-8">
          Already have an account? <Link to="/auth/sign-in" className="text-ev-600 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
