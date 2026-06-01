import { Link } from 'react-router-dom'
import type { Product } from '../types'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-200/60 transition hover:shadow-md hover:ring-brand-300"
    >
      <div className="aspect-[3/4] overflow-hidden bg-brand-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-brand-500">
          {product.category}
        </p>
        <h3 className="mt-1 font-medium text-brand-900 group-hover:text-brand-600">
          {product.name}
        </h3>
        <p className="mt-2 text-lg font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  )
}
