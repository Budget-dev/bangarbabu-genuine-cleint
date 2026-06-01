import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById } from '../services/products'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  useEffect(() => {
    if (!id) return
    getProductById(id)
      .then((p) => {
        setProduct(p)
        if (p) {
          setSize(p.sizes[0] ?? '')
          setColor(p.colors[0] ?? '')
        }
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleAdd = () => {
    if (!product || !size || !color) return
    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        size,
        color,
      },
      quantity,
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="aspect-[3/4] animate-pulse rounded-2xl bg-brand-200" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-brand-200" />
            <div className="h-4 w-full animate-pulse rounded bg-brand-200" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <p className="text-brand-600">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-brand-700 underline">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-brand-100">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="aspect-[3/4] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-brand-500">
            {product.category}
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold">${product.price.toFixed(2)}</p>
          <p className="mt-6 leading-relaxed text-brand-600">{product.description}</p>

          <div className="mt-8">
            <label className="text-sm font-medium">Size</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[3rem] rounded-lg border px-3 py-2 text-sm transition ${
                    size === s
                      ? 'border-brand-900 bg-brand-900 text-white'
                      : 'border-brand-200 hover:border-brand-500'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="text-sm font-medium">Color</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`rounded-lg border px-4 py-2 text-sm transition ${
                    color === c
                      ? 'border-brand-900 bg-brand-900 text-white'
                      : 'border-brand-200 hover:border-brand-500'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="text-sm font-medium">Quantity</label>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-10 w-10 rounded-lg border border-brand-200 text-lg"
              >
                −
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="h-10 w-10 rounded-lg border border-brand-200 text-lg"
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock < 1}
            className="mt-10 w-full rounded-full bg-brand-900 py-4 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
          >
            {added ? 'Added to cart ✓' : 'Add to cart'}
          </button>

          <p className="mt-4 text-sm text-brand-500">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        </div>
      </div>
    </div>
  )
}
