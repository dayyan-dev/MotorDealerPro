import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Edit3, Trash2, Settings } from 'lucide-react'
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

export default function AdminSettings() {
  const qc = useQueryClient()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ key: '', value: '', type: 'string' })

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/admin/settings`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/settings/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'settings'])
      toast.success('Setting deleted')
    },
  })

  const mutate = useMutation({
    mutationFn: async (payload) => {
      const isEdit = !!editingId
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `${API_URL}/admin/settings/${editingId}` : `${API_URL}/admin/settings`
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Operation failed')
      }
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'settings'])
      setShowModal(false)
      setEditingId(null)
      setForm({ key: '', value: '', type: 'string' })
      toast.success(editingId ? 'Setting updated' : 'Setting created')
    },
    onError: (e) => toast.error(e.message),
  })

  const openCreate = () => {
    setEditingId(null)
    setForm({ key: '', value: '', type: 'string' })
    setShowModal(true)
  }

  const openEdit = (row) => {
    setEditingId(row.id)
    setForm({
      key: row.key ?? '',
      value: row.value ?? '',
      type: row.type ?? 'string',
    })
    setShowModal(true)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-gray-900">Settings</h1>
        <Button onClick={openCreate} leftIcon={<Settings className="w-4 h-4" />}>Add Setting</Button>
      </div>

      <Card className="p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search settings..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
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
                  {['Key', 'Value', 'Type', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={4} className="p-6"><EmptyState preset="noSettings" /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.key}</td>
                    <td className="px-3 py-3 text-gray-500 truncate max-w-[300px]">{String(row.value ?? '')}</td>
                    <td className="px-3 py-3 text-gray-500 capitalize">{row.type || 'string'}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" ariaLabel="Edit" onClick={() => openEdit(row)}><Edit3 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" ariaLabel="Delete" onClick={() => { if (window.confirm('Delete this setting?')) deleteMut.mutate(row.id); }}><Trash2 className="w-4 h-4 text-red-600" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null); }} title={editingId ? 'Edit Setting' : 'Add Setting'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); mutate.mutate(form) }} className="space-y-4">
          {['key', 'value', 'type'].map((field) => (
            <Input
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              value={(form[field] ?? '')}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              required={['key'].includes(field)}
            />
          ))}
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" loading={mutate.isPending}>{editingId ? 'Save Changes' : 'Create Setting'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
