import { useState } from 'react'
import { LayoutDashboard, Package, FolderTree, Tag, Truck, TicketPercent, Users, Star, Settings, Sliders, Images, FileText } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { API_URL } from '../../utils/constants'
import { formatPrice } from '../../utils/formatters'
import Skeleton from '../../components/ui/Skeleton'

const stats = [
  { label: 'Total Sales', key: 'total_sales', prefix: '$', format: 'price' },
  { label: 'Total Orders', key: 'total_orders', format: 'number' },
  { label: 'Total Products', key: 'total_products', format: 'number' },
  { label: 'Total Customers', key: 'total_customers', format: 'number' },
]

export default function AdminDashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/admin/dashboard`, {
        headers: {
          ...(localStorage.getItem('auth_token') ? { Authorization: `Bearer ${localStorage.getItem('auth_token')}` } : {}),
        },
      })
      if (!res.ok) throw new Error('Failed to fetch dashboard')
      return res.json()
    },
  })

  if (isError) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
        <p className="text-red-500">Failed to load dashboard data.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <h1 className="text-2xl font-display font-bold text-gray-900">Dashboard Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className="card p-5 space-y-1">
            <p className="text-xs font-medium text-gray-500 uppercase">{stat.label}</p>
            {isLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <p className="text-2xl font-bold text-gray-900">
                {stat.format === 'price'
                  ? formatPrice(data?.[stat.key] ?? 0)
                  : data?.[stat.key] ?? 0}
              </p>
            )}
          </div>
        ))}
      </div>
      {!isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Sales</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Monthly Sales</span><span className="font-medium">{formatPrice(data?.sales?.monthly_sales ?? 0)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Today Sales</span><span className="font-medium">{formatPrice(data?.sales?.today_sales ?? 0)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Total Sales</span><span className="font-medium">{formatPrice(data?.sales?.total_sales ?? 0)}</span></div>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Orders</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Pending</span><span className="font-medium">{data?.orders?.pending_orders ?? 0}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Processing</span><span className="font-medium">{data?.orders?.processing_orders ?? 0}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Completed</span><span className="font-medium">{data?.orders?.completed_orders ?? 0}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Cancelled</span><span className="font-medium">{data?.orders?.cancelled_orders ?? 0}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
