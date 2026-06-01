import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { getFeaturedProducts } from '../services/products'
import type { Product } from '../types'

export function Home() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFeaturedProducts()
      .then(setFeatured)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-900 text-brand-50">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-200">
            New season
          </p>
          <h1 className="font-display mt-4 max-w-xl text-5xl font-semibold leading-tight sm:text-6xl">
            Clothing made for everyday elegance
          </h1>
          <p className="mt-6 max-w-md text-lg text-brand-200">
            Discover curated essentials for men, women, and accessories — backed by
            Firebase for a seamless shopping experience.
          </p>
          <Link
            to="/shop"
            className="mt-10 inline-block rounded-full bg-brand-50 px-8 py-3 text-sm font-semibold text-brand-900 hover:bg-white transition-colors"
          >
            Shop collection
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold">Featured</h2>
            <p className="mt-2 text-brand-600">Handpicked pieces this week</p>
          </div>
          <Link to="/shop" className="text-sm font-medium text-brand-600 hover:text-brand-900">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-[3/4] animate-pulse rounded-2xl bg-brand-200" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-brand-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3 sm:px-6">
          {[
            { title: 'Quality fabrics', desc: 'Natural fibers and responsible sourcing.' },
            { title: 'Free returns', desc: '30-day returns on unworn items.' },
            { title: 'Secure checkout', desc: 'Orders stored safely in Firebase.' },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-brand-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
