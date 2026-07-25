import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Edit3, Trash2, Eye, PackageOpen } from 'lucide-react'
import { API_URL } from '../../utils/constants'
import { formatPrice } from '../../utils/formatters'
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

const STATUS_OPTIONS = [
  { value: '', label: 'All Status' },
  { value: '1', label: 'Active' },
  { value: '0', label: 'Inactive' },
]

const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const emptyForm = () => ({
  name: '',
  sku: '',
  price: '',
  stock: '',
  status: 1,
  featured: false,
  best_seller: false,
})

export default function AdminProducts() {
  const qc = useQueryClient()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'products', search, statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (statusFilter) params.set('status', statusFilter)
      const res = await fetch(`${API_URL}/admin/products?${params}`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const mutate = useMutation({
    mutationFn: async (payload) => {
      const isEdit = !!editingId
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `${API_URL}/admin/products/${editingId}` : `${API_URL}/admin/products`
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          ...payload,
          stock_quantity: parseInt(payload.stock, 10) || 0,
          price: parseFloat(payload.price) || 0,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Operation failed')
      }
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'products'])
      setShowModal(false)
      setEditingId(null)
      setForm(emptyForm())
      toast.success(editingId ? 'Product updated' : 'Product created')
    },
    onError: (e) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/products/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'products'])
      toast.success('Product deleted')
    },
  })

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm())
    setShowModal(true)
  }

  const openEdit = (row) => {
    setEditingId(row.id)
    setForm({
      name: row.name ?? '',
      sku: row.sku ?? '',
      price: String(row.price ?? ''),
      stock: String(row.stock_quantity ?? ''),
      status: String(row.status ?? 1),
      featured: Boolean(row.featured),
      best_seller: Boolean(row.best_seller),
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this product?')) return
    deleteMut.mutate(id)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-display font-bold text-gray-900">Products</h1>
        <Button onClick={openCreate} leftIcon={<Plus className="w-4 h-4" />}>Add Product</Button>
      </div>

      <Card className="p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={STATUS_OPTIONS} />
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
                  {['Product', 'SKU', 'Price', 'Stock', 'Status', 'Featured', 'Best Seller', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={8} className="p-6"><EmptyState preset="noProducts" actionLabel="Add Product" action={openCreate} /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.name || `Product #${row.id}`}</td>
                    <td className="px-3 py-3 text-gray-500 font-mono text-xs">{row.sku || '—'}</td>
                    <td className="px-3 py-3 text-gray-900">{formatPrice(row.price)}</td>
                    <td className="px-3 py-3">
                      <span className={Number(row.stock_quantity) <= 0 ? 'text-red-600 font-semibold' : 'text-gray-700'}>
                        {row.stock_quantity ?? 0}
                      </span>
                    </td>
                    <td className="px-3 py-3"><Badge variant={Number(row.status) ? 'success' : 'danger'} size="sm" dot>{String(row.status)}</Badge></td>
                    <td className="px-3 py-3 text-gray-500">{row.featured ? '⭐' : '—'}</td>
                    <td className="px-3 py-3 text-gray-500">{row.best_seller ? '🔥' : '—'}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" ariaLabel="View"><Eye className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" ariaLabel="Edit" onClick={() => openEdit(row)}><Edit3 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" ariaLabel="Delete" onClick={() => handleDelete(row.id)}><Trash2 className="w-4 h-4 text-red-600" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null); }} title={editingId ? 'Edit Product' : 'Add Product'} size="lg">
        <form
          onSubmit={(e) => { e.preventDefault(); mutate.mutate(form) }}
          className="space-y-4"
        >
          {['name', 'sku', 'price', 'stock'].map((field) => (
            <Input
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1).replace('_', ' ')}
              value={(form[field] ?? '')}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              required={['name', 'price'].includes(field)}
              type={field === 'price' || field === 'stock' ? 'number' : 'text'}
              step={field === 'price' ? '0.01' : undefined}
            />
          ))}
          <Select
            label="Status"
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
            options={[
              { value: '1', label: 'Active' },
              { value: '0', label: 'Inactive' },
            ]}
          />
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} /> Featured
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={form.best_seller} onChange={(e) => setForm((f) => ({ ...f, best_seller: e.target.checked }))} /> Best Seller
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" loading={mutate.isPending}>{editingId ? 'Save Changes' : 'Create Product'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
