import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore'
import { getFirestoreDb, isFirebaseReady } from '../firebase/config'
import type { CartItem, Order, ShippingAddress } from '../types'

function mapOrder(
  id: string,
  data: {
    userId: string
    items: CartItem[]
    total: number
    status: Order['status']
    shippingAddress: ShippingAddress
    createdAt: Timestamp
  },
): Order {
  return {
    id,
    userId: data.userId,
    items: data.items,
    total: data.total,
    status: data.status,
    shippingAddress: data.shippingAddress,
    createdAt: data.createdAt?.toDate?.() ?? new Date(),
  }
}

export async function createOrder(
  userId: string,
  items: CartItem[],
  total: number,
  shippingAddress: ShippingAddress,
): Promise<string> {
  if (!isFirebaseReady()) {
    const id = `local-${Date.now()}`
    const orders = JSON.parse(localStorage.getItem('threadline_orders') ?? '[]')
    orders.push({
      id,
      userId,
      items,
      total,
      status: 'pending',
      shippingAddress,
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem('threadline_orders', JSON.stringify(orders))
    return id
  }

  const ref = await addDoc(collection(getFirestoreDb(), 'orders'), {
    userId,
    items,
    total,
    status: 'pending',
    shippingAddress,
    createdAt: serverTimestamp(),
  })
  return ref.id
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  if (!isFirebaseReady()) {
    const orders: Order[] = JSON.parse(localStorage.getItem('threadline_orders') ?? '[]')
    return orders
      .filter((o) => o.userId === userId)
      .map((o) => ({ ...o, createdAt: new Date(o.createdAt) }))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  const q = query(
    collection(getFirestoreDb(), 'orders'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
  )
  const snap = await getDocs(q)
  return snap.docs.map((d) => {
    const data = d.data() as Parameters<typeof mapOrder>[1]
    return mapOrder(d.id, data)
  })
}
