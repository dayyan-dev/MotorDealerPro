import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MapPin, Briefcase, Trash2, Edit2, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { getAddresses, createAddress, updateAddress, deleteAddress } from '../services/order'
import { useAuthStore } from '../store/authStore'
import Button from '../components/ui/Button'
import Skeleton from '../components/ui/Skeleton'
import Modal from '../components/ui/Modal'
import { toast } from 'react-hot-toast'

const TYPE_ICONS = { shipping: MapPin, billing: Briefcase }

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.35, ease: 'easeOut' },
  }),
}

export default function Addresses() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()

  const [addresses, setAddresses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [showDelete, setShowDelete] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [submitLoading, setSubmitLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const fetchAddresses = async () => {
    try {
      const data = await getAddresses()
      setAddresses(data.data || data || [])
    } catch {
      setAddresses([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login', { replace: true }); return }
    fetchAddresses()
  }, [])

  const onNew = () => {
    setEditing(null)
    setShowForm(true)
    reset({
      type: 'shipping',
      is_default: false,
    })
  }

  const onEdit = (addr) => {
    setEditing(addr)
    setShowForm(true)
    reset({
      type: addr.type || 'shipping',
      first_name: addr.first_name || '',
      last_name: addr.last_name || '',
      address_line_1: addr.address_line_1 || '',
      address_line_2: addr.address_line_2 || '',
      city: addr.city || '',
      state: addr.state || '',
      postal_code: addr.postal_code || '',
      country: addr.country || '',
      phone: addr.phone || '',
      is_default: !!addr.is_default,
    })
  }

  const onSubmit = async (data) => {
    setSubmitLoading(true)
    try {
      if (editing) {
        await updateAddress(editing.id, data)
        toast.success('Address updated successfully')
      } else {
        await createAddress(data)
        toast.success('Address added successfully')
      }
      setShowForm(false)
      setEditing(null)
      reset()
      fetchAddresses()
    } catch (err) {
      toast.error(err.message || 'Failed to save address')
    } finally {
      setSubmitLoading(false)
    }
  }

  const confirmDelete = async () => {
    if (!showDelete) return
    setDeleteLoading(true)
    try {
      await deleteAddress(showDelete.id)
      toast.success('Address deleted')
      setShowDelete(null)
      fetchAddresses()
    } catch (err) {
      toast.error(err.message || 'Failed to delete address')
    } finally {
      setDeleteLoading(false)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold">My Addresses</h1>
        {!showForm && (
          <button onClick={onNew} className="btn btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Address
          </button>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="card p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg">{editing ? 'Edit Address' : 'New Address'}</h3>
              <button onClick={() => { setShowForm(false); setEditing(null); reset() }} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name*</label>
                  <input {...register('first_name', { required: 'First name is required' })} className="input" placeholder="John" />
                  {errors.first_name && <p className="text-red-500 text-sm mt-1">{errors.first_name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name*</label>
                  <input {...register('last_name', { required: 'Last name is required' })} className="input" placeholder="Doe" />
                  {errors.last_name && <p className="text-red-500 text-sm mt-1">{errors.last_name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Type*</label>
                  <select {...register('type', { required: true })} className="input">
                    <option value="shipping">Shipping</option>
                    <option value="billing">Billing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input {...register('phone')} className="input" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address Line 1*</label>
                <input {...register('address_line_1', { required: 'Address line 1 is required' })} className="input" placeholder="Street address" />
                {errors.address_line_1 && <p className="text-red-500 text-sm mt-1">{errors.address_line_1.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address Line 2</label>
                <input {...register('address_line_2')} className="input" placeholder="Apt, suite, unit, etc." />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">City*</label>
                  <input {...register('city', { required: 'City is required' })} className="input" />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">State*</label>
                  <input {...register('state', { required: 'State is required' })} className="input" />
                  {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Postal Code*</label>
                  <input {...register('postal_code', { required: 'Postal code is required' })} className="input" />
                  {errors.postal_code && <p className="text-red-500 text-sm mt-1">{errors.postal_code.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Country*</label>
                <input {...register('country', { required: 'Country is required' })} className="input" />
                {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>}
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_default" {...register('is_default')} className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent" />
                <label htmlFor="is_default" className="text-sm text-gray-600 dark:text-gray-300">Set as default address</label>
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" loading={submitLoading}>{editing ? 'Update Address' : 'Add Address'}</Button>
                <Button type="button" variant="secondary" onClick={() => { setShowForm(false); setEditing(null); reset() }}>Cancel</Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-2xl" />
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <div className="text-center py-20 card">
          <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <MapPin className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">No addresses yet</h2>
          <p className="text-gray-500 mb-6">Add a shipping or billing address to get started.</p>
          <button onClick={onNew} className="btn btn-primary">Add Address</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {addresses.map((addr, i) => {
              const Icon = TYPE_ICONS[addr.type] || MapPin
              return (
                <motion.div
                  key={addr.id}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="card p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium capitalize">
                            {addr.type}
                          </span>
                          {addr.is_default && (
                            <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full font-medium">Default</span>
                          )}
                        </div>
                        <p className="font-semibold text-sm">
                          {addr.first_name} {addr.last_name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                          {addr.address_line_1}
                          {addr.address_line_2 && <>, {addr.address_line_2}</>}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {addr.city}, {addr.state} {addr.postal_code}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{addr.country}</p>
                        {addr.phone && <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => onEdit(addr)} className="p-2 text-accent hover:bg-accent/10 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setShowDelete(addr)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}

      <Modal isOpen={!!showDelete} onClose={() => setShowDelete(null)} title="Delete Address">
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Are you sure you want to delete this address? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={confirmDelete} loading={deleteLoading}>Delete</Button>
          <Button variant="secondary" onClick={() => setShowDelete(null)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  )
}
