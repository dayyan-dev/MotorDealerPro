import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Edit3, Trash2, TicketPercent } from 'lucide-react'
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
  code: '',
  type: 'percentage',
  value: '',
  min_order_amount: '',
  max_order_amount: '',
  usage_limit: '',
  usage_limit_per_user: '',
  starts_at: '',
  expires_at: '',
  status: 1,
})

export default function AdminCoupons() {
  const qc = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'coupons'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/admin/coupons`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const mutate = useMutation({
    mutationFn: async (payload) => {
      const isEdit = !!editingId
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `${API_URL}/admin/coupons/${editingId}` : `${API_URL}/admin/coupons`
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          ...payload,
          value: parseFloat(payload.value) || 0,
          usage_limit: payload.usage_limit ? parseInt(payload.usage_limit, 10) : null,
          usage_limit_per_user: payload.usage_limit_per_user ? parseInt(payload.usage_limit_per_user, 10) : null,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Operation failed')
      }
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'coupons'])
      setShowModal(false)
      setEditingId(null)
      setForm(emptyForm())
      toast.success(editingId ? 'Coupon updated' : 'Coupon created')
    },
    onError: (e) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/coupons/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'coupons'])
      toast.success('Coupon deleted')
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
      code: row.code ?? '',
      type: row.type ?? 'percentage',
      value: String(row.value ?? ''),
      min_order_amount: row.min_order_amount ?? '',
      max_order_amount: row.max_order_amount ?? '',
      usage_limit: row.usage_limit ?? '',
      usage_limit_per_user: row.usage_limit_per_user ?? '',
      starts_at: row.starts_at ? row.starts_at.slice(0, 10) : '',
      expires_at: row.expires_at ? row.expires_at.slice(0, 10) : '',
      status: String(row.status ?? 1),
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this coupon?')) return
    deleteMut.mutate(id)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-display font-bold text-gray-900">Coupons</h1>
        <Button onClick={openCreate} leftIcon={<Plus className="w-4 h-4" />}>Add Coupon</Button>
      </div>

      <Card className="p-4 sm:p-6 space-y-4">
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
                  {['Code', 'Type', 'Value', 'Usage', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={6} className="p-6"><EmptyState preset="noCoupons" actionLabel="Add Coupon" action={openCreate} /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.code}</td>
                    <td className="px-3 py-3 text-gray-500 capitalize">{row.type}</td>
                    <td className="px-3 py-3 text-gray-900">{row.type === 'percentage' ? `${row.value}%` : `$${row.value}`}</td>
                    <td className="px-3 py-3 text-gray-500">{row.used_count ?? 0} / {row.usage_limit || '∞'}</td>
                    <td className="px-3 py-3"><Badge variant={Number(row.status) ? 'success' : 'danger'} size="sm" dot>{String(row.status)}</Badge></td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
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

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null); }} title={editingId ? 'Edit Coupon' : 'Add Coupon'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); mutate.mutate(form) }} className="space-y-4">
          {['code', 'type', 'value', 'min_order_amount', 'max_order_amount', 'usage_limit', 'usage_limit_per_user', 'starts_at', 'expires_at'].map((field) => (
            <Input
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1).replace('_', ' ')}
              value={(form[field] ?? '')}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              type={field === 'value' || field === 'min_order_amount' || field === 'max_order_amount' ? 'number' : field.endsWith('_at') ? 'date' : 'text'}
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
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" loading={mutate.isPending}>{editingId ? 'Save Changes' : 'Create Coupon'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
