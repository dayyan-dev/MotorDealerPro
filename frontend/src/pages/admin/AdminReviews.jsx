import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Edit3, Trash2, Star, CheckCircle } from 'lucide-react'
import { API_URL } from '../../utils/constants'
import { STATUS } from '../../utils/constants'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import Skeleton from '../../components/ui/Skeleton'
import EmptyState from '../../components/ui/EmptyState'
import ErrorState from '../../components/ui/ErrorState'
import toast from 'react-hot-toast'

const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export default function AdminReviews() {
  const qc = useQueryClient()
  const [search, setSearch] = useState('')

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'reviews'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/admin/reviews`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const approveMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/reviews/${id}/approve`, { method: 'POST', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to approve')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'reviews'])
      toast.success('Review approved')
    },
    onError: (e) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/reviews/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'reviews'])
      toast.success('Review deleted')
    },
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-gray-900">Reviews</h1>
      </div>

      <Card className="p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search reviews..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>

        {isError && <ErrorState onRetry={refetch} />}
        {isLoading && (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        )}
        {!isLoading && !isError && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Product', 'User', 'Rating', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={5} className="p-6"><EmptyState preset="noReviews" /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.product?.name || `#${row.product_id}`}</td>
                    <td className="px-3 py-3 text-gray-500">{row.user?.name || `#${row.user_id}`}</td>
                    <td className="px-3 py-3 text-gray-700">{'⭐'.repeat(Number(row.rating))}</td>
                    <td className="px-3 py-3"><Badge variant={Number(row.status) ? 'success' : 'warning'} size="sm" dot>{String(row.status)}</Badge></td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        {Number(row.status) === 0 && (
                          <Button variant="ghost" size="sm" ariaLabel="Approve" onClick={() => approveMut.mutate(row.id)}><CheckCircle className="w-4 h-4 text-green-600" /></Button>
                        )}
                        <Button variant="ghost" size="sm" ariaLabel="Delete" onClick={() => { if (window.confirm('Delete this review?')) deleteMut.mutate(row.id); }}><Trash2 className="w-4 h-4 text-red-600" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
