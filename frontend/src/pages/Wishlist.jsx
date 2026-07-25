import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Trash2, ShoppingCart, RefreshCw } from 'lucide-react'
import { useWishlist } from '../hooks/useWishlist'
import { useCart } from '../hooks/useCart'
import ProductCard from '../components/product/ProductCard'
import Skeleton from '../components/ui/Skeleton'
import { toast } from 'react-hot-toast'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.25 } },
}

export default function Wishlist() {
  const { items, removeItem: removeFromWishlist } = useWishlist()
  const { addItem: addToCart } = useCart()

  const handleRemove = (product) => {
    removeFromWishlist(product.id)
    toast.success('Removed from wishlist')
  }

  const handleMoveToCart = (product) => {
    addToCart(product)
    removeFromWishlist(product.id)
    toast.success('Moved to cart!')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold">My Wishlist</h1>
        {items.length > 0 && (
          <span className="text-sm text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
            {items.length} item{items.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      <AnimatePresence mode="popLayout">
        {items.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-20 card"
          >
            <div className="w-20 h-20 mx-auto bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-10 h-10 text-red-300" fill="currentColor" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8">Save items you love for later.</p>
            <Link to="/shop" className="btn btn-primary">Browse Products</Link>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence>
              {items.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  variants={card}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
                  className="relative card overflow-hidden group"
                >
                  <div className="absolute top-3 right-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg text-accent hover:bg-accent hover:text-white transition-colors"
                      title="Move to Cart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleRemove(product)}
                      className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
