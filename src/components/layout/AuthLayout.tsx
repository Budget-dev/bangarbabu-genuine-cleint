import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="app-frame flex flex-col gradient-mesh">
      <Outlet />
    </div>
  )
}
