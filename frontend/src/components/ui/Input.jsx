import React, { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Search, Mail, Lock, User } from 'lucide-react'

const iconMap = {
  Search,
  Mail,
  Lock,
  User,
}

const InputComponent = forwardRef(function Input({
  label,
  error,
  success,
  hint,
  leftIcon,
  rightIcon,
  floatingLabel = false,
  className = '',
  id,
  ariaDescribedby,
  ...props
}, ref) {
  const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`

  const describedBy = [
    ariaDescribedby,
    error ? errorId : null,
    hint ? hintId : null,
  ].filter(Boolean).join(' ') || undefined

  const LeftIcon = leftIcon ? (typeof leftIcon === 'string' ? iconMap[leftIcon] : leftIcon) : null
  const RightIcon = rightIcon ? (typeof rightIcon === 'string' ? iconMap[rightIcon] : rightIcon) : null

  return (
    <div className={`w-full ${className}`}>
      {label && !floatingLabel && (
        <label htmlFor={inputId} className="block text-sm font-medium text-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <LeftIcon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
        <motion.input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`
            w-full px-4 py-2.5 rounded-xl border-2 outline-none
            transition-all duration-300 ease-out
            ${LeftIcon ? 'pl-11' : ''}
            ${RightIcon ? 'pr-11' : ''}
            ${error ? 'border-danger bg-danger/5' : success ? 'border-success bg-success/5' : 'border-gray-200 bg-white hover:border-gray-300'}
            focus:border-accent focus:ring-4 focus:ring-accent/10
            text-primary placeholder:text-gray-400
          `}
          {...props}
        />
        {RightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <RightIcon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
      </div>
      {error && (
        <motion.p
          id={errorId}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-sm text-danger"
        >
          {error}
        </motion.p>
      )}
      {success && !error && (
        <motion.p
          id={hintId}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-sm text-success"
        >
          {success}
        </motion.p>
      )}
      {hint && !error && !success && (
        <p id={hintId} className="mt-1.5 text-sm text-gray-500">
          {hint}
        </p>
      )}
    </div>
  )
})

export default InputComponent
