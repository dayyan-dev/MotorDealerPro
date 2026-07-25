import React, { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

function Select({
  label,
  error,
  options = [],
  placeholder = 'Select an option',
  className = '',
  id,
  ariaDescribedby,
  ...props
}) {
  const selectId = id || `select-${Math.random().toString(36).slice(2, 9)}`
  const errorId = `${selectId}-error`
  const describedBy = [ariaDescribedby, error ? errorId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <motion.select
          id={selectId}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`
            w-full px-4 py-2.5 rounded-xl border-2 outline-none appearance-none
            transition-all duration-300 ease-out cursor-pointer
            ${error ? 'border-danger bg-danger/5' : 'border-gray-200 bg-white hover:border-gray-300'}
            focus:border-accent focus:ring-4 focus:ring-accent/10
            text-primary
          `}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </motion.select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <ChevronDown className="w-5 h-5" aria-hidden="true" />
        </div>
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
    </div>
  )
}

export default Select
