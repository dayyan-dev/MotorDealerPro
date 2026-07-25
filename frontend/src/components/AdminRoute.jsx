import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function AdminRoute({ children }) {
  const { isAuthenticated, role } = useAuthStore()

  if (!isAuthenticated || role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  return children
}
