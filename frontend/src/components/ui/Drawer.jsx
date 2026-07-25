import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const positionClasses = {
  right: 'inset-y-0 right-0',
  left: 'inset-y-0 left-0',
  bottom: 'inset-x-0 bottom-0',
}

const slideVariants = {
  right: { x: '100%', opacity: 0 },
  left: { x: '-100%', opacity: 0 },
  bottom: { y: '100%', opacity: 0 },
}

const slideAnimate = {
  right: { x: 0, opacity: 1 },
  left: { x: 0, opacity: 1 },
  bottom: { y: 0, opacity: 1 },
}

function Drawer({
  isOpen,
  onClose,
  children,
  position = 'right',
  closeOnBackdrop = true,
  showCloseButton = true,
  ariaLabel,
  className = '',
  title,
  ...props
}) {
  const drawerRef = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShow(true)
    } else {
      const timer = setTimeout(() => setShow(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || !show) return

    const drawer = drawerRef.current
    if (drawer) {
      const focusable = drawer.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      if (first) first.focus()
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, show, onClose])

  const handleBackdropClick = (e) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose?.()
    }
  }

  if (!show) return null

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex"
      onClick={handleBackdropClick}
      initial={{ opacity: 0 }}
      animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <motion.div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel || title || 'Drawer'}
        initial={slideVariants[position]}
        animate={isOpen ? slideAnimate[position] : slideVariants[position]}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={`
          relative bg-white shadow-2xl flex flex-col
          ${position === 'bottom' ? 'w-full h-[80vh] rounded-t-2xl' : 'w-[400px] max-w-[85vw] h-full rounded-l-2xl'}
          ${positionClasses[position]}
          ${className}
        `}
        {...props}
      >
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            {title && <h2 className="text-xl font-display font-bold text-primary">{title}</h2>}
            {showCloseButton && (
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-300"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </motion.div>
    </motion.div>,
    document.body
  )
}

export default Drawer
