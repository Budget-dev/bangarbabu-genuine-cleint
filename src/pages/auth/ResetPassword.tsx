import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { TopBar } from '../../components/layout/TopBar'
import { useApp } from '../../context/AppContext'

export function ResetPassword() {
  const navigate = useNavigate()
  const { simulateLoading, showSnackbar } = useApp()
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await simulateLoading(700)
    showSnackbar('Password updated successfully')
    navigate('/auth/sign-in', { replace: true })
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full page-enter">
      <TopBar title="New password" back />
      <form onSubmit={submit} className="px-6 mt-8 space-y-4">
        <input type="password" placeholder="New password" className="w-full h-14 px-4 rounded-2xl bg-surface-2 border border-[var(--color-border)]" required />
        <input type="password" placeholder="Confirm password" className="w-full h-14 px-4 rounded-2xl bg-surface-2 border border-[var(--color-border)]" required />
        <Button type="submit" fullWidth loading={loading}>
          Update password
        </Button>
      </form>
    </div>
  )
}
