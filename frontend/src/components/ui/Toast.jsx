import React, { createContext, useContext, useState, useCallback, useRef, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react'

const ToastContext = createContext(null)

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
  warning: AlertTriangle,
}

const colors = {
  success: 'border-success bg-success/5 text-success',
  error: 'border-danger bg-danger/5 text-danger',
  info: 'border-accent bg-accent/5 text-accent',
  warning: 'border-warning bg-warning/5 text-warning',
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, variant = 'info', options = {}) => {
    const id = Date.now() + Math.random()
    const toast = { id, message, variant, duration: options.duration ?? 4000, ...options }
    setToasts((prev) => [...prev, toast])
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const api = useMemo(() => ({
    success: (msg, opts) => addToast(msg, 'success', opts),
    error: (msg, opts) => addToast(msg, 'error', opts),
    info: (msg, opts) => addToast(msg, 'info', opts),
    warning: (msg, opts) => addToast(msg, 'warning', opts),
    dismiss: removeToast,
  }), [addToast, removeToast])

  return (
    <ToastContext.Provider value={api}>
      {children}
    </ToastContext.Provider>
  )
}

function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

function ToastItem({ toast, onDismiss }) {
  const Icon = icons[toast.variant] || Info
  const [progress, setProgress] = useState(0)
  const startTime = useRef(Date.now())

  useEffect(() => {
    if (!toast.duration) return
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime.current
      setProgress(Math.min((elapsed / toast.duration) * 100, 100))
    }, 50)
    return () => clearInterval(interval)
  }, [toast.duration])

  return (
    <div className={`relative rounded-xl border shadow-lg p-4 pl-10 pr-10 ${colors[toast.variant]}`}>
      <div className="absolute left-3 top-3.5">
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-sm font-medium text-primary leading-snug">
        {toast.message}
      </div>
      {toast.duration && (
        <div
          className="absolute bottom-0 left-0 h-1 bg-current opacity-20 rounded-b-xl transition-all"
          style={{ width: `${100 - progress}%` }}
        />
      )}
      <button
        onClick={() => onDismiss(toast.id)}
        className="absolute right-2 top-2.5 p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-black/5 transition-colors duration-300"
        aria-label="Dismiss toast"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

export { ToastProvider, useToast, ToastItem }
export default ToastProvider
