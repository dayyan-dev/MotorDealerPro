import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { useProduct } from '../hooks/useProduct'
import { getProducts } from '../services/product'
import ProductGallery from '../components/product/ProductGallery'
import ReviewSection from '../components/product/ReviewSection'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { useCompare } from '../hooks/useCompare'
import { useAuthStore } from '../store/authStore'
import { formatPrice } from '../utils/formatters'
import Skeleton from '../components/ui/Skeleton'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import ProductCard from '../components/product/ProductCard'
import { Heart, Share2, Truck, ShieldCheck, RotateCcw, Minus, Plus, Check, Zap } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' } }),
}

function TrustBadge({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-900 flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-sm text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const { data: product, isLoading } = useProduct(id)
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()
  const { addItem: addToCompare, isInCompare } = useCompare()
  const { isAuthenticated } = useAuthStore()
  const [qty, setQty] = useState(1)
  const [related, setRelated] = useState([])
  const [selectedVariant, setSelectedVariant] = useState(null)

  useEffect(() => {
    if (!product) return
    getProducts({ category: product.category?.slug, limit: 5 }).then(r => {
      const items = r.data || r || []
      setRelated(items.filter(p => p.id !== product.id).slice(0, 4))
    }).catch(() => {})
    setQty(1)
    setSelectedVariant(null)
  }, [product])

  const handleAddToCart = useCallback(() => {
    if (!product) return
    const finalPrice = selectedVariant && selectedVariant.price_adjustment ? product.price + selectedVariant.price_adjustment : product.price
    addItem({ ...product, price: finalPrice }, qty)
  }, [product, qty, selectedVariant, addItem])

  if (isLoading) {
    return (
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-3xl" />
          <div className="space-y-6">
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="h-12 w-3/4 rounded-2xl" />
            <Skeleton className="h-5 w-1/2 rounded-lg" />
            <Skeleton className="h-14 w-1/3 rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-14 w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Product Not Found</h2>
          <p className="text-gray-500 mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </div>
    )
  }

  const inStock = product.stock_quantity > 0
  const discount = product.compare_price && product.compare_price > product.price ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100) : 0
  const finalPrice = selectedVariant && selectedVariant.price_adjustment ? product.price + selectedVariant.price_adjustment : product.price

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="border-b border-gray-100">
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-400 hover:text-gray-900 transition-colors">Home</Link>
            <span className="text-gray-300">/</span>
            {product.category && <Link to={`/categories?category=${product.category.slug}`} className="text-gray-400 hover:text-gray-900 transition-colors">{product.category.name}</Link>}
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
          </motion.nav>
        </div>
      </section>

      {/* Product Section */}
      <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="lg:sticky lg:top-24 lg:self-start">
            <ProductGallery product={product} />
          </motion.div>

          {/* Product Info */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="space-y-6">
            <div>
              {product.category && (
                <Link to={`/categories?category=${product.category.slug}`} className="inline-block">
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full mb-4 hover:bg-gray-900 hover:text-white transition-colors">
                    {product.category.name}
                  </span>
                </Link>
              )}
              <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight tracking-tight">{product.name}</h1>
              <p className="text-sm text-gray-400 mt-2">SKU: {product.sku} {product.brand && <span>| Brand: {product.brand.name}</span>}</p>

              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <span key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? 'text-amber-400' : 'text-gray-200'}`}>★</span>)}
                </div>
                <span className="text-sm text-gray-500">({product.reviews_count || 0} reviews)</span>
                {discount > 0 && <span className="px-2 py-0.5 bg-rose-50 text-rose-600 text-xs font-bold rounded-full">-{discount}%</span>}
                {product.featured && !product.best_seller && <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-full">FEATURED</span>}
                {product.best_seller && <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-bold rounded-full">BEST SELLER</span>}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end gap-4">
              <span className="text-4xl font-bold text-gray-900 tracking-tight">{formatPrice(finalPrice)}</span>
              {product.compare_price && product.compare_price > product.price && <span className="text-xl text-gray-400 line-through mb-1">{formatPrice(product.compare_price)}</span>}
              {discount > 0 && <span className="text-emerald-600 font-semibold mb-1 text-sm">Save {formatPrice(product.compare_price - product.price)}</span>}
            </div>

            {/* Stock */}
            <div>
              {inStock ? (
                product.stock_quantity <= (product.low_stock_threshold || 5)
                  ? <span className="text-sm text-amber-600 font-medium">Low Stock - Only {product.stock_quantity} left</span>
                  : <span className="text-sm text-emerald-600 font-medium">In Stock - Ready to ship</span>
              ) : (
                <span className="text-sm text-rose-600 font-medium">Out of Stock</span>
              )}
            </div>

            {/* Short Description */}
            {product.short_description && <p className="text-gray-600 leading-relaxed">{product.short_description}</p>}

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900 text-sm">Options</h3>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button key={variant.id} onClick={() => setSelectedVariant(selectedVariant?.id === variant.id ? null : variant)}
                      className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${selectedVariant?.id === variant.id ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 hover:border-gray-400 text-gray-700'}`}>
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden w-fit">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-gray-50 transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="px-5 py-3 font-semibold text-center min-w-[50px]">{qty}</span>
                <button onClick={() => setQty(q => Math.min(inStock ? product.stock_quantity : 0, q + 1))} disabled={qty >= product.stock_quantity} className="px-4 py-3 hover:bg-gray-50 transition-colors disabled:opacity-30"><Plus className="w-4 h-4" /></button>
              </div>
              <Button onClick={handleAddToCart} disabled={!inStock} size="lg" className="flex-1 gap-2 rounded-xl">
                <Zap className="w-5 h-5" /> {inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <Button variant="outline" size="lg" onClick={() => toggleItem(product)} className={`rounded-xl ${isInWishlist(product.id) ? 'border-rose-500 text-rose-500' : ''}`}>
                <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-rose-500' : ''}`} />
              </Button>
              <Button variant="outline" size="lg" onClick={() => addToCompare(product)} disabled={isInCompare(product.id)} className="rounded-xl">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <TrustBadge icon={<Truck className="w-5 h-5" />} title="Free Shipping" desc="On orders over $100" />
              <TrustBadge icon={<ShieldCheck className="w-5 h-5" />} title="Secure Checkout" desc="SSL encrypted" />
              <TrustBadge icon={<RotateCcw className="w-5 h-5" />} title="30-Day Returns" desc="Easy & free returns" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      {product.description && (
        <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100">
            <h2 className="text-2xl font-display font-bold mb-4 text-gray-900">Product Description</h2>
            <div className="text-gray-600 whitespace-pre-line leading-relaxed">{product.description}</div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <ReviewSection productId={product.id} reviews={product._reviews || []} />
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 tracking-tight">You May Also Like</h2>
              <p className="text-gray-500 mt-1">Similar products you might enjoy</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => <motion.div key={p.id} variants={fadeUp} initial="hidden" animate="visible" custom={i}><ProductCard product={p} /></motion.div>)}
          </div>
        </section>
      )}
    </div>
  )
}
