import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  addDoc,
  type DocumentData,
} from 'firebase/firestore'
import { getFirestoreDb, isFirebaseReady } from '../firebase/config'
import type { Category, Product } from '../types'
import { seedProductsWithIds } from '../data/seedProducts'

function mapProduct(id: string, data: DocumentData): Product {
  return {
    id,
    name: data.name,
    description: data.description,
    price: data.price,
    category: data.category,
    sizes: data.sizes ?? [],
    colors: data.colors ?? [],
    imageUrl: data.imageUrl,
    stock: data.stock ?? 0,
    featured: data.featured ?? false,
  }
}

export async function getProducts(category?: Category): Promise<Product[]> {
  if (!isFirebaseReady()) {
    const all = seedProductsWithIds()
    return category ? all.filter((p) => p.category === category) : all
  }

  try {
    const ref = collection(getFirestoreDb(), 'products')
    const q = category
      ? query(ref, where('category', '==', category))
      : query(ref, orderBy('name'))
    const snap = await getDocs(q)
    if (snap.empty) return seedProductsWithIds()
    const list = snap.docs.map((d) => mapProduct(d.id, d.data()))
    return list.sort((a, b) => a.name.localeCompare(b.name))
  } catch {
    return seedProductsWithIds()
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isFirebaseReady()) {
    return seedProductsWithIds().find((p) => p.id === id) ?? null
  }

  try {
    const snap = await getDoc(doc(getFirestoreDb(), 'products', id))
    if (!snap.exists()) {
      return seedProductsWithIds().find((p) => p.id === id) ?? null
    }
    return mapProduct(snap.id, snap.data())
  } catch {
    return seedProductsWithIds().find((p) => p.id === id) ?? null
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts()
  return products.filter((p) => p.featured).slice(0, 4)
}

export async function seedFirestoreProducts(): Promise<number> {
  if (!isFirebaseReady()) {
    throw new Error('Configure Firebase in .env before seeding.')
  }

  const ref = collection(getFirestoreDb(), 'products')
  let count = 0
  for (const product of seedProductsWithIds()) {
    const { id: _id, ...data } = product
    await addDoc(ref, data)
    count++
  }
  return count
}
