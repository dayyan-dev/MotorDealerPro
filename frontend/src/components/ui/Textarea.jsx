import React from 'react'
import { motion } from 'framer-motion'

const resizeClasses = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
}

function Textarea({
  label,
  error,
  hint,
  value,
  onChange,
  maxLength,
  resize = 'vertical',
  className = '',
  id,
  ariaDescribedby,
  ...props
}) {
  const textareaId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`
  const errorId = `${textareaId}-error`
  const hintId = `${textareaId}-hint`
  const currentLength = typeof value === 'string' ? value.length : 0

  const describedBy = [ariaDescribedby, error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-primary mb-1.5">
          {label}
        </label>
      )}
      <motion.textarea
        id={textareaId}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        whileFocus={{ scale: 1.01 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={`
          w-full px-4 py-2.5 rounded-xl border-2 outline-none
          transition-all duration-300 ease-out
          ${resizeClasses[resize]}
          ${error ? 'border-danger bg-danger/5' : 'border-gray-200 bg-white hover:border-gray-300'}
          focus:border-accent focus:ring-4 focus:ring-accent/10
          text-primary placeholder:text-gray-400
        `}
        {...props}
      />
      <div className="flex items-center justify-between mt-1.5">
        <div>
          {error && (
            <motion.p
              id={errorId}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-danger"
            >
              {error}
            </motion.p>
          )}
          {hint && !error && (
            <p id={hintId} className="text-sm text-gray-500">
              {hint}
            </p>
          )}
        </div>
        {maxLength && (
          <span className="text-xs text-gray-400" aria-live="polite">
            {currentLength}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
}

export default Textarea
