import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Edit3, Trash2, Users, Shield, ShieldOff } from 'lucide-react'
import { API_URL } from '../../utils/constants'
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

export default function AdminCustomers() {
  const qc = useQueryClient()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', status: '1' })

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      params.set('role', 'customer')
      const res = await fetch(`${API_URL}/admin/users?${params}`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const mutate = useMutation({
    mutationFn: async (payload) => {
      const isEdit = !!editingId
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `${API_URL}/admin/users/${editingId}` : `${API_URL}/admin/users`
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
      qc.invalidateQueries(['admin', 'users'])
      setShowModal(false)
      setEditingId(null)
      setForm({ name: '', email: '', password: '', role: 'customer', status: '1' })
      toast.success(editingId ? 'Customer updated' : 'Customer created')
    },
    onError: (e) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/users/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'users'])
      toast.success('Customer deleted')
    },
  })

  const openCreate = () => {
    setEditingId(null)
    setForm({ name: '', email: '', password: '', role: 'customer', status: '1' })
    setShowModal(true)
  }

  const openEdit = (row) => {
    setEditingId(row.id)
    setForm({
      name: row.name ?? '',
      email: row.email ?? '',
      password: '',
      role: row.role ?? 'customer',
      status: String(row.status ?? 1),
    })
    setShowModal(true)
  }

  const openToggle = (row) => {
    setEditingId(row.id)
    setForm({
      name: row.name ?? '',
      email: row.email ?? '',
      password: '',
      role: row.role ?? 'customer',
      status: row.status ? '1' : '0',
    })
    setShowModal(true)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-display font-bold text-gray-900">Customers</h1>
        <Button onClick={openCreate} leftIcon={<Users className="w-4 h-4" />}>Add Customer</Button>
      </div>

      <Card className="p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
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
                  {['Name', 'Email', 'Role', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={5} className="p-6"><EmptyState preset="noCustomers" actionLabel="Add Customer" action={openCreate} /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.name}</td>
                    <td className="px-3 py-3 text-gray-500">{row.email}</td>
                    <td className="px-3 py-3 text-gray-500 capitalize">{row.role}</td>
                    <td className="px-3 py-3"><Badge variant={Number(row.status) ? 'success' : 'danger'} size="sm" dot>{String(row.status)}</Badge></td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" ariaLabel="Toggle" onClick={() => openToggle(row)}>
                          {Number(row.status) ? <ShieldOff className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                        </Button>
                        <Button variant="ghost" size="sm" ariaLabel="Edit" onClick={() => openEdit(row)}><Edit3 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" ariaLabel="Delete" onClick={() => { if (window.confirm('Delete this customer?')) deleteMut.mutate(row.id); }}><Trash2 className="w-4 h-4 text-red-600" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null); }} title={editingId ? 'Edit Customer' : 'Add Customer'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); mutate.mutate(form) }} className="space-y-4">
          {['name', 'email', 'password', 'role'].map((field) => (
            <Input
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              value={(form[field] ?? '')}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              required={['name', 'email'].includes(field)}
              type={field === 'email' ? 'email' : field === 'password' ? 'password' : 'text'}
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
            <Button type="submit" loading={mutate.isPending}>{editingId ? 'Save Changes' : 'Create Customer'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
