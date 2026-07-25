import React from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

const variantClasses = {
  primary: 'bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30',
  secondary: 'bg-accent text-white shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30',
  outline: 'border-2 border-primary text-primary bg-transparent hover:bg-primary/5',
  ghost: 'text-primary hover:bg-primary/5',
  danger: 'bg-danger text-white shadow-lg shadow-danger/20 hover:bg-danger/90',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  ariaLabel,
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <motion.button
      whileHover={isDisabled ? undefined : { scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        transition-colors duration-300 ease-out
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent/50
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
      {!loading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
      {children}
      {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </motion.button>
  )
}

export default Button
