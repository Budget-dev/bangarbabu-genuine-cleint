import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  loading?: boolean
  children: ReactNode
}

const variants = {
  primary: 'gradient-accent text-ev-900 font-semibold',
  secondary: 'bg-surface border border-[var(--color-border)] text-[var(--color-text)]',
  ghost: 'bg-transparent text-ev-600',
  danger: 'bg-red-500/10 text-red-600 border border-red-200',
}

const sizes = {
  xs: 'h-9 px-3.5 text-xs font-semibold rounded-xl shadow-sm shadow-ev-500/15',
  sm: 'h-10 px-4 text-sm rounded-xl',
  md: 'h-11 px-5 text-sm rounded-xl',
  lg: 'h-12 px-5 text-sm rounded-2xl',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={`ripple-host inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        children
      )}
    </button>
  )
}
