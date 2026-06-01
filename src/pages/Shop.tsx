import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { getProducts } from '../services/products'
import type { Category, Product } from '../types'

const CATEGORIES: { value: Category | ''; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'accessories', label: 'Accessories' },
]

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = (searchParams.get('category') as Category) || ''
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getProducts(category || undefined)
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [category])

  const setCategory = (value: Category | '') => {
    if (value) setSearchParams({ category: value })
    else setSearchParams({})
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-semibold">Shop</h1>
      <p className="mt-2 text-brand-600">Browse our full clothing collection</p>

      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.value || 'all'}
            type="button"
            onClick={() => setCategory(c.value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === c.value
                ? 'bg-brand-900 text-brand-50'
                : 'bg-white text-brand-700 ring-1 ring-brand-200 hover:ring-brand-400'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="aspect-[3/4] animate-pulse rounded-2xl bg-brand-200" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="mt-16 text-center text-brand-600">No products in this category.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
