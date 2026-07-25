import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, ChevronLeft, ChevronRight, Loader2, Package, Truck, CreditCard, ClipboardList } from 'lucide-react'
import toast from 'react-hot-toast'
import { createOrder, getAddresses } from '../services/order'
import { useCart } from '../hooks/useCart'
import { useAuthStore } from '../store/authStore'
import { formatPrice } from '../utils/formatters'
import { generateOrderNumber } from '../utils/formatters'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

const steps = [
  { id: 1, name: 'Shipping', icon: Truck },
  { id: 2, name: 'Delivery', icon: Package },
  { id: 3, name: 'Payment', icon: CreditCard },
  { id: 4, name: 'Review', icon: ClipboardList },
]

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export default function Checkout() {
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const { items, clearCart } = useCart()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const [step, setStep] = useState(1)
  const [shippingMethod, setShippingMethod] = useState('free')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [saveAddress, setSaveAddress] = useState(false)
  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  const { register, handleSubmit, trigger, getValues, formState: { errors } } = useForm()

  const { data: savedAddresses = [] } = useQuery({
    queryKey: ['addresses'],
    queryFn: getAddresses,
    enabled: isAuthenticated,
    retry: false,
  })

  const addressesList = Array.isArray(savedAddresses)
    ? savedAddresses
    : Array.isArray(savedAddresses?.data)
      ? savedAddresses.data
      : []

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = shippingMethod === 'express' ? 9.99 : subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.1
  const total = subtotal + tax + shippingCost

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } })
    } else if (items.length === 0 && !success) {
      navigate('/cart')
    }
  }, [isAuthenticated, items.length, success, navigate, location])

  if (!isAuthenticated || (items.length === 0 && !success)) {
    return null
  }

  const nextStep = async () => {
    let fields = []
    if (step === 1 && !selectedAddressId) {
      fields = ['first_name', 'last_name', 'address_line_1', 'city', 'state', 'postal_code', 'country', 'phone']
    }
    const valid = await trigger(fields)
    if (valid || fields.length === 0) {
      setStep((s) => Math.min(s + 1, 4))
    }
  }

  const prevStep = () => setStep((s) => Math.max(s - 1, 1))

  const onPlaceOrder = async (data) => {
    setLoading(true)
    try {
      const orderNum = generateOrderNumber()
      await createOrder({
        ...data,
        order_number: orderNum,
        shipping_method: shippingMethod,
        payment_method: paymentMethod,
        shipping_amount: shippingCost,
        tax_amount: tax,
        total,
        items: items.map((item) => ({ product_id: item.id, quantity: item.quantity, price: item.price })),
      })
      clearCart()
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      setOrderNumber(orderNum)
      setSuccess(true)
      toast.success('Order placed successfully!')
    } catch (err) {
      toast.error(err.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6"
        >
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">Order Placed!</h2>
          <p className="text-gray-500 mb-2">Your order number is:</p>
          <p className="text-xl font-bold text-accent mb-8">{orderNumber}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => navigate('/orders')}>View Orders</Button>
            <Button variant="secondary" onClick={() => navigate('/shop')}>Continue Shopping</Button>
          </div>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/cart" className="hover:text-accent">Cart</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">Checkout</span>
      </nav>

      <h1 className="text-3xl font-display font-bold mb-8">Checkout</h1>

      <div className="flex items-center justify-center mb-10">
        {steps.map((s, i) => (
          <div key={s.id} className="flex items-center">
            <div className="flex items-center gap-2 sm:gap-3">
              <motion.div
                animate={{
                  scale: step >= s.id ? 1.1 : 1,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= s.id ? 'bg-accent text-white' : 'bg-gray-100 text-gray-400'
                }`}
              >
                {step > s.id ? <Check className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
              </motion.div>
              <span className={`hidden sm:block text-sm font-medium whitespace-nowrap ${step >= s.id ? 'text-gray-900' : 'text-gray-400'}`}>
                {s.name}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-8 sm:w-16 h-1 bg-gray-100 rounded-full mx-1 sm:mx-2 overflow-hidden">
                <motion.div
                  className="h-full bg-accent rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: step > s.id ? '100%' : '0%' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onPlaceOrder)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card p-6 sm:p-8">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <h3 className="font-semibold text-lg">Shipping Address</h3>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="save_address"
                      checked={saveAddress}
                      onChange={(e) => setSaveAddress(e.target.checked)}
                      className="rounded border-gray-300 text-accent"
                    />
                    <label htmlFor="save_address" className="text-sm text-gray-600 cursor-pointer select-none">
                      Save as default address
                    </label>
                  </div>

                  {addressesList.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium mb-1">Or choose a saved address</label>
                      <select
                        value={selectedAddressId}
                        onChange={(e) => setSelectedAddressId(e.target.value)}
                        className="input"
                      >
                        <option value="">Enter new address</option>
                        {addressesList.map((addr) => (
                          <option key={addr.id} value={addr.id}>
                            {addr.address_line_1}, {addr.city}, {addr.postal_code}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {!selectedAddressId && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">First Name</label>
                          <input {...register('first_name', { required: 'First name is required' })} className="input" />
                          {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Last Name</label>
                          <input {...register('last_name', { required: 'Last name is required' })} className="input" />
                          {errors.last_name && <p className="text-red-500 text-xs mt-1">{errors.last_name.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Address Line 1</label>
                        <input {...register('address_line_1', { required: 'Address is required' })} className="input" placeholder="Street address" />
                        {errors.address_line_1 && <p className="text-red-500 text-xs mt-1">{errors.address_line_1.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Address Line 2</label>
                        <input {...register('address_line_2')} className="input" placeholder="Apartment, suite, unit, etc." />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">City</label>
                          <input {...register('city', { required: 'City is required' })} className="input" />
                          {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">State</label>
                          <input {...register('state', { required: 'State is required' })} className="input" />
                          {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Postal Code</label>
                          <input {...register('postal_code', { required: 'Postal code is required' })} className="input" />
                          {errors.postal_code && <p className="text-red-500 text-xs mt-1">{errors.postal_code.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Country</label>
                          <input {...register('country', { required: 'Country is required' })} className="input" />
                          {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Phone</label>
                        <input type="tel" {...register('phone', { required: 'Phone is required' })} className="input" />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <Button type="button" onClick={nextStep} className="flex items-center gap-2">
                      Continue <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <h3 className="font-semibold text-lg">Delivery Method</h3>
                  <div className="space-y-3">
                    <motion.label
                      whileHover={{ scale: 1.01 }}
                      className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-colors ${
                        shippingMethod === 'free' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" value="free" checked={shippingMethod === 'free'} onChange={(e) => setShippingMethod(e.target.value)} />
                        <div>
                          <p className="font-medium">Standard Shipping</p>
                          <p className="text-xs text-gray-500">5-7 business days</p>
                        </div>
                      </div>
                      <span className="font-semibold text-green-600">Free</span>
                    </motion.label>
                    <motion.label
                      whileHover={{ scale: 1.01 }}
                      className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-colors ${
                        shippingMethod === 'express' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" value="express" checked={shippingMethod === 'express'} onChange={(e) => setShippingMethod(e.target.value)} />
                        <div>
                          <p className="font-medium">Express Shipping</p>
                          <p className="text-xs text-gray-500">1-2 business days</p>
                        </div>
                      </div>
                      <span className="font-semibold">{formatPrice(9.99)}</span>
                    </motion.label>
                  </div>
                  <div className="flex justify-between pt-2">
                    <Button type="button" variant="secondary" onClick={prevStep} className="flex items-center gap-2">
                      <ChevronLeft className="w-4 h-4" /> Back
                    </Button>
                    <Button type="button" onClick={nextStep} className="flex items-center gap-2">
                      Continue <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <h3 className="font-semibold text-lg">Payment Method</h3>
                  <div className="space-y-3">
                    <motion.label
                      whileHover={{ scale: 1.01 }}
                      className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-colors ${
                        paymentMethod === 'cod' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} />
                        <div>
                          <p className="font-medium">Cash on Delivery</p>
                          <p className="text-xs text-gray-500">Pay when you receive your order</p>
                        </div>
                      </div>
                    </motion.label>
                    <motion.label
                      whileHover={{ scale: 1.01 }}
                      className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-colors ${
                        paymentMethod === 'card' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} />
                        <div>
                          <p className="font-medium">Credit / Debit Card</p>
                          <p className="text-xs text-gray-500">Pay securely online</p>
                        </div>
                      </div>
                      <Badge variant="accent">Coming soon</Badge>
                    </motion.label>
                  </div>
                  <div className="flex justify-between pt-2">
                    <Button type="button" variant="secondary" onClick={prevStep} className="flex items-center gap-2">
                      <ChevronLeft className="w-4 h-4" /> Back
                    </Button>
                    <Button type="button" onClick={nextStep} className="flex items-center gap-2">
                      Continue <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="font-semibold text-lg">Review Your Order</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Items</h4>
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                            <div className="flex items-center gap-4">
                              <img src={item.image || '/placeholder-product.jpg'} alt={item.name} className="w-14 h-14 object-cover rounded-xl" />
                              <div>
                                <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                                <p className="text-xs text-gray-500">Qty: {item.quantity} x {formatPrice(item.price)}</p>
                              </div>
                            </div>
                            <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Shipping Address</h4>
                      {selectedAddressId && addressesList.find((a) => a.id == selectedAddressId) ? (
                        <p className="text-sm text-gray-600">
                          {addressesList.find((a) => a.id == selectedAddressId).first_name} {addressesList.find((a) => a.id == selectedAddressId).last_name},{' '}
                          {addressesList.find((a) => a.id == selectedAddressId).address_line_1},{' '}
                          {addressesList.find((a) => a.id == selectedAddressId).city}, {addressesList.find((a) => a.id == selectedAddressId).postal_code}
                        </p>
                      ) : (
                        <div className="text-sm text-gray-600 space-y-0.5">
                          <p>{getValues('first_name')} {getValues('last_name')}</p>
                          <p>{getValues('address_line_1')}</p>
                          {getValues('address_line_2') && <p>{getValues('address_line_2')}</p>}
                          <p>{getValues('city')}, {getValues('state')} {getValues('postal_code')}</p>
                          <p>{getValues('country')}</p>
                          <p>{getValues('phone')}</p>
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Payment</h4>
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700">
                        {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit / Debit Card'}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <Button type="button" variant="secondary" onClick={prevStep} className="flex items-center gap-2">
                        <ChevronLeft className="w-4 h-4" /> Back
                      </Button>
                      <Button type="submit" disabled={loading} className="flex items-center gap-2 min-w-[140px]">
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Placing...
                          </>
                        ) : (
                          'Place Order'
                        )}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24 space-y-4">
              <h3 className="font-semibold text-lg">Order Summary</h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.image || '/placeholder-product.jpg'} alt={item.name} className="w-12 h-12 object-cover rounded-xl" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? <span className="text-green-600">Free</span> : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </motion.div>
  )
}
