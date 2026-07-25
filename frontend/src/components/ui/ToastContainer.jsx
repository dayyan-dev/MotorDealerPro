import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToast, ToastItem } from './Toast.jsx'

function ToastContainer() {
  const { toasts, dismiss } = useToast()
  return (
    <div
      className="fixed top-4 right-4 z-[100] flex flex-col gap-3 w-80 pointer-events-none"
      role="region"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="pointer-events-auto"
          >
            <ToastItem toast={toast} onDismiss={dismiss} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default ToastContainer
