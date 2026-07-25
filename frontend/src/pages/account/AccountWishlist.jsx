import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { API_URL } from '../../utils/constants'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Skeleton from '../../components/ui/Skeleton'
import EmptyState from '../../components/ui/EmptyState'
import { useToast } from '../../components/ui/Toast'
import { Heart, Trash2, ShoppingBag, Loader2 } from 'lucide-react'

function getAuthHeaders() {
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export default function AccountWishlist() {
  const queryClient = useQueryClient()
  const toast = useToast()

  const { data, isLoading, error } = useQuery({
    queryKey: ['customer', 'wishlist'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/customer/wishlist`, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) throw new Error('Failed to fetch wishlist')
      return res.json()
    },
  })

  const removeMutation = useMutation({
    mutationFn: async (productId) => {
      const res = await fetch(`${API_URL}/customer/wishlist/${productId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || err.message || 'Failed to remove item')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['customer', 'wishlist'])
      toast.success('Removed from wishlist')
    },
    onError: (err) => toast.error(err.message || 'Failed to remove item'),
  })

  const handleRemove = (productId, productName) => {
    if (window.confirm(`Remove "${productName}" from your wishlist?`)) {
      removeMutation.mutate(productId)
    }
  }

  const items = data?.data || data?.results || []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">My Wishlist</h1>
        <p className="text-gray-500 text-sm mt-1">Save your favorite items and come back anytime.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="h-48 w-full rounded-none" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full mt-2" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card>
          <div className="p-6 text-center">
            <p className="text-danger">Failed to load wishlist. Please try again.</p>
          </div>
        </Card>
      ) : !items.length ? (
        <Card>
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Heart your favorite products to save them here."
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => {
            const product = item.product || item
            const productId = product.id || item.product_id || item.id
            const image = product.image || product.thumbnail || product.images?.[0]?.url
            const price = Number(product.price || product.regular_price || 0)
            const name = product.name || product.title || 'Untitled Product'

            return (
              <Card key={productId} hoverable className="overflow-hidden flex flex-col">
                <Link to={`/product/${productId}`} className="block relative bg-gray-50">
                  {image ? (
                    <img
                      src={image}
                      alt={name}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center text-gray-300">
                      <ShoppingBag className="w-12 h-12" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Heart className="w-5 h-5 fill-accent text-accent" />
                  </div>
                </Link>

                <div className="p-4 flex-1 flex flex-col">
                  <Link to={`/product/${productId}`}>
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-accent transition-colors leading-snug">
                      {name}
                    </h3>
                  </Link>
                  <p className="text-sm font-bold text-accent mt-2">
                    ${price.toFixed(2)}
                  </p>
                  <div className="mt-auto pt-3 flex items-center gap-2">
                    <Link to={`/product/${productId}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemove(productId, name)}
                      disabled={removeMutation.isPending}
                      aria-label="Remove from wishlist"
                      className="!p-2"
                    >
                      {removeMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4 text-danger" />
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
