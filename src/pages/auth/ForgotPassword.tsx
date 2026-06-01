import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { TopBar } from '../../components/layout/TopBar'
import { useApp } from '../../context/AppContext'

export function ForgotPassword() {
  const navigate = useNavigate()
  const { simulateLoading, showSnackbar } = useApp()
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await simulateLoading(700)
    showSnackbar('OTP sent to your email')
    navigate('/auth/otp')
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full page-enter">
      <TopBar title="Reset password" back />
      <form onSubmit={submit} className="px-6 mt-8 space-y-4">
        <p className="text-sm text-[var(--color-text-muted)]">Enter your email and we&apos;ll send a verification code.</p>
        <input
          type="email"
          placeholder="Email address"
          className="w-full h-14 px-4 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)]"
          required
        />
        <Button type="submit" fullWidth loading={loading}>
          Send code
        </Button>
      </form>
    </div>
  )
}
