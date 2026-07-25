import React from 'react'
import { motion } from 'framer-motion'
import { PackageOpen, SearchX, ShoppingCart, Inbox, FileX2 } from 'lucide-react'

const presets = {
  emptyCart: { icon: ShoppingCart, title: 'Your cart is empty', description: 'Looks like you have not added anything to your cart yet.' },
  noResults: { icon: SearchX, title: 'No results found', description: 'We could not find anything matching your search.' },
  noProducts: { icon: PackageOpen, title: 'No products yet', description: 'This category is empty. Check back soon.' },
  noInbox: { icon: Inbox, title: 'Inbox empty', description: 'You have no new messages.' },
  error: { icon: FileX2, title: 'Something went wrong', description: 'An unexpected error occurred. Please try again.' },
}

function EmptyState({
  icon,
  title,
  description,
  action,
  actionLabel = 'Get Started',
  preset,
  className = '',
  ...props
}) {
  const presetData = preset ? presets[preset] : null
  const Icon = icon || presetData?.icon || PackageOpen
  const displayTitle = title || presetData?.title || 'Nothing here'
  const displayDescription = description || presetData?.description || ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`
        flex flex-col items-center justify-center text-center p-8 py-16
        ${className}
      `}
      {...props}
    >
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-6 text-gray-400">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-display font-bold text-primary mb-2">{displayTitle}</h3>
      <p className="text-gray-500 mb-6 max-w-sm">{displayDescription}</p>
      {action && typeof action === 'function' ? action() : action}
      {!action && actionLabel && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2.5 bg-primary text-white rounded-xl font-medium shadow-lg shadow-primary/20"
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  )
}

export default EmptyState
