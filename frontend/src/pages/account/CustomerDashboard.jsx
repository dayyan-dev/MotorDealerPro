import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, Wallet, User, ChevronRight } from 'lucide-react'
import { API_URL } from '../../utils/constants'
import Skeleton from '../../components/ui/Skeleton'

const quickLinks = [
  { to: '/account/orders', label: 'My Orders', desc: 'Track and manage orders', icon: ShoppingBag },
  { to: '/wishlist', label: 'Wishlist', desc: 'Saved items you love', icon: Heart },
  { to: '/cart', label: 'Cart', desc: 'Continue checkout', icon: Wallet },
  { to: '/account/profile', label: 'Profile', desc: 'Personal details', icon: User },
]

export default function CustomerDashboard() {
  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['customer', 'orders', 'recent'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/customer/orders`, {
        headers: {
          ...(localStorage.getItem('auth_token') ? { Authorization: `Bearer ${localStorage.getItem('auth_token')}` } : {}),
        },
      })
      if (!res.ok) throw new Error('Failed to fetch orders')
      return res.json()
    },
    staleTime: 60 * 1000,
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's an overview of your account.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="card p-5 hover:border-accent transition-colors group"
          >
            <link.icon className="w-6 h-6 text-accent mb-3" />
            <p className="font-semibold text-gray-900 group-hover:text-accent transition-colors">{link.label}</p>
            <p className="text-xs text-gray-500 mt-1">{link.desc}</p>
            <ChevronRight className="w-4 h-4 text-gray-400 mt-3 group-hover:text-accent transition-colors" />
          </Link>
        ))}
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Recent Orders</h2>
          <Link to="/account/orders" className="text-sm text-accent hover:text-accent-light">View All</Link>
        </div>
        {ordersLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : !orders?.data?.length ? (
          <p className="text-gray-500 text-sm">No orders yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {orders.data.slice(0, 5).map((order) => (
              <Link
                key={order.id}
                to={`/account/orders`}
                className="flex items-center justify-between py-3 hover:bg-gray-50 transition-colors px-3 -mx-3 rounded-lg"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">#{order.order_number}</p>
                  <p className="text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">${Number(order.total).toFixed(2)}</p>
                  <p className="text-xs text-gray-500 capitalize">{order.status}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
