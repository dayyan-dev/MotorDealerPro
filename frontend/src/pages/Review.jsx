import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Loader2, ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { formatPrice } from '../utils/formatters'
import { useAuthStore } from '../store/authStore'
import { useProduct } from '../hooks/useProduct'
import { createReview } from '../services/order'
import Button from '../components/ui/Button'
import Skeleton from '../components/ui/Skeleton'
import { toast } from 'react-hot-toast'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: 'easeOut' },
  }),
}

export default function Review() {
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const { id } = useParams()
  const { data: product, isLoading: productLoading } = useProduct(id)

  const [submitting, setSubmitting] = useState(false)
  const [hoveredStar, setHoveredStar] = useState(0)
  const [selectedRating, setSelectedRating] = useState(0)
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    if (!isAuthenticated) navigate('/login', { replace: true })
  }, [isAuthenticated])

  if (!isAuthenticated) return null

  const onSubmit = async (data) => {
    if (selectedRating === 0) {
      toast.error('Please select a rating')
      return
    }
    setSubmitting(true)
    try {
      await createReview(id, {
        rating: selectedRating,
        title: data.title,
        comment: data.comment,
      })
      setSuccess(true)
      toast.success('Review submitted successfully!')
      setTimeout(() => navigate(`/product/${id}`), 1500)
    } catch (err) {
      toast.error(err.message || 'Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6"
        >
          <Star className="w-10 h-10 text-green-600 dark:text-green-400" fill="currentColor" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Review Submitted!</h2>
        <p className="text-gray-500 mb-8">Thank you for your feedback. Redirecting to product page...</p>
      </div>
    )
  }

  if (productLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-8 w-48 rounded-lg mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-gray-500">Product not found.</p>
        <Link to="/shop" className="btn btn-primary mt-4 inline-block">Browse Products</Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-accent flex items-center gap-2 mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-3xl font-display font-bold">Write a Review</h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6 mb-8 flex items-center gap-4"
      >
        {product.images?.[0]?.image && (
          <img src={product.images[0].image} alt={product.name} className="w-20 h-20 object-cover rounded-xl" />
        )}
        <div>
          <h2 className="font-semibold text-lg">{product.name}</h2>
          <p className="text-sm text-gray-500">{product.brand?.name}</p>
          <p className="text-lg font-bold text-accent mt-1">{formatPrice(product.price)}</p>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}>
        <form onSubmit={handleSubmit(onSubmit)} className="card p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Your Rating</label>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => {
                const starValue = i + 1
                const filled = starValue <= (hoveredStar || selectedRating)
                return (
                  <button
                    key={i}
                    type="button"
                    onMouseEnter={() => setHoveredStar(starValue)}
                    onMouseLeave={() => setHoveredStar(0)}
                    onClick={() => setSelectedRating(starValue)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${
                        filled ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'
                      }`}
                      fill={filled ? 'currentColor' : 'none'}
                    />
                  </button>
                )
              })}
              {selectedRating > 0 && (
                <span className="ml-3 text-sm text-gray-500">{selectedRating}/5</span>
              )}
            </div>
            {selectedRating === 0 && <p className="text-red-500 text-sm mt-2">Please select a rating</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Review Title*</label>
            <input
              {...register('title', { required: 'Review title is required' })}
              className="input"
              placeholder="Summarize your experience"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Your Review*</label>
            <textarea
              {...register('comment', { required: 'Review comment is required', minLength: { value: 10, message: 'Please write at least 10 characters' } })}
              className="input"
              rows={5}
              placeholder="Share your experience with this product..."
            />
            {errors.comment && <p className="text-red-500 text-sm mt-1">{errors.comment.message}</p>}
          </div>

          <Button type="submit" loading={submitting} className="w-full">Submit Review</Button>
        </form>
      </motion.div>
    </div>
  )
}
