import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { API_URL } from '../../utils/constants'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Skeleton from '../../components/ui/Skeleton'
import Input from '../../components/ui/Input'
import { useToast } from '../../components/ui/Toast'
import { User, Mail, Phone, Save, Loader2 } from 'lucide-react'

function getAuthHeaders() {
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const defaultForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  username: '',
}

export default function AccountProfile() {
  const queryClient = useQueryClient()
  const toast = useToast()
  const [form, setForm] = useState(defaultForm)

  const { data, isLoading, error } = useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/auth/profile`, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      })
      if (!res.ok) throw new Error('Failed to fetch profile')
      return res.json()
    },
    onSuccess: (data) => {
      const user = data.data || data.user || data
      setForm({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone: user.phone || '',
        username: user.username || '',
      })
    },
  })

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || err.message || 'Failed to update profile')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['auth', 'profile'])
      toast.success('Profile updated successfully')
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to update profile')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.first_name.trim() || !form.last_name.trim()) {
      toast.error('First and last name are required')
      return
    }
    mutation.mutate(form)
  }

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const user = data?.data || data?.user || data || {}

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Update your personal information and account details.</p>
      </div>

      <Card>
        {isLoading ? (
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <Skeleton className="h-16 w-16 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-56" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
            <Skeleton className="h-11 w-32" />
          </div>
        ) : error ? (
          <div className="p-6 text-center">
            <p className="text-danger">Failed to load profile. Please try again later.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <User className="w-8 h-8 text-accent" />
              </div>
              <div>
                <p className="text-base font-semibold text-gray-900">
                  {user.first_name} {user.last_name}
                </p>
                <p className="text-sm text-gray-500">@{user.username}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="First Name"
                value={form.first_name}
                onChange={(e) => updateField('first_name', e.target.value)}
                leftIcon={<User className="w-5 h-5" />}
                required
              />
              <Input
                label="Last Name"
                value={form.last_name}
                onChange={(e) => updateField('last_name', e.target.value)}
                leftIcon={<User className="w-5 h-5" />}
                required
              />
            </div>

            <Input
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              leftIcon={<Mail className="w-5 h-5" />}
            />

            <Input
              label="Phone Number"
              type="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              leftIcon={<Phone className="w-5 h-5" />}
            />

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="submit"
                loading={mutation.isPending}
                leftIcon={!mutation.isPending && <Save className="w-4 h-4" />}
              >
                {mutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setForm(defaultForm)}
                disabled={mutation.isPending}
              >
                Reset
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  )
}
