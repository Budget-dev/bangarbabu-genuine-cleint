import { useState } from 'react'
import { seedFirestoreProducts } from '../services/products'
import { useAuth } from '../context/AuthContext'

export function AdminSeed() {
  const { firebaseReady } = useAuth()
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSeed = async () => {
    setLoading(true)
    setStatus('')
    try {
      const count = await seedFirestoreProducts()
      setStatus(`Added ${count} products to Firestore.`)
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Seed failed.')
    } finally {
      setLoading(false)
    }
  }

  if (!firebaseReady) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-brand-600">
          Add Firebase credentials to <code className="text-sm">.env</code> before seeding.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-display text-3xl font-semibold">Seed products</h1>
      <p className="mt-4 text-sm text-brand-600">
        Uploads the default clothing catalog to your Firestore{' '}
        <code className="rounded bg-brand-100 px-1">products</code> collection. Run once
        when setting up a new Firebase project.
      </p>
      <button
        type="button"
        onClick={handleSeed}
        disabled={loading}
        className="mt-8 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {loading ? 'Seeding…' : 'Seed Firestore'}
      </button>
      {status && <p className="mt-4 text-sm">{status}</p>}
    </div>
  )
}
