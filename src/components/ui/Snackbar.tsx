import { useApp } from '../../context/AppContext'
import { IconCheck } from '../icons'

export function Snackbar() {
  const { snackbar } = useApp()
  if (!snackbar) return null

  const isError = snackbar.type === 'error'

  return (
    <div
      className="fixed bottom-24 left-4 right-4 z-[110] max-w-[398px] mx-auto flex items-center gap-3 px-4 py-3 rounded-2xl glass shadow-xl page-enter"
      role="status"
    >
      {!isError && (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ev-500/20 text-ev-600">
          <IconCheck size={18} />
        </span>
      )}
      <p className="text-sm font-medium flex-1">{snackbar.message}</p>
    </div>
  )
}
