import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getUserOrders } from '../services/orders'
import type { Order } from '../types'

export function Orders() {
  const { user } = useAuth()
  const location = useLocation()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const orderPlaced = (location.state as { orderPlaced?: boolean })?.orderPlaced

  useEffect(() => {
    if (!user) return
    getUserOrders(user.uid)
      .then(setOrders)
      .finally(() => setLoading(false))
  }, [user])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-semibold">Your orders</h1>

      {orderPlaced && (
        <div className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800 ring-1 ring-green-200">
          Order placed successfully. Thank you for shopping with Threadline!
        </div>
      )}

      {loading ? (
        <div className="mt-10 h-32 animate-pulse rounded-2xl bg-brand-200" />
      ) : orders.length === 0 ? (
        <p className="mt-10 text-brand-600">You have no orders yet.</p>
      ) : (
        <div className="mt-10 space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-200/60"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-brand-500">
                    {new Date(order.createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="mt-1 font-medium">Order #{order.id.slice(0, 8)}</p>
                </div>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium capitalize">
                  {order.status}
                </span>
              </div>
              <ul className="mt-4 space-y-1 text-sm text-brand-600">
                {order.items.map((item) => (
                  <li key={`${item.productId}-${item.size}-${item.color}`}>
                    {item.name} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-semibold">Total: ${order.total.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
