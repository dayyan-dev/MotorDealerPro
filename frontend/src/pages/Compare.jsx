import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, ShoppingCart, Trash2 } from 'lucide-react'
import { useCompare } from '../hooks/useCompare'
import { formatPrice } from '../utils/formatters'
import ProductCard from '../components/product/ProductCard'
import Button from '../components/ui/Button'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
}

function SpecRowMobile({ label, items }) {
  return (
    <div className="py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
      <p className="text-sm font-semibold text-gray-500 mb-2">{label}</p>
      <div className="space-y-3">
        {items.map((val, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span className="font-medium">{val || '-'}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Compare() {
  const { items, removeItem, clearCompare } = useCompare()

  const handleRemove = (id) => {
    removeItem(id)
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-12"
        >
          <div className="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 002 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No products to compare</h2>
          <p className="text-gray-500 mb-8">Add products to compare them.</p>
          <Link to="/shop" className="btn btn-primary">Browse Products</Link>
        </motion.div>
      </div>
    )
  }

  const specs = [
    { label: 'Image', values: items.map((p) => p.images?.[0]?.image || p.image || '/placeholder-product.jpg') },
    { label: 'Name', values: items.map((p) => p.name) },
    { label: 'Price', values: items.map((p) => formatPrice(p.price)) },
    { label: 'Original Price', values: items.map((p) => p.compare_price && p.compare_price > p.price ? formatPrice(p.compare_price) : '-') },
    { label: 'Brand', values: items.map((p) => p.brand?.name || '-') },
    { label: 'Category', values: items.map((p) => p.category?.name || '-') },
    { label: 'SKU', values: items.map((p) => p.sku || '-') },
    { label: 'Stock', values: items.map((p) => p.stock_quantity > 0 ? `${p.stock_quantity} units` : 'Out of Stock') },
    {
      label: 'Rating',
      values: items.map((p) => {
        const r = p.rating || 0
        return `${r} / 5 (${p.reviews_count || 0} reviews)`
      }),
    },
    { label: 'Description', values: items.map((p) => p.short_description ? (p.short_description.length > 120 ? p.short_description.slice(0, 120) + '...' : p.short_description) : '-') },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold">Compare Products</h1>
        <button
          onClick={() => { clearCompare(); }}
          className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
        >
          <Trash2 className="w-4 h-4" /> Clear All
        </button>
      </div>

      <motion.div
        className="overflow-x-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <table className="w-full border-collapse hidden md:table">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-4 px-4 w-40 font-semibold">Feature</th>
              {items.map((product) => (
                <th key={product.id} className="text-center py-4 px-4 min-w-[240px]">
                  <div className="relative inline-block">
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="absolute -top-2 -right-2 p-1 bg-gray-200 dark:bg-gray-700 rounded-full text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors z-10"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="w-24 h-24 mx-auto mb-3 rounded-xl overflow-hidden bg-gray-100">
                      <img
                        src={product.images?.[0]?.image || product.image || '/placeholder-product.jpg'}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <Link to={`/product/${product.id}`} className="text-sm font-semibold text-accent hover:underline line-clamp-2">
                      {product.name}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <motion.tbody variants={containerVariants}>
            {specs.map((row) => (
              <motion.tr key={row.label} variants={itemVariants} className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">{row.label}</td>
                {row.values.map((val, idx) => (
                  <td key={idx} className="py-4 px-4 text-sm text-center">{val}</td>
                ))}
              </motion.tr>
            ))}
          </motion.tbody>
          <tfoot>
            <tr>
              <td className="py-4 px-4 font-semibold">Actions</td>
              {items.map((p) => (
                <td key={p.id} className="py-4 px-4 text-center">
                  <Link to={`/product/${p.id}`} className="btn btn-primary btn-sm">Add to Cart</Link>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </motion.div>

      <div className="md:hidden space-y-4">
        <AnimatePresence>
          {items.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="card overflow-hidden relative"
            >
              <button
                onClick={() => handleRemove(product.id)}
                className="absolute top-3 right-3 z-10 p-2 bg-gray-200 dark:bg-gray-700 rounded-full text-gray-500 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="p-4 space-y-3">
                <ProductCard product={product} />
              </div>
              <div className="border-t px-4 py-3 space-y-2">
                {specs.slice(1).map((row) => {
                  const idx = items.findIndex((p) => p.id === product.id)
                  const val = row.values[idx] || '-'
                  return (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-gray-500">{row.label}</span>
                      <span className="font-medium">{val}</span>
                    </div>
                  )
                })}
                <Link to={`/product/${product.id}`} className="block w-full btn btn-primary btn-sm text-center mt-2">
                  Add to Cart
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
