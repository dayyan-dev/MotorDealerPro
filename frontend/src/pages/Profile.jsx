import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ShoppingBag, Heart, MapPin, Settings, ChevronRight, Package, Loader2, RefreshCw } from 'lucide-react'
import { getProfile } from '../services/auth'
import { getOrders } from '../services/order'
import { getAddresses } from '../services/order'
import { useAuthStore } from '../store/authStore'
import { useWishlist } from '../hooks/useWishlist'
import { useCompare } from '../hooks/useCompare'
import { formatPrice } from '../utils/formatters'
import Button from '../components/ui/Button'
import Skeleton from '../components/ui/Skeleton'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: 'easeOut' },
  }),
}

export default function Profile() {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuthStore()
  const { count: wishlistCount } = useWishlist()
  const { count: compareCount } = useCompare()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [orderCount, setOrderCount] = useState(0)
  const [addressCount, setAddressCount] = useState(0)

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [profileRes, ordersRes, addressesRes] = await Promise.all([getProfile(), getOrders(), getAddresses()])
      const profileData = profileRes.data || profileRes
      const ordersData = ordersRes.data || ordersRes
      const addressesData = addressesRes.data || addressesRes
      setProfile(profileData)
      const ordersList = Array.isArray(ordersData) ? ordersData : ordersData.data || ordersData
      setOrders(ordersList)
      setOrderCount(Array.isArray(ordersList) ? ordersList.length : ordersData.total || 0)
      setAddressCount(Array.isArray(addressesData) ? addressesData.length : addressesData.total || 0)
    } catch (err) {
      setError(err.message || 'Failed to load account data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return }
    fetchData()
  }, [])

  if (!isAuthenticated) return null

  const displayUser = profile || user
  const memberSince = displayUser?.created_at ? new Date(displayUser.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'N/A'
  const recentOrders = orders.slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center justify-between"
          >
            <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            <button onClick={fetchData} className="text-red-600 dark:text-red-400 hover:text-red-700">
              <RefreshCw className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-gradient-to-r from-accent via-purple-600 to-accent rounded-3xl p-8 mb-8"
        >
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold border-2 border-white/30">
                {(displayUser?.name || 'U').charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-white">
                  Welcome back, {displayUser?.name?.split(' ')[0] || 'User'}!
                </h1>
                <p className="text-white/80 text-sm mt-1">Here&apos;s what&apos;s happening with your account today.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10">
                <p className="text-2xl font-bold text-white">{orderCount}</p>
                <p className="text-white/80 text-xs mt-0.5">Orders</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10">
                <p className="text-2xl font-bold text-white">{wishlistCount}</p>
                <p className="text-white/80 text-xs mt-0.5">Wishlist</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10">
                <p className="text-2xl font-bold text-white">{addressCount}</p>
                <p className="text-white/80 text-xs mt-0.5">Addresses</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'My Orders', icon: Package, to: '/orders', count: orderCount },
                  { label: 'Wishlist', icon: Heart, to: '/wishlist', count: wishlistCount },
                  { label: 'Addresses', icon: MapPin, to: '/addresses', count: addressCount },
                  { label: 'Reviews', icon: Star, to: '/reviews', count: 0 },
                ].map((action, i) => (
                  <motion.div key={action.label} custom={i} variants={fadeUp}>
                    <Link
                      to={action.to}
                      className="group card p-5 flex flex-col items-center text-center hover:shadow-lg transition-all duration-200"
                    >
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <action.icon className="w-6 h-6 text-accent" />
                      </div>
                      <span className="font-semibold text-sm">{action.label}</span>
                      {action.count > 0 && (
                        <span className="text-xs text-gray-500 mt-1">{action.count} items</span>
                      )}
                      <ChevronRight className="w-4 h-4 text-gray-400 mt-2 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Recent Orders</h2>
                <Link to="/orders" className="text-sm text-accent hover:text-accent-light flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-20 rounded-2xl" />
                  ))}
                </div>
              ) : recentOrders.length === 0 ? (
                <div className="card p-8 text-center">
                  <Package className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 mb-3">No orders yet</p>
                  <Link to="/shop" className="btn btn-primary btn-sm">Start Shopping</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {recentOrders.map((order) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                            <Package className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="font-semibold">#{order.order_number || `ORD-${order.id}`}</p>
                            <p className="text-sm text-gray-500">
                              {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                            order.status === 'shipped' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                            order.status === 'processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                          }`}>
                            {order.status}
                          </span>
                          <span className="font-semibold">{formatPrice(order.total)}</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="card p-6">
              <h3 className="font-bold text-lg mb-4">Account Info</h3>
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-xl font-bold text-accent">
                      {(displayUser?.name || 'U').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold">{displayUser?.name || 'User'}</p>
                      <p className="text-sm text-gray-500">{displayUser?.email}</p>
                    </div>
                  </div>
                  <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Member Since</span>
                      <span className="font-medium">{memberSince}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Phone</span>
                      <span className="font-medium">{displayUser?.phone || 'Not set'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Orders</span>
                      <span className="font-medium">{orderCount}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
              <Link to="/profile" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <Settings className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-accent transition-colors" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Account Settings</p>
                  <p className="text-sm text-gray-500">Manage your profile and password</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
