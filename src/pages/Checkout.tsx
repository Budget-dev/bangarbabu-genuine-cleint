import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { createOrder } from '../services/orders'
import type { ShippingAddress } from '../types'

const SHIPPING = 8

export function Checkout() {
  const { user } = useAuth()
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const total = subtotal + SHIPPING

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!user) return
    setError('')
    setSubmitting(true)

    const form = new FormData(e.currentTarget)
    const shippingAddress: ShippingAddress = {
      fullName: String(form.get('fullName')),
      line1: String(form.get('line1')),
      line2: String(form.get('line2') || ''),
      city: String(form.get('city')),
      state: String(form.get('state')),
      zip: String(form.get('zip')),
      country: String(form.get('country')),
    }

    try {
      await createOrder(user.uid, items, total, shippingAddress)
      clearCart()
      navigate('/orders', { state: { orderPlaced: true } })
    } catch {
      setError('Could not place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <p className="text-brand-600">Nothing to checkout.</p>
        <Link to="/shop" className="mt-4 inline-block underline">
          Go to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-semibold">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-medium">Shipping address</h2>
          {[
            { name: 'fullName', label: 'Full name', required: true },
            { name: 'line1', label: 'Address line 1', required: true },
            { name: 'line2', label: 'Address line 2', required: false },
            { name: 'city', label: 'City', required: true },
            { name: 'state', label: 'State / Province', required: true },
            { name: 'zip', label: 'ZIP / Postal code', required: true },
            { name: 'country', label: 'Country', required: true },
          ].map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="text-sm font-medium">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                required={field.required}
                defaultValue={field.name === 'country' ? 'United States' : ''}
                className="mt-1 w-full rounded-lg border border-brand-200 bg-white px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-200/60">
          <h2 className="font-display text-xl font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-brand-200 pt-4 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${SHIPPING.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-full bg-brand-900 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
        </div>
      </form>
    </div>
  )
}
