import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Skeleton from '../components/ui/Skeleton'
import ProductCard from '../components/product/ProductCard'
import { getProducts, getBrands } from '../services/product'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4, ease: 'easeOut' } }),
}

export default function Brands() {
  const [searchParams] = useSearchParams()
  const [brands, setBrands] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [brandName, setBrandName] = useState('')

  useEffect(() => {
    getBrands().then(r => {
      const data = r.data || r || []
      setBrands(data)
      const slug = searchParams.get('brand')
      if (slug) {
        const b = data.find(x => x.slug === slug)
        if (b) setBrandName(b.name)
        getProducts({ brand: slug }).then(pr => {
          setProducts(pr.data || pr || [])
          setLoading(false)
        }).catch(() => setLoading(false))
      } else {
        setLoading(false)
      }
    }).catch(() => setLoading(false))
  }, [searchParams])

  if (brandName && !loading) {
    return (
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gray-900 transition-colors">Brands</Link>
          <span>/</span>
          <span className="text-gray-900">{brandName}</span>
        </div>
        <h1 className="text-4xl font-display font-bold text-gray-900 mb-2 tracking-tight">{brandName}</h1>
        <p className="text-gray-500 mb-8">{products.length} products</p>
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products from this brand yet.</p>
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
        <h1 className="text-4xl font-display font-bold text-gray-900 tracking-tight">Brands</h1>
        <p className="text-gray-500 mt-2">Shop by your favorite brands</p>
      </div>
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((brand, i) => (
            <motion.div key={brand.id} variants={fadeUp} initial="hidden" animate="visible" custom={i}>
              <Link
                to={`/brands?brand=${brand.slug}`}
                className="block bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="w-full aspect-square rounded-xl bg-gray-50 flex items-center justify-center mb-3 group-hover:shadow-md transition-shadow">
                    {brand.logo ? (
                      <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain p-2" />
                    ) : (
                      <span className="font-display font-bold text-3xl text-gray-300 group-hover:text-gray-400 transition-colors">
                        {brand.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-base text-gray-900 group-hover:text-gray-600 transition-colors">{brand.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{brand.products_count || 0} products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
