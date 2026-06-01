export type Category = 'men' | 'women' | 'accessories'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: Category
  sizes: string[]
  colors: string[]
  imageUrl: string
  stock: number
  featured?: boolean
}

export interface CartItem {
  productId: string
  name: string
  price: number
  imageUrl: string
  quantity: number
  size: string
  color: string
}

export interface ShippingAddress {
  fullName: string
  line1: string
  line2?: string
  city: string
  state: string
  zip: string
  country: string
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  shippingAddress: ShippingAddress
  createdAt: Date
}
