import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { resetPassword as resetPasswordApi } from '../services/auth'
import Button from '../components/ui/Button'

const pageVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const getStrength = (password) => {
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

export default function ResetPassword() {
  const [searchParams] = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [success, setSuccess] = useState(false)
  const [password, setPassword] = useState('')
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm()
  const confirmPassword = watch('password_confirmation')

  const token = searchParams.get('token')

  useEffect(() => {
    if (!token) {
      toast.error('Invalid or missing reset token.')
    }
  }, [token])

  const onSubmit = async (data) => {
    if (!token) return
    try {
      await resetPasswordApi(token, data.password, data.password_confirmation)
      setSuccess(true)
      toast.success('Password reset successfully!')
    } catch (err) {
      toast.error(err.message || 'Failed to reset password')
    }
  }

  const strength = getStrength(password)

  if (!token) {
    return (
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="min-h-screen flex items-center justify-center py-12 px-4"
      >
        <div className="max-w-md w-full">
          <div className="card p-8 text-center">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Invalid Link</h2>
            <p className="text-gray-500 text-sm mb-6">This password reset link is invalid or has expired.</p>
            <Link to="/login" className="btn btn-primary inline-block">Back to Login</Link>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex items-center justify-center py-12 px-4"
    >
      <div className="max-w-md w-full">
        <div className="card p-8">
          {success ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-900">Password Reset</h2>
              <p className="text-gray-500 text-sm">Your password has been reset successfully. You can now sign in with your new password.</p>
              <Link to="/login" className="btn btn-primary inline-block">Go to Login</Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-display font-bold text-gray-900">Reset Password</h2>
                <p className="text-gray-500 text-sm mt-2">Enter your new password below.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...register('password', {
                        required: 'Password is required',
                        minLength: { value: 8, message: 'Password must be at least 8 characters' },
                        onChange: (e) => setPassword(e.target.value),
                      })}
                      className="input pr-10"
                      placeholder="Min 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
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
                    {...register('password_confirmation', {
                      required: 'Please confirm your password',
                      validate: (val) => val === password || 'Passwords do not match',
                    })}
                    className="input"
                    placeholder="Repeat your password"
                  />
                  {errors.password_confirmation && <p className="text-red-500 text-sm mt-1">{errors.password_confirmation.message}</p>}
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full py-3 text-base">
                  {isSubmitting ? 'Resetting...' : 'Reset Password'}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
