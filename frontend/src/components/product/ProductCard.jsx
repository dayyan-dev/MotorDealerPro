import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useWishlist } from '../../hooks/useWishlist'
import { useCompare } from '../../hooks/useCompare'
import { formatPrice } from '../../utils/formatters'

function getDiscount(product) {
  if (!product.compare_price || product.compare_price <= product.price) return 0
  return Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
}

function getImage(product) {
  if (product.images && product.images.length > 0) {
    const img = product.images[0]
    return typeof img === 'string' ? img : img.image
  }
  if (product.image) return product.image
  return 'https://placehold.co/400x400?text=No+Image'
}

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()
  const { addItem: addToCompare, isInCompare } = useCompare()

  const discount = getDiscount(product)
  const inWishlist = isInWishlist(product.id)
  const inCompare = isInCompare(product.id)

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-200/60 transition-all duration-500 ease-out hover:-translate-y-2">
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden">
        <div className="aspect-[4/5] overflow-hidden bg-gray-50">
          <img
            src={getImage(product)}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        </div>

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {discount > 0 && (
            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-gray-900 text-white text-xs font-bold tracking-wide shadow-lg">
              -{discount}%
            </span>
          )}
          {product.featured && !product.best_seller && (
            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-gray-900 text-xs font-bold tracking-wide shadow-lg border border-gray-100">
              NEW
            </span>
          )}
          {product.best_seller && (
            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold tracking-wide shadow-lg shadow-amber-500/30">
              BEST SELLER
            </span>
          )}
        </div>

        {!product.track_stock && product.stock_quantity <= 0 && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="text-white font-bold text-lg tracking-wide drop-shadow-md">OUT OF STOCK</span>
          </div>
        )}

        <div className="absolute inset-x-4 bottom-4 flex justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.preventDefault(); addItem({ ...product, price: product.price }) }}
              disabled={product.stock_quantity <= 0}
              className="px-5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md text-gray-900 text-sm font-semibold shadow-xl hover:bg-white hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            <button
              onClick={(e) => { e.preventDefault(); toggleItem(product) }}
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-md transition-all hover:scale-110 active:scale-95 ${inWishlist ? 'bg-rose-500 text-white' : 'bg-white/95 text-gray-600 hover:text-rose-500'}`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
            </button>
          </div>
        </div>
      </Link>

      <div className="p-5">
        <p className="text-xs font-semibold text-amber-600 mb-1.5 tracking-wide uppercase">{product.category?.name}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-base text-gray-900 mb-1 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-400 mb-2 tracking-wide">{product.brand?.name}</p>

        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating || 0) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-[11px] text-gray-400 ml-1">({product.reviews_count || 0})</span>
        </div>

        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900 tracking-tight">{formatPrice(product.price)}</span>
            {product.compare_price && product.compare_price > product.price && (
              <span className="text-sm text-gray-400 line-through">{formatPrice(product.compare_price)}</span>
            )}
          </div>
          <span className={`text-xs font-semibold ${product.stock_quantity > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
            {product.stock_quantity > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  )
}
