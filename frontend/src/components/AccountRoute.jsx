import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function AccountRoute({ children }) {
  const { isAuthenticated, role } = useAuthStore()

  if (!isAuthenticated || role !== 'customer') {
    return <Navigate to="/login" replace />
  }

  return children
}
