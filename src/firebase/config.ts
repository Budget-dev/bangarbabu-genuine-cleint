import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth as createAuth, type Auth } from 'firebase/auth'
import { getFirestore as createFirestore, type Firestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

function hasEnvConfig(): boolean {
  return Object.values(firebaseConfig).every(
    (v) => typeof v === 'string' && v.length > 0 && !String(v).includes('your_'),
  )
}

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let initAttempted = false
let initSucceeded = false

function initFirebase(): boolean {
  if (initAttempted) return initSucceeded
  initAttempted = true

  if (!hasEnvConfig()) {
    return false
  }

  try {
    app = initializeApp(firebaseConfig)
    auth = createAuth(app)
    db = createFirestore(app)
    initSucceeded = true
    return true
  } catch (err) {
    console.warn('Firebase init failed — running in demo mode.', err)
    return false
  }
}

/** True only after Firebase initialized successfully (valid .env). */
export function isFirebaseReady(): boolean {
  return initFirebase()
}

export function getFirebaseAuth(): Auth {
  if (!initFirebase() || !auth) {
    throw new Error('Firebase is not configured')
  }
  return auth
}

export function getFirestoreDb(): Firestore {
  if (!initFirebase() || !db) {
    throw new Error('Firebase is not configured')
  }
  return db
}
