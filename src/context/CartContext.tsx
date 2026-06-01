import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CartItem } from '../types'

interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  removeItem: (productId: string, size: string, color: string) => void
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number,
  ) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const CART_KEY = 'threadline_cart'

function itemKey(productId: string, size: string, color: string) {
  return `${productId}|${size}|${color}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) ?? '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems((prev) => {
      const key = itemKey(item.productId, item.size, item.color)
      const existing = prev.find(
        (i) => itemKey(i.productId, i.size, i.color) === key,
      )
      if (existing) {
        return prev.map((i) =>
          itemKey(i.productId, i.size, i.color) === key
            ? { ...i, quantity: i.quantity + quantity }
            : i,
        )
      }
      return [...prev, { ...item, quantity }]
    })
  }

  const removeItem = (productId: string, size: string, color: string) => {
    const key = itemKey(productId, size, color)
    setItems((prev) =>
      prev.filter((i) => itemKey(i.productId, i.size, i.color) !== key),
    )
  }

  const updateQuantity = (
    productId: string,
    size: string,
    color: string,
    quantity: number,
  ) => {
    if (quantity < 1) {
      removeItem(productId, size, color)
      return
    }
    const key = itemKey(productId, size, color)
    setItems((prev) =>
      prev.map((i) =>
        itemKey(i.productId, i.size, i.color) === key ? { ...i, quantity } : i,
      ),
    )
  }

  const clearCart = () => setItems([])

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  )

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  )

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
