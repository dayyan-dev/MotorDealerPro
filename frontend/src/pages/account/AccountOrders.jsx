import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { API_URL } from '../../utils/constants'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Skeleton from '../../components/ui/Skeleton'
import EmptyState from '../../components/ui/EmptyState'
import { useToast } from '../../components/ui/Toast'
import { Package, XCircle, ChevronRight, Loader2 } from 'lucide-react'

function getAuthHeaders() {
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const STATUS_BADGE = {
  pending: { variant: 'warning', label: 'Pending' },
  processing: { variant: 'info', label: 'Processing' },
  shipped: { variant: 'primary', label: 'Shipped' },
  delivered: { variant: 'success', label: 'Delivered' },
  cancelled: { variant: 'danger', label: 'Cancelled' },
}

export default function AccountOrders() {
  const queryClient = useQueryClient()
  const toast = useToast()
  const [cancellingId, setCancellingId] = useState(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['customer', 'orders'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/customer/orders`, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) throw new Error('Failed to fetch orders')
      return res.json()
    },
  })

  const cancelMutation = useMutation({
    mutationFn: async (orderId) => {
      const res = await fetch(`${API_URL}/customer/orders/${orderId}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || err.message || 'Failed to cancel order')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['customer', 'orders'])
      toast.success('Order cancelled successfully')
      setCancellingId(null)
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to cancel order')
      setCancellingId(null)
    },
  })

  const handleCancel = (order) => {
    setCancellingId(order.id)
    cancelMutation.mutate(order.id)
  }

  const orders = data?.data || data?.results || []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">My Orders</h1>
        <p className="text-gray-500 text-sm mt-1">Track and manage your past and current orders.</p>
      </div>

      {isLoading ? (
        <Card>
          <div className="space-y-4 p-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </Card>
      ) : error ? (
        <Card>
          <div className="p-6 text-center">
            <p className="text-danger">Failed to load orders. Please try again.</p>
          </div>
        </Card>
      ) : !orders.length ? (
        <Card>
          <EmptyState
            icon={Package}
            title="No orders yet"
            description="Start shopping and your orders will appear here."
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusConfig = STATUS_BADGE[order.status] || { variant: 'primary', label: order.status }
            const canCancel = ['pending', 'processing'].includes(order.status)

            return (
              <Card key={order.id} className="p-0 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
                  <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Package className="w-6 h-6 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link
                          to={`/account/orders/${order.id}`}
                          className="text-sm font-semibold text-gray-900 hover:text-accent transition-colors"
                        >
                          #{order.order_number}
                        </Link>
                        <Badge variant={statusConfig.variant} size="sm">
                          {statusConfig.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                      {order.items_count !== undefined && (
                        <p className="text-xs text-gray-400 mt-1">
                          {order.items_count} {order.items_count === 1 ? 'item' : 'items'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">
                        ${Number(order.total).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {canCancel && (
                        <Button
                          variant="ghost"
                          size="sm"
                          leftIcon={cancellingId === order.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                          onClick={() => handleCancel(order)}
                          disabled={cancellingId === order.id}
                        >
                          Cancel
                        </Button>
                      )}
                      <Link to={`/account/orders/${order.id}`}>
                        <Button variant="outline" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
                          View
                        </Button>
                      </Link>
                    </div>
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
