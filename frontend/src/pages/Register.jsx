import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Globe, Code } from 'lucide-react'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { register as registerApi } from '../services/auth'
import { useAuthStore } from '../store/authStore'
import Button from '../components/ui/Button'

const pageVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const getPasswordStrength = (password) => {
  if (!password) return { label: '', color: '', width: '0%' }
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  if (score <= 1) return { label: 'Weak', color: 'bg-red-500', width: '33%' }
  if (score <= 2) return { label: 'Medium', color: 'bg-amber-500', width: '66%' }
  return { label: 'Strong', color: 'bg-green-500', width: '100%' }
}

export default function Register() {
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const [password, setPassword] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()

  const confirmPassword = watch('confirm_password')

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const onSubmit = async (data) => {
    try {
      await registerApi(data)
      toast.success('Account created successfully! Redirecting...')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      toast.error(err.message || 'Registration failed')
    }
  }

  const strength = getPasswordStrength(password)

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col lg:flex-row"
    >
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 text-center max-w-md">
          <h1 className="text-4xl font-display font-bold mb-4">GhatakShop</h1>
          <p className="text-gray-300 text-lg">Join thousands of happy customers enjoying premium products.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-gray-900">GhatakShop</h1>
            <p className="text-gray-500 mt-2">Premium shopping experience</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold text-gray-900">Create account</h2>
            <p className="text-gray-500 mt-1">Get started with GhatakShop</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                className="input"
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' },
                  })}
                  className="input pl-10"
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                {...register('phone', { required: 'Phone is required' })}
                className="input"
                placeholder="+1 234 567 8900"
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                  onChange: (e) => setPassword(e.target.value),
                })}
                className="input"
                placeholder="Min 8 characters"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
              {password && (
                <div className="mt-2">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-300 ${strength.color}`} style={{ width: strength.width }} />
                  </div>
                  <p className={`text-xs mt-1 font-medium ${strength.label === 'Weak' ? 'text-red-500' : strength.label === 'Medium' ? 'text-amber-500' : 'text-green-500'}`}>
                    {strength.label}
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                {...register('confirm_password', {
                  required: 'Please confirm your password',
                  validate: (val) => val === password || 'Passwords do not match',
                })}
                className="input"
                placeholder="Repeat your password"
              />
              {errors.confirm_password && <p className="text-red-500 text-sm mt-1">{errors.confirm_password.message}</p>}
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input type="checkbox" {...register('terms', { required: 'You must accept the terms' })} className="mt-0.5 rounded border-gray-300 text-accent" />
              <span className="text-sm text-gray-600 leading-snug">
                I agree to the{' '}
                <a href="#" className="text-accent hover:text-accent-light font-medium">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-accent hover:text-accent-light font-medium">Privacy Policy</a>
              </span>
            </label>
            {errors.terms && <p className="text-red-500 text-sm -mt-2">{errors.terms.message}</p>}

            <Button type="submit" disabled={isSubmitting} className="w-full py-3 text-base">
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button type="button" variant="secondary" className="flex items-center justify-center gap-2 py-2.5">
                <Globe className="w-5 h-5" />
                Google
              </Button>
              <Button type="button" variant="secondary" className="flex items-center justify-center gap-2 py-2.5">
                <Code className="w-5 h-5" />
                GitHub
              </Button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-accent hover:text-accent-light font-medium">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
