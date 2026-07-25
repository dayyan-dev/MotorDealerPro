import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Edit3, Trash2, Sliders } from 'lucide-react'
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
  title: '',
  subtitle: '',
  image: '',
  link: '',
  button_text: '',
  position: 'home',
  status: 1,
  sort_order: 0,
})

export default function AdminSliders() {
  const qc = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const fileRef = useState(null)
  const fileInput = fileRef[0]
  const setFileInput = fileRef[1]

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'sliders'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/admin/sliders`, { headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    },
  })

  const items = data?.data ?? data ?? []

  const mutate = useMutation({
    mutationFn: async (payload) => {
      const isEdit = !!editingId
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `${API_URL}/admin/sliders/${editingId}` : `${API_URL}/admin/sliders`
      const res = await fetch(url, {
        method,
        headers: { ...getAuthHeaders() },
        body: payload,
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Operation failed')
      }
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'sliders'])
      setShowModal(false)
      setEditingId(null)
      setForm(emptyForm())
      toast.success(editingId ? 'Slider updated' : 'Slider created')
    },
    onError: (e) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/admin/sliders/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      qc.invalidateQueries(['admin', 'sliders'])
      toast.success('Slider deleted')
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
      title: row.title ?? '',
      subtitle: row.subtitle ?? '',
      link: row.link ?? '',
      button_text: row.button_text ?? '',
      position: row.position ?? 'home',
      status: String(row.status ?? 1),
      sort_order: String(row.sort_order ?? 0),
    })
    setShowModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('title', form.title)
    formData.append('subtitle', form.subtitle)
    formData.append('link', form.link)
    formData.append('button_text', form.button_text)
    formData.append('position', form.position)
    formData.append('status', String(form.status))
    formData.append('sort_order', String(form.sort_order))
    const file = fileInput?.files?.[0]
    if (file) formData.append('image', file)
    mutate.mutate(formData)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this slider?')) return
    deleteMut.mutate(id)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-display font-bold text-gray-900">Sliders</h1>
        <Button onClick={openCreate} leftIcon={<Plus className="w-4 h-4" />}>Add Slider</Button>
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
                  {['Title', 'Position', 'Status', 'Sort', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={5} className="p-6"><EmptyState preset="noSliders" actionLabel="Add Slider" action={openCreate} /></td></tr>
                ) : items.map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.title}</td>
                    <td className="px-3 py-3 text-gray-500 capitalize">{row.position}</td>
                    <td className="px-3 py-3"><Badge variant={Number(row.status) ? 'success' : 'danger'} size="sm" dot>{String(row.status)}</Badge></td>
                    <td className="px-3 py-3 text-gray-500">{row.sort_order}</td>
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

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null); if (fileInput) fileInput.value = ''; }} title={editingId ? 'Edit Slider' : 'Add Slider'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {['title', 'subtitle', 'link', 'button_text', 'position', 'sort_order'].map((field) => (
            <Input
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1).replace('_', ' ')}
              value={(form[field] ?? '')}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              type={field === 'sort_order' ? 'number' : 'text'}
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <input
              ref={setFileInput}
              type="file"
              accept="image/*"
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0]?.name || '' }))}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" loading={mutate.isPending}>{editingId ? 'Save Changes' : 'Create Slider'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
