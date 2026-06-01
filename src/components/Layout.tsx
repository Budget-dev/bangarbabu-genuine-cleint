import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export function Layout() {
  const { user, logOut, firebaseReady } = useAuth()
  const { itemCount } = useCart()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-brand-200/80 bg-brand-50/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            Threadline
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium sm:flex">
            <Link to="/shop" className="hover:text-brand-600 transition-colors">
              Shop
            </Link>
            <Link to="/shop?category=men" className="hover:text-brand-600 transition-colors">
              Men
            </Link>
            <Link to="/shop?category=women" className="hover:text-brand-600 transition-colors">
              Women
            </Link>
            <Link
              to="/shop?category=accessories"
              className="hover:text-brand-600 transition-colors"
            >
              Accessories
            </Link>
          </nav>

          <div className="flex items-center gap-4 text-sm">
            {!firebaseReady && (
              <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800 lg:inline">
                Demo mode
              </span>
            )}
            {user ? (
              <>
                <Link to="/orders" className="hover:text-brand-600 transition-colors">
                  Orders
                </Link>
                <button
                  type="button"
                  onClick={() => logOut()}
                  className="hover:text-brand-600 transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link to="/login" className="hover:text-brand-600 transition-colors">
                Sign in
              </Link>
            )}
            <Link
              to="/cart"
              className="relative flex items-center gap-1 rounded-full bg-brand-900 px-4 py-2 text-brand-50 hover:bg-brand-700 transition-colors"
            >
              Cart
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-brand-200 bg-brand-100/50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl font-semibold">Threadline</p>
            <p className="text-sm text-brand-600">
              Thoughtfully made clothing. Firebase-powered storefront.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
