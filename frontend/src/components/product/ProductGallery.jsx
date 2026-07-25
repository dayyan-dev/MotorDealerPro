import { useState } from 'react'
import { useWishlist } from '../../hooks/useWishlist'
import { useCompare } from '../../hooks/useCompare'

function getDiscount(product) {
  if (!product.compare_price || product.compare_price <= product.price) return 0
  return Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
}

export default function ProductGallery({ product }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const images = (product.images || []).map(img => typeof img === 'string' ? img : img.image)
  if (images.length === 0 && product.image) images.push(product.image)
  const { toggleItem, isInWishlist } = useWishlist()
  const { addItem: addToCompare, isInCompare } = useCompare()

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
        <img
          src={images[selectedImage] || 'https://placehold.co/600x600?text=No+Image'}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {getDiscount(product) > 0 && (
          <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
            -{getDiscount(product)}% OFF
          </span>
        )}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => toggleItem(product)}
            className={`p-2 rounded-full glass transition-colors ${
              isInWishlist(product.id) ? 'text-red-500' : 'text-gray-600'
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={() => addToCompare(product)}
            disabled={isInCompare(product.id)}
            className="p-2 rounded-full glass text-gray-600 disabled:opacity-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </button>
        </div>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                selectedImage === idx ? 'border-accent' : 'border-transparent'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
