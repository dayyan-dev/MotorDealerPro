import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'

function ErrorState({
  title = 'Something went wrong',
  message = 'We encountered an unexpected error. Please try again.',
  onRetry,
  retryLabel = 'Try Again',
  className = '',
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`
        flex flex-col items-center justify-center text-center p-8 py-16
        ${className}
      `}
      {...props}
    >
      <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center mb-6 text-danger">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-display font-bold text-primary mb-2">{title}</h3>
      <p className="text-gray-500 mb-6 max-w-sm">{message}</p>
      {onRetry && (
        <motion.button
          onClick={onRetry}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-danger text-white rounded-xl font-medium shadow-lg shadow-danger/20"
        >
          <RefreshCw className="w-4 h-4" />
          {retryLabel}
        </motion.button>
      )}
    </motion.div>
  )
}

export default ErrorState
