import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Settings,
  LogOut,
  Package,
  MapPin,
  ChevronRight,
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'

const menuItems = [
  { label: 'Shop', href: '/shop', icon: ShoppingBag },
  { label: 'Categories', href: '/categories', icon: ChevronRight },
  { label: 'Brands', href: '/brands', icon: ChevronRight },
  { label: 'Deals', href: '/deals', icon: ChevronRight },
]

function MobileMenu({ isOpen, onClose }) {
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuthStore()
  const totalItems = useCartStore((s) => s.getTotalItems())
  const wishlistCount = useWishlistStore((s) => s.items.length)

  const handleLinkClick = () => {
    onClose()
  }

  const handleLogout = () => {
    logout()
    handleLinkClick()
    navigate('/')
  }

  const containerVariants = {
    hidden: { x: '-100%' },
    visible: {
      x: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 },
    },
    exit: {
      x: '-100%',
      transition: { ease: [0.4, 0, 1, 1], duration: 0.3 },
    },
  }

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i = 0) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.3, ease: 'easeOut' },
    }),
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 left-0 z-[70] w-[85vw] max-w-sm bg-gray-950 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 pb-4 border-b border-white/10">
              <Link to="/" onClick={handleLinkClick} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
                  <span className="font-bold text-sm text-white">GH</span>
                </div>
                <span className="font-display text-xl font-bold text-white">GhatakShop</span>
              </Link>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6">
              {isAuthenticated && user && (
                <motion.div
                  custom={0}
                  variants={itemVariants}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl mb-6 border border-white/10"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{user.name}</p>
                    <p className="text-gray-400 text-sm truncate">{user.email}</p>
                  </div>
                </motion.div>
              )}

              <nav className="space-y-1.5">
                {menuItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div key={item.label} custom={index + 1} variants={itemVariants}>
                      <Link
                        to={item.href}
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">{item.label}</span>
                        <ChevronRight className="w-4 h-4 ml-auto text-gray-600 group-hover:text-gray-400 transition-colors" />
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-1.5">
                {isAuthenticated ? (
                  <>
                    <motion.div custom={menuItems.length + 1} variants={itemVariants}>
                      <Link
                        to="/wishlist"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <Heart className="w-5 h-5 text-gray-400 group-hover:text-rose-400 transition-colors" />
                        </div>
                        <span className="font-medium text-base">Wishlist</span>
                        {wishlistCount > 0 && (
                          <span className="ml-auto w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">
                            {wishlistCount}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                      </Link>
                    </motion.div>

                    <motion.div custom={menuItems.length + 2} variants={itemVariants}>
                      <Link
                        to="/cart"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <ShoppingBag className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">Cart</span>
                        {totalItems > 0 && (
                          <span className="ml-auto w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center">
                            {totalItems}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                      </Link>
                    </motion.div>

                    <motion.div custom={menuItems.length + 3} variants={itemVariants}>
                      <Link
                        to="/orders"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <Package className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">My Orders</span>
                      </Link>
                    </motion.div>

                    <motion.div custom={menuItems.length + 4} variants={itemVariants}>
                      <Link
                        to="/profile"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <Settings className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">Account</span>
                      </Link>
                    </motion.div>

                    <motion.div custom={menuItems.length + 5} variants={itemVariants}>
                      <Link
                        to="/addresses"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <MapPin className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">Addresses</span>
                      </Link>
                    </motion.div>

                    <motion.div custom={menuItems.length + 6} variants={itemVariants}>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-rose-500/10 flex items-center justify-center">
                          <LogOut className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-base">Logout</span>
                      </button>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <motion.div custom={menuItems.length + 1} variants={itemVariants}>
                      <Link
                        to="/login"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <User className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">Login</span>
                      </Link>
                    </motion.div>

                    <motion.div custom={menuItems.length + 2} variants={itemVariants}>
                      <Link
                        to="/register"
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                          <User className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-medium text-base">Create Account</span>
                      </Link>
                    </motion.div>
                  </>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-6 justify-center text-gray-500">
                  <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a href="#" aria-label="YouTube" className="hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
