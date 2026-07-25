import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, FolderTree, Tag, Truck, TicketPercent, Users, Star, Settings, Sliders, Images, FileText, LogOut, Store } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'
import { API_URL } from '../utils/constants'
import { api } from '../services/api'
import { useEffect } from 'react'

const adminNav = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/products', icon: Package, label: 'Products' },
  { to: '/admin/categories', icon: FolderTree, label: 'Categories' },
  { to: '/admin/brands', icon: Tag, label: 'Brands' },
  { to: '/admin/orders', icon: FileText, label: 'Orders' },
  { to: '/admin/customers', icon: Users, label: 'Customers' },
  { to: '/admin/coupons', icon: TicketPercent, label: 'Coupons' },
  { to: '/admin/banners', icon: Images, label: 'Banners' },
  { to: '/admin/sliders', icon: Sliders, label: 'Sliders' },
  { to: '/admin/reviews', icon: Star, label: 'Reviews' },
  { to: '/admin/shipping-zones', icon: Truck, label: 'Shipping' },
  { to: '/admin/taxes', icon: FileText, label: 'Taxes' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
    } catch {
      // best effort logout
    } finally {
      logout()
      toast.success('Logged out successfully')
      navigate('/login', { replace: true })
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed inset-y-0 left-0 z-30">
        <div className="h-16 flex items-center gap-2 px-6 border-b border-gray-100">
          <Store className="w-6 h-6 text-accent" />
          <span className="font-display font-bold text-lg">GhatakShop</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {adminNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin/dashboard'}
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
