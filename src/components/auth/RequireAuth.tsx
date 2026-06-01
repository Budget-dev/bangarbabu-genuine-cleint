import { Navigate, Outlet } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export function RequireAuth() {
  const { isAuthenticated } = useApp()
  if (!isAuthenticated) return <Navigate to="/auth/sign-in" replace />
  return <Outlet />
}
