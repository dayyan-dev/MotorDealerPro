import { useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, Check, Grid3X3, List, Search } from 'lucide-react'
import ProductCard from '../components/product/ProductCard'
import Skeleton from '../components/ui/Skeleton'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Pagination from '../components/ui/Pagination'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import EmptyState from '../components/ui/EmptyState'
import { getCategories, getBrands } from '../services/product'
import { useProducts } from '../hooks/useProduct'
import { SORT_OPTIONS } from '../utils/constants'
import { formatPrice } from '../utils/formatters'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5, ease: 'easeOut' } }),
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const brand = searchParams.get('brand') || ''
  const sort = searchParams.get('sort') || 'newest'
  const minPrice = searchParams.get('min_price') || ''
  const maxPrice = searchParams.get('max_price') || ''
  const page = parseInt(searchParams.get('page') || '1', 10)
  const perPage = 12

  const setParam = useCallback((key, val) => {
    setSearchParams(prev => {
      if (val === '' || val === null || val === undefined) prev.delete(key)
      else prev.set(key, val)
      prev.delete('page')
      return prev
    })
  }, [setSearchParams])

  const { data, isLoading, isFetching } = useProducts({ search, category, brand, sort, min_price: minPrice, max_price: maxPrice, per_page: perPage })
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [view, setView] = useState('grid')

  const products = data?.data || data || []
  const totalPages = data?.meta?.last_page || Math.ceil((data?.total || products.length) / perPage) || 1
  const currentPage = data?.meta?.current_page || page

  useEffect(() => {
    getCategories().then(r => setCategories(r.data || r || [])).catch(() => {})
    getBrands().then(r => setBrands(r.data || r || [])).catch(() => {})
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [searchParams])

  const activeFiltersCount = [search, category, brand, minPrice, maxPrice].filter(Boolean).length

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between lg:hidden">
        <h3 className="font-display font-bold text-xl text-gray-900">Filters</h3>
        <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors"><X className="w-5 h-5" /></button>
      </div>

      <div className="bg-white rounded-3xl p-6 space-y-6 border border-gray-100">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">Search</label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input prefix="Search" value={search} onChange={(e) => updateFilter('search', e.target.value)} placeholder="Search products..." className="pl-10 rounded-xl" />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Category</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group py-1.5">
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${category === cat.slug ? 'bg-gray-900 border-gray-900' : 'border-gray-300 group-hover:border-gray-400'}`}>
                  {category === cat.slug && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors flex-1">{cat.name}</span>
                <span className="text-xs text-gray-400">{cat.products_count || 0}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Brand</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {brands.map((b) => (
              <label key={b.id} className="flex items-center gap-3 cursor-pointer group py-1.5">
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${brand === b.slug ? 'bg-gray-900 border-gray-900' : 'border-gray-300 group-hover:border-gray-400'}`}>
                  {brand === b.slug && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors flex-1">{b.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h4>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
              <Input value={minPrice} onChange={(e) => updateFilter('min_price', e.target.value)} placeholder="Min" className="pl-7 rounded-xl" />
            </div>
            <span className="text-gray-400 self-center">-</span>
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
              <Input value={maxPrice} onChange={(e) => updateFilter('max_price', e.target.value)} placeholder="Max" className="pl-7 rounded-xl" />
            </div>
          </div>
          {(minPrice || maxPrice) && <button onClick={() => { updateFilter('min_price', ''); updateFilter('max_price', '') }} className="text-xs text-gray-900 mt-2 hover:underline font-medium">Clear price</button>}
        </div>

        {activeFiltersCount > 0 && (
          <Button variant="outline" size="sm" onClick={() => setSearchParams({})} className="w-full rounded-xl">Clear All Filters ({activeFiltersCount})</Button>
        )}
      </div>
    </div>
  )

  const totalResults = data?.total ?? products.length
  const showingFrom = totalResults === 0 ? 0 : (currentPage - 1) * perPage + 1
  const showingTo = Math.min(currentPage * perPage, totalResults)

  const updateFilter = useCallback((key, val) => {
    setParam(key, val)
  }, [setParam])

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-1/4 w-64 h-64 bg-amber-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-amber-500 rounded-full filter blur-3xl" />
        </div>
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <nav className="flex items-center gap-2 text-sm text-gray-300 mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white">Shop</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-3 tracking-tight">Shop All Products</h1>
            <p className="text-gray-300 text-base sm:text-lg">Discover our premium collection of {totalResults} products</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setShowFilters(true)} className="lg:hidden btn btn-outline border-gray-200 text-sm gap-2 rounded-xl">
              <SlidersHorizontal className="w-4 h-4" /> Filters {activeFiltersCount > 0 && <Badge variant="primary" size="sm">{activeFiltersCount}</Badge>}
            </button>
            <p className="text-sm text-gray-500 font-medium">
              {!isLoading && totalResults > 0 && `Showing ${showingFrom}-{showingTo} of ${totalResults} products`}
            </p>
            {isFetching && <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />}
          </div>

          <div className="flex items-center gap-3">
            <Select value={sort} onChange={(e) => updateFilter('sort', e.target.value)} className="w-auto min-w-[160px] rounded-xl">
              {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
            <div className="hidden sm:flex border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button onClick={() => setView('grid')} className={`px-3 py-2 transition-all ${view === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}><Grid3X3 className="w-4 h-4" /></button>
              <button onClick={() => setView('list')} className={`px-3 py-2 transition-all ${view === 'list' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}><List className="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </div>

          {/* Mobile Filters Drawer */}
          <AnimatePresence>
            {showFilters && (
              <>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowFilters(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" />
                <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl overflow-y-auto lg:hidden">
                  <FilterSidebar />
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {[...Array(perPage)].map((_, i) => <Skeleton key={i} className={`${view === 'grid' ? 'aspect-[3/4]' : 'h-48'} rounded-3xl`} />)}
              </div>
            ) : products.length === 0 ? (
              <EmptyState preset="noProducts" action={<Button onClick={() => setSearchParams({})}>Clear Filters</Button>} />
            ) : (
              <motion.div layout className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                <AnimatePresence mode="popLayout">
                  {products.map((product, i) => (
                    <motion.div key={product.id} layout variants={fadeUp} initial="hidden" animate="visible" custom={i % 12}>
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(p) => { setParam('page', p); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
