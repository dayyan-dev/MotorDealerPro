import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Edit3, Trash2, FileText } from 'lucide-react'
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

const emptyForm = () => ({
  name: '',
  rate: '',
  type: 'percentage',
  country: '',
  state: '',
  postal_code: '',
  status: 1,
})

export default function AdminTaxes() {
  const qc = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'taxes'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/admin/taxes`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const mutate = useMutation({
    mutationFn: async (payload) => {
      const isEdit = !!editingId
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `${API_URL}/admin/taxes/${editingId}` : `${API_URL}/admin/taxes`
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          ...payload,
          rate: parseFloat(payload.rate) || 0,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Operation failed')
      }
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'taxes'])
      setShowModal(false)
      setEditingId(null)
      setForm(emptyForm())
      toast.success(editingId ? 'Tax updated' : 'Tax created')
    },
    onError: (e) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/taxes/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'taxes'])
      toast.success('Tax deleted')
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
      rate: String(row.rate ?? ''),
      type: row.type ?? 'percentage',
      country: row.country ?? '',
      state: row.state ?? '',
      postal_code: row.postal_code ?? '',
      status: String(row.status ?? 1),
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this tax?')) return
    deleteMut.mutate(id)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-display font-bold text-gray-900">Taxes</h1>
        <Button onClick={openCreate} leftIcon={<Plus className="w-4 h-4" />}>Add Tax</Button>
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
                  {['Name', 'Rate', 'Type', 'Country', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={6} className="p-6"><EmptyState preset="noTaxes" actionLabel="Add Tax" action={openCreate} /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.name}</td>
                    <td className="px-3 py-3 text-gray-700">{row.rate}%</td>
                    <td className="px-3 py-3 text-gray-500 capitalize">{row.type}</td>
                    <td className="px-3 py-3 text-gray-500">{row.country || '—'}</td>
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

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null); }} title={editingId ? 'Edit Tax' : 'Add Tax'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); mutate.mutate(form) }} className="space-y-4">
          {['name', 'rate', 'country', 'state', 'postal_code'].map((field) => (
            <Input
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1).replace('_', ' ')}
              value={(form[field] ?? '')}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              required={['name', 'rate'].includes(field)}
              type={field === 'rate' ? 'number' : 'text'}
            />
          ))}
          <Select
            label="Type"
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            options={[
              { value: 'percentage', label: 'Percentage' },
              { value: 'fixed', label: 'Fixed' },
            ]}
          />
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
            <Button type="submit" loading={mutate.isPending}>{editingId ? 'Save Changes' : 'Create Tax'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
