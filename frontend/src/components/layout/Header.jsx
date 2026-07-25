import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, LogOut, MapPin, Package, Sparkles } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'

export default function Header({ onCartClick, onWishlistClick, onSearch }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [prevCartCount, setPrevCartCount] = useState(0)
  const [prevWishlistCount, setPrevWishlistCount] = useState(0)

  const { isAuthenticated, user, logout } = useAuthStore()
  const navigate = useNavigate()

  const searchInputRef = useRef(null)
  const userMenuRef = useRef(null)
  const megaMenuTimeoutRef = useRef(null)
  const userMenuTimeoutRef = useRef(null)

  const updateCounts = useCallback(() => {
    if (typeof useCartStore !== 'undefined') {
      setCartCount(useCartStore.getState().items.reduce((sum, item) => sum + (item.quantity || 1), 0))
    }
    if (typeof useWishlistStore !== 'undefined') {
      setWishlistCount(useWishlistStore.getState().items.length)
    }
  }, [])

  useEffect(() => {
    updateCounts()
    const interval = setInterval(updateCounts, 1000)
    return () => clearInterval(interval)
  }, [updateCounts])

  useEffect(() => {
    if (cartCount !== prevCartCount) setPrevCartCount(cartCount)
    if (wishlistCount !== prevWishlistCount) setPrevWishlistCount(wishlistCount)
  }, [cartCount, wishlistCount])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isSearchFocused) {
      searchInputRef.current?.focus()
    }
  }, [isSearchFocused])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    if (q) {
      onSearch?.(q)
      navigate(`/search?q=${encodeURIComponent(q)}`)
      setIsSearchFocused(false)
    }
  }

  const handleCartClick = () => {
    onCartClick?.()
    navigate('/cart')
  }

  const handleWishlistClick = () => {
    onWishlistClick?.()
    navigate('/wishlist')
  }

  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current)
    setIsMegaMenuOpen(true)
  }

  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => setIsMegaMenuOpen(false), 150)
  }

  const handleUserMenuEnter = () => {
    if (userMenuTimeoutRef.current) clearTimeout(userMenuTimeoutRef.current)
    setIsUserMenuOpen(true)
  }

  const handleUserMenuLeave = () => {
    userMenuTimeoutRef.current = setTimeout(() => setIsUserMenuOpen(false), 150)
  }

  const cartBounce = cartCount > prevCartCount ? { scale: [1, 1.3, 1] } : {}
  const wishlistBounce = wishlistCount > prevWishlistCount ? { scale: [1, 1.3, 1] } : {}

  return (
    <header className="sticky top-0 z-50">
      <motion.div
        animate={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.9)',
          boxShadow: isScrolled
            ? '0 1px 3px rgba(0, 0, 0, 0.08)'
            : '0 1px 3px rgba(0, 0, 0, 0.04)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="backdrop-blur-xl border-b border-gray-100"
      >
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-2 lg:gap-8">
              <Link to="/" className="flex items-center gap-2 group">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 rounded-lg bg-black flex items-center justify-center"
                >
                  <span className="font-bold text-xs text-white tracking-tight">
                    GH
                  </span>
                </motion.div>
                <span className="font-display text-lg font-bold text-gray-900 hidden sm:block tracking-tight">
                  GhatakShop
                </span>
              </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-1">
              <div
                className="relative py-5"
                onMouseEnter={handleMegaMenuEnter}
                onMouseLeave={handleMegaMenuLeave}
              >
                <button
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isMegaMenuOpen ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                  aria-expanded={isMegaMenuOpen}
                  aria-haspopup="true"
                >
                  Shop
                  <motion.div animate={{ rotate: isMegaMenuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>
                <MegaMenu isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />
              </div>

              {[
                { label: 'Categories', href: '/categories' },
                { label: 'Brands', href: '/brands' },
                { label: 'Deals', href: '/deals' },
                { label: 'About', href: '/about' },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <div className="hidden md:flex items-center">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => {
                      if (!searchQuery.trim()) setIsSearchFocused(false)
                    }}
                    className="w-48 lg:w-64 h-9 pl-9 pr-4 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-gray-300 text-gray-900 placeholder-gray-400 text-sm outline-none transition-all duration-200"
                    aria-label="Search products"
                  />
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </form>
              </div>

              <div className="hidden md:flex items-center gap-0.5 ml-2 pl-2 border-l border-gray-200">
                <button
                  onClick={handleWishlistClick}
                  className="relative w-10 h-10 flex items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200"
                  aria-label={`Wishlist, ${wishlistCount} items`}
                >
                  <Heart className="w-5 h-5" />
                  <AnimatePresence>
                    {wishlistCount > 0 && (
                      <motion.span
                        key={wishlistCount}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                        className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                      >
                        {wishlistCount > 99 ? '99+' : wishlistCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                <button
                  onClick={handleCartClick}
                  className="relative w-10 h-10 flex items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200"
                  aria-label={`Shopping cart, ${cartCount} items`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        key={cartCount}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                        className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gray-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                      >
                        {cartCount > 99 ? '99+' : cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {isAuthenticated ? (
                  <div
                    className="relative"
                    ref={userMenuRef}
                    onMouseEnter={handleUserMenuEnter}
                    onMouseLeave={handleUserMenuLeave}
                  >
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200"
                      aria-expanded={isUserMenuOpen}
                      aria-haspopup="true"
                    >
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </span>
                      </div>
                    </button>
                    <AnimatePresence>
                      {isUserMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                          className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden origin-top-right"
                        >
                          <div className="p-1.5">
                            {[
                              { label: 'My Profile', href: '/profile', icon: User },
                              { label: 'My Orders', href: '/orders', icon: Package },
                              { label: 'Addresses', href: '/addresses', icon: MapPin },
                              { label: 'Wishlist', href: '/wishlist', icon: Heart },
                            ].map((item) => {
                              const Icon = item.icon
                              return (
                                <Link
                                  key={item.label}
                                  to={item.href}
                                  onClick={() => setIsUserMenuOpen(false)}
                                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                  <Icon className="w-4 h-4 text-gray-400" />
                                  {item.label}
                                </Link>
                              )
                            })}
                            <button
                              onClick={() => {
                                logout()
                                setIsUserMenuOpen(false)
                                navigate('/')
                              }}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-rose-600 hover:bg-rose-50 transition-colors mt-1"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                              </svg>
                              Sign Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200"
                  >
                    <User className="w-4 h-4" />
                    <span>Sign In</span>
                  </Link>
                )}
              </div>

              <div className="md:hidden flex items-center gap-0.5">
                <button
                  onClick={handleWishlistClick}
                  className="relative w-10 h-10 flex items-center justify-center rounded-lg text-gray-600"
                  aria-label="Wishlist"
                >
                  <Heart className="w-5 h-5" />
                  <AnimatePresence>
                    {wishlistCount > 0 && (
                      <motion.span
                        key={wishlistCount}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                        className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                      >
                        {wishlistCount > 99 ? '99+' : wishlistCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                <button
                  onClick={handleCartClick}
                  className="relative w-10 h-10 flex items-center justify-center rounded-lg text-gray-600"
                  aria-label="Shopping cart"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        key={cartCount}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                        className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gray-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                      >
                        {cartCount > 99 ? '99+' : cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-50 transition-all duration-200"
                  aria-label="Open menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  <AnimatePresence mode="wait">
                    {isMobileMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isSearchFocused && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-3">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => {
                      if (!searchQuery.trim()) setIsSearchFocused(false)
                    }}
                    className="w-full h-10 pl-9 pr-4 rounded-lg bg-gray-50 border border-gray-200 focus:border-gray-300 text-gray-900 placeholder-gray-400 text-sm outline-none transition-all"
                    aria-label="Search products"
                  />
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      </motion.div>
    </header>
  )
}
