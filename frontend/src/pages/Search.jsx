import { useState, useEffect } from 'react'
import Skeleton from '../components/ui/Skeleton'
import ProductCard from '../components/product/ProductCard'
import { getProducts } from '../services/product'
import { Link } from 'react-router-dom'

export default function Search() {
  const [searchParams] = window.location.hash ? [new URLSearchParams(window.location.hash.split('?')[1])] : [new URLSearchParams()]
  const query = new URLSearchParams(window.location.search).get('q') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query) { setProducts([]); return }
    setLoading(true)
    getProducts({ search: query })
      .then(r => { setProducts(r.data || r || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [query])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-display font-bold mb-2">Search Results</h1>
      {query && <p className="text-gray-500 mb-8">Results for "{query}"</p>}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="space-y-3"><Skeleton className="aspect-square rounded-2xl" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <h2 className="text-xl font-bold text-gray-900 mb-2">No products found</h2>
          <p className="text-gray-500 mb-8">Try a different search term</p>
          <Link to="/shop" className="btn btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  )
}
