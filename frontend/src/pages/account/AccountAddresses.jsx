import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { API_URL } from '../../utils/constants'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import Skeleton from '../../components/ui/Skeleton'
import EmptyState from '../../components/ui/EmptyState'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import { useToast } from '../../components/ui/Toast'
import { MapPin, Plus, Pencil, Trash2, Loader2, CheckCircle2 } from 'lucide-react'

function getAuthHeaders() {
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const defaultForm = {
  type: 'home',
  first_name: '',
  last_name: '',
  company_name: '',
  address_line_1: '',
  address_line_2: '',
  city: '',
  state: '',
  postal_code: '',
  country: '',
  phone: '',
  is_default: false,
}

export default function AccountAddresses() {
  const queryClient = useQueryClient()
  const toast = useToast()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [form, setForm] = useState(defaultForm)

  const { data, isLoading, error } = useQuery({
    queryKey: ['customer', 'addresses'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/customer/addresses`, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) throw new Error('Failed to fetch addresses')
      return res.json()
    },
  })

  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch(`${API_URL}/customer/addresses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || err.message || 'Failed to add address')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['customer', 'addresses'])
      toast.success('Address added successfully')
      closeModal()
    },
    onError: (err) => toast.error(err.message || 'Failed to add address'),
  })

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await fetch(`${API_URL}/customer/addresses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || err.message || 'Failed to update address')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['customer', 'addresses'])
      toast.success('Address updated successfully')
      closeModal()
    },
    onError: (err) => toast.error(err.message || 'Failed to update address'),
  })

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/customer/addresses/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || err.message || 'Failed to delete address')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['customer', 'addresses'])
      toast.success('Address removed successfully')
    },
    onError: (err) => toast.error(err.message || 'Failed to delete address'),
  })

  const openAddModal = () => {
    setEditingAddress(null)
    setForm({ ...defaultForm, type: 'home' })
    setIsModalOpen(true)
  }

  const openEditModal = (address) => {
    setEditingAddress(address)
    setForm({
      type: address.type || 'home',
      first_name: address.first_name || '',
      last_name: address.last_name || '',
      company_name: address.company_name || '',
      address_line_1: address.address_line_1 || '',
      address_line_2: address.address_line_2 || '',
      city: address.city || '',
      state: address.state || '',
      postal_code: address.postal_code || '',
      country: address.country || '',
      phone: address.phone || '',
      is_default: address.is_default || false,
    })
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingAddress(null)
    setForm(defaultForm)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.first_name.trim() || !form.last_name.trim()) {
      toast.error('First and last name are required')
      return
    }
    if (editingAddress) {
      updateMutation.mutate({ id: editingAddress.id, payload: form })
    } else {
      createMutation.mutate(form)
    }
  }

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      deleteMutation.mutate(id)
    }
  }

  const addresses = data?.data || data?.results || []

  const getFullLocation = (addr) => {
    const parts = [addr.address_line_1, addr.city, addr.state, addr.country].filter(Boolean)
    return parts.join(', ')
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">My Addresses</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your shipping and billing addresses.</p>
        </div>
        <Button onClick={openAddModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Address
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <div className="p-5 space-y-3">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card>
          <div className="p-6 text-center">
            <p className="text-danger">Failed to load addresses. Please try again.</p>
          </div>
        </Card>
      ) : !addresses.length ? (
        <Card>
          <EmptyState
            icon={MapPin}
            title="No addresses saved"
            description="Add a shipping or billing address to get started."
            action={() => openAddModal()}
            actionLabel="Add Address"
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <Card key={address.id} className="relative">
              <div className="p-5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-gray-900">
                        {address.first_name} {address.last_name}
                      </p>
                      <Badge variant={address.is_default ? 'success' : 'info'} size="sm" dot>
                        {address.is_default ? 'Default' : address.type || 'Other'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                      {getFullLocation(address)}
                    </p>
                    {address.postal_code && (
                      <p className="text-xs text-gray-400 mt-1">{address.postal_code}</p>
                    )}
                    {address.phone && (
                      <p className="text-xs text-gray-400 mt-0.5">{address.phone}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditModal(address)}
                    aria-label="Edit address"
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(address.id)}
                    disabled={deleteMutation.isPending}
                    aria-label="Delete address"
                  >
                    <Trash2 className="w-4 h-4 text-danger" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingAddress ? 'Edit Address' : 'Add Address'}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="First Name"
              value={form.first_name}
              onChange={(e) => updateField('first_name', e.target.value)}
              required
            />
            <Input
              label="Last Name"
              value={form.last_name}
              onChange={(e) => updateField('last_name', e.target.value)}
              required
            />
          </div>

          <Input
            label="Address Line 1"
            value={form.address_line_1}
            onChange={(e) => updateField('address_line_1', e.target.value)}
            required
          />

          <Input
            label="Address Line 2"
            value={form.address_line_2}
            onChange={(e) => updateField('address_line_2', e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="City"
              value={form.city}
              onChange={(e) => updateField('city', e.target.value)}
              required
            />
            <Input
              label="State / Province"
              value={form.state}
              onChange={(e) => updateField('state', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Postal Code"
              value={form.postal_code}
              onChange={(e) => updateField('postal_code', e.target.value)}
            />
            <Input
              label="Country"
              value={form.country}
              onChange={(e) => updateField('country', e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
            <Select
              label="Type"
              value={form.type}
              onChange={(e) => updateField('type', e.target.value)}
              options={[
                { value: 'home', label: 'Home' },
                { value: 'work', label: 'Work' },
                { value: 'other', label: 'Other' },
              ]}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_default}
              onChange={(e) => updateField('is_default', e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
            />
            <span className="text-sm text-gray-700">Set as default address</span>
          </label>

          <div className="flex items-center gap-3 pt-2">
            <Button
              type="submit"
              loading={createMutation.isPending || updateMutation.isPending}
              className="flex-1"
            >
              {editingAddress ? 'Update Address' : 'Add Address'}
            </Button>
            <Button type="button" variant="ghost" onClick={closeModal} disabled={createMutation.isPending || updateMutation.isPending}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
