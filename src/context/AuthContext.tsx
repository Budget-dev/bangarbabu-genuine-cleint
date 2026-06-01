import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { getFirebaseAuth, isFirebaseReady } from '../firebase/config'

interface AuthContextValue {
  user: User | null
  loading: boolean
  firebaseReady: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, displayName: string) => Promise<void>
  logOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

const DEMO_USER_KEY = 'threadline_demo_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isFirebaseReady()) {
      const stored = localStorage.getItem(DEMO_USER_KEY)
      if (stored) {
        setUser(JSON.parse(stored) as User)
      }
      setLoading(false)
      return
    }

    return onAuthStateChanged(getFirebaseAuth(), (u) => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  const signIn = async (email: string, password: string) => {
    if (!isFirebaseReady()) {
      const demoUser = {
        uid: 'demo-user',
        email,
        displayName: email.split('@')[0],
      } as User
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser))
      setUser(demoUser)
      return
    }
    await signInWithEmailAndPassword(getFirebaseAuth(), email, password)
  }

  const signUp = async (email: string, password: string, displayName: string) => {
    if (!isFirebaseReady()) {
      const demoUser = {
        uid: `demo-${Date.now()}`,
        email,
        displayName,
      } as User
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser))
      setUser(demoUser)
      return
    }
    const cred = await createUserWithEmailAndPassword(getFirebaseAuth(), email, password)
    await updateProfile(cred.user, { displayName })
  }

  const logOut = async () => {
    if (!isFirebaseReady()) {
      localStorage.removeItem(DEMO_USER_KEY)
      setUser(null)
      return
    }
    await signOut(getFirebaseAuth())
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        firebaseReady: isFirebaseReady(),
        signIn,
        signUp,
        logOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
