import { Outlet } from 'react-router-dom'
import { Snackbar } from '../ui/Snackbar'
import { BottomNav } from './BottomNav'

export function AppShell() {
  return (
    <div className="app-frame flex flex-col">
      <Outlet />
      <BottomNav />
      <Snackbar />
    </div>
  )
}
