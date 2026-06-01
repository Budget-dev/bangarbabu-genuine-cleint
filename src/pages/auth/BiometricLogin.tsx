import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { IconFingerprint } from '../../components/icons'

export function BiometricLogin() {
  const navigate = useNavigate()
  const { signIn, showSnackbar } = useApp()

  const authenticate = () => {
    setTimeout(() => {
      signIn()
      showSnackbar('Biometric authentication successful')
      navigate('/app/home', { replace: true })
    }, 1500)
  }

  return (
    <div className="flex flex-col h-full items-center justify-center page-enter px-6">
      <button
        type="button"
        onClick={authenticate}
        className="h-32 w-32 rounded-full gradient-accent flex items-center justify-center fab-pulse ripple-host"
        aria-label="Authenticate with fingerprint"
      >
        <IconFingerprint size={64} className="text-ev-900" />
      </button>
      <h2 className="text-xl font-bold mt-8">Touch to unlock</h2>
      <p className="text-sm text-[var(--color-text-muted)] mt-2 text-center">Use fingerprint or face ID to sign in securely</p>
      <button type="button" onClick={() => navigate('/auth/sign-in')} className="mt-12 text-sm text-ev-600 font-medium">
        Use password instead
      </button>
    </div>
  )
}
