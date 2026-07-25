import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Skeleton from '../components/ui/Skeleton'
import ProductCard from '../components/product/ProductCard'
import { getProducts, getCategories } from '../services/product'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4, ease: 'easeOut' } }),
}

export default function Categories() {
  const [searchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [catName, setCatName] = useState('')

  useEffect(() => {
    getCategories().then(r => {
      const data = r.data || r || []
      setCategories(data)
      const slug = searchParams.get('category')
      if (slug) {
        const cat = data.find(c => c.slug === slug)
        if (cat) setCatName(cat.name)
        getProducts({ category: slug }).then(pr => {
          setProducts(pr.data || pr || [])
          setLoading(false)
        }).catch(() => setLoading(false))
      } else {
        setLoading(false)
      }
    }).catch(() => setLoading(false))
  }, [searchParams])

  if (catName && !loading) {
    return (
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/categories" className="hover:text-gray-900 transition-colors">Categories</Link>
          <span>/</span>
          <span className="text-gray-900">{catName}</span>
        </div>
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-gray-900 tracking-tight">{catName}</h1>
          <p className="text-gray-500 mt-2">{products.length} products</p>
        </div>
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div key={product.id} variants={fadeUp} initial="hidden" animate="visible" custom={i}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold text-gray-900 tracking-tight">Shop by Category</h1>
        <p className="text-gray-500 mt-2">Browse our curated collections</p>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div key={cat.id} variants={fadeUp} initial="hidden" animate="visible" custom={i}>
              <Link
                to={`/categories?category=${cat.slug}`}
                className="block bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 group-hover:text-gray-600 transition-colors">{cat.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{cat.products_count || 0} products</p>
                  </div>
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
