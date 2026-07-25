import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getCategories, getBrands } from '../services/product'
import { API_URL } from '../utils/constants'
import { useCartStore } from '../store/cartStore'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ErrorBoundary from '../components/ErrorBoundary'
import { ShoppingBag } from 'lucide-react'

function useCategories() {
  return useQuery({
    queryKey: ['public', 'categories'],
    queryFn: getCategories,
    staleTime: 10 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

function useBrands() {
  return useQuery({
    queryKey: ['public', 'brands'],
    queryFn: getBrands,
    staleTime: 10 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

function useSettings() {
  return useQuery({
    queryKey: ['public', 'settings'],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/public/settings`)
      if (!response.ok) throw new Error('Failed to fetch settings')
      const json = await response.json()
      return json.data || json
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  })
}

function PageTransition({ children }) {
  const location = useLocation()

  return (
    <LayoutGroup>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className="w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </LayoutGroup>
  )
}

export default function MainLayout() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [isLoaded, setIsLoaded] = useState(false)

  const { data: categories } = useCategories()
  const { data: brands } = useBrands()
  const { data: settings } = useSettings()

  const cartCount = useCartStore((s) => s.items.reduce((sum, item) => sum + (item.quantity || 1), 0))

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        await Promise.all([
          queryClient.prefetchQuery({ queryKey: ['public', 'categories'], queryFn: getCategories, staleTime: 10 * 60 * 1000 }),
          queryClient.prefetchQuery({ queryKey: ['public', 'brands'], queryFn: getBrands, staleTime: 10 * 60 * 1000 }),
          queryClient.prefetchQuery({
            queryKey: ['public', 'settings'],
            queryFn: async () => {
              const response = await fetch(`${API_URL}/public/settings`)
              if (!response.ok) throw new Error('Failed to fetch settings')
              const json = await response.json()
              return json.data || json
            },
            staleTime: 60 * 60 * 1000,
          }),
        ])
      } catch {
        console.warn('Some layout data failed to prefetch')
      }
      setIsLoaded(true)
    }

    loadInitialData()
  }, [queryClient])

  const handleCartClick = () => {
    navigate('/cart')
  }

  const handleWishlistClick = () => {
    navigate('/wishlist')
  }

  const handleSearch = (query) => {
    console.log('Search query:', query)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Header
        onCartClick={handleCartClick}
        onWishlistClick={handleWishlistClick}
        onSearch={handleSearch}
      />

      <main className="flex-1 relative z-0">
        <PageTransition>
          <ErrorBoundary>
            <Outlet context={{ categories, brands, settings }} />
          </ErrorBoundary>
        </PageTransition>
      </main>

      <Footer categories={categories} brands={brands} />

      <AnimatePresence>
        {isLoaded && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleCartClick}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full shadow-2xl shadow-gray-900/20 dark:shadow-white/20 flex items-center justify-center hover:shadow-gray-900/40 dark:hover:shadow-white/40 transition-shadow lg:hidden"
            aria-label="Open shopping cart"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
