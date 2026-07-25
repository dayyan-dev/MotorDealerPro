import React from 'react'
import { motion } from 'framer-motion'


const variantClasses = {
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  info: 'bg-accent/10 text-accent border-accent/20',
  primary: 'bg-primary/10 text-primary border-primary/20',
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
}

function Badge({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  animate = true,
  className = '',
  ...props
}) {
  const content = (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium border
        transition-colors duration-300 ease-out
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  )

  if (!animate) return content

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {content}
    </motion.span>
  )
}

export default Badge
