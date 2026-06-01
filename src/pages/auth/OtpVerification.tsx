import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { TopBar } from '../../components/layout/TopBar'
import { useApp } from '../../context/AppContext'

export function OtpVerification() {
  const navigate = useNavigate()
  const { signIn, simulateLoading, showSnackbar } = useApp()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)

  const handleChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return
    const next = [...otp]
    next[i] = v
    setOtp(next)
    if (v && i < 5) document.getElementById(`otp-${i + 1}`)?.focus()
  }

  const verify = async () => {
    if (otp.some((d) => !d)) return
    setLoading(true)
    await simulateLoading(900)
    signIn()
    showSnackbar('Account verified successfully')
    navigate('/app/home', { replace: true })
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full page-enter">
      <TopBar title="Verify OTP" back />
      <div className="px-6 mt-8">
        <p className="text-sm text-[var(--color-text-muted)]">Enter the 6-digit code sent to your phone.</p>
        <div className="flex gap-2 mt-6 justify-between">
          {otp.map((d, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="tel"
              maxLength={1}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              className="w-12 h-14 text-center text-xl font-bold rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] focus:ring-2 focus:ring-ev-500/40 focus:outline-none"
              inputMode="numeric"
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>
        <Button fullWidth className="mt-8" loading={loading} onClick={verify}>
          Verify
        </Button>
        <button type="button" className="w-full mt-4 text-sm text-ev-600 font-medium">
          Resend code in 0:42
        </button>
      </div>
    </div>
  )
}
