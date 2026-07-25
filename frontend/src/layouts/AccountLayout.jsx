import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, Heart, User, MapPin, Package, LogOut, Settings, ChevronRight } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'
import { API_URL } from '../utils/constants'
import { api } from '../services/api'
import { useEffect } from 'react'

const customerNav = [
  { to: '/account/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/account/orders', icon: Package, label: 'My Orders' },
  { to: '/account/wishlist', icon: Heart, label: 'Wishlist' },
  { to: '/account/addresses', icon: MapPin, label: 'Addresses' },
  { to: '/account/profile', icon: User, label: 'Profile' },
]

export default function AccountLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  useEffect(() => {
    if (!user || user.role !== 'customer') {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
    } catch {
      // best effort
    } finally {
      logout()
      toast.success('Logged out successfully')
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed inset-y-0 left-0 z-30">
        <div className="h-16 flex items-center gap-2 px-6 border-b border-gray-100">
          <ChevronRight className="w-5 h-5 text-accent rotate-180" />
          <span className="font-display font-bold text-lg">My Account</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {customerNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-6">
        <Outlet />
      </main>
    </div>
  )
}
