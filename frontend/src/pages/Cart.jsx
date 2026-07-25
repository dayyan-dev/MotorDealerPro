import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, Tag, ShoppingBag, ChevronRight, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatters'
import Button from '../components/ui/Button'

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 50, transition: { duration: 0.2 } },
}

export default function Cart() {
  const navigate = useNavigate()
  const { items, updateQuantity, removeItem, clearCart } = useCart()
  const [coupon, setCoupon] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [couponError, setCouponError] = useState('')

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])
  const shipping = useMemo(() => (subtotal > 100 ? 0 : 9.99), [subtotal])
  const tax = useMemo(() => subtotal * 0.1, [subtotal])
  const total = useMemo(() => subtotal + tax + shipping, [subtotal, tax, shipping])

  const handleClear = () => {
    clearCart()
    toast.success('Cart cleared')
  }

  const handleApplyCoupon = async (e) => {
    e.preventDefault()
    if (!coupon.trim()) {
      setCouponError('Please enter a coupon code')
      return
    }
    setCouponLoading(true)
    setCouponError('')
    await new Promise((resolve) => setTimeout(resolve, 800))
    setCouponLoading(false)
    toast.success('Coupon applied!')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-50 mb-6">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </motion.div>
        <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn btn-primary inline-flex items-center gap-2">
          Start Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold text-gray-900 tracking-tight">Shopping Cart ({items.length})</h1>
        <button onClick={() => { if (window.confirm('Are you sure you want to clear your cart?')) handleClear() }} className="text-sm text-rose-600 hover:text-rose-700 font-medium">
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="hidden md:block bg-white rounded-3xl border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-100">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    variants={itemVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="px-6 py-5"
                  >
                    <div className="flex items-center gap-6">
                      <Link to={`/product/${item.id}`}>
                        <img
                          src={item.image || '/placeholder-product.jpg'}
                          alt={item.name}
                          loading="lazy"
                          className="w-24 h-24 object-cover rounded-2xl"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${item.id}`} className="font-semibold text-gray-900 hover:text-gray-600 transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        {item.variant && <p className="text-xs text-gray-500 mt-1">{item.variant}</p>}
                        <p className="text-sm text-gray-500 mt-1">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-gray-50 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </motion.button>
                        <motion.span
                          key={item.quantity}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="px-4 text-sm font-medium min-w-[40px] text-center"
                        >
                          {item.quantity}
                        </motion.span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-gray-50 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </motion.button>
                      </div>
                      <div className="text-right w-24">
                        <p className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="md:hidden space-y-3">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="bg-white rounded-3xl p-4 border border-gray-100"
                >
                  <div className="flex gap-4">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image || '/placeholder-product.jpg'}
                        alt={item.name}
                        loading="lazy"
                        className="w-24 h-24 object-cover rounded-2xl"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.id}`} className="font-semibold text-gray-900 hover:text-gray-600 transition-colors line-clamp-1">
                        {item.name}
                      </Link>
                      {item.variant && <p className="text-xs text-gray-500 mt-1">{item.variant}</p>}
                      <p className="text-sm text-gray-500 mt-1">{formatPrice(item.price)}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-2 hover:bg-gray-50 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </motion.button>
                          <motion.span
                            key={item.quantity}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="px-3 text-sm font-medium min-w-[32px] text-center"
                          >
                            {item.quantity}
                          </motion.span>
                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-2 hover:bg-gray-50 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </motion.button>
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-6 sm:p-8 sticky top-24 space-y-5 border border-gray-100">
            <h3 className="font-semibold text-xl text-gray-900">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span className="font-medium text-gray-900">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? <span className="text-emerald-600 font-semibold">Free</span> : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between"><span className="text-gray-600">Tax (10%)</span><span className="font-medium text-gray-900">{formatPrice(tax)}</span></div>
              <div className="border-t border-gray-100 pt-3 flex justify-between text-lg font-bold"><span className="text-gray-900">Estimated Total</span><span className="text-gray-900">{formatPrice(total)}</span></div>
            </div>
            {subtotal < 100 && (
              <p className="text-xs text-gray-500">Add {formatPrice(100 - subtotal)} more for free shipping!</p>
            )}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => { setCoupon(e.target.value); setCouponError('') }}
                    placeholder="Coupon code"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-gray-900 focus:outline-none text-sm transition-colors"
                  />
                </div>
                <Button type="submit" variant="secondary" disabled={couponLoading} className="min-w-[80px] rounded-xl">
                  {couponLoading ? '...' : 'Apply'}
                </Button>
              </div>
              {couponError && <p className="text-rose-500 text-xs">{couponError}</p>}
            </form>
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button onClick={() => navigate('/checkout')} className="w-full py-3.5 text-base rounded-xl">
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
            <Link to="/shop" className="block text-center text-sm text-gray-500 hover:text-gray-900 transition-colors font-medium">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
