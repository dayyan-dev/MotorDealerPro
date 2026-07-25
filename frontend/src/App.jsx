import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import AccountLayout from './layouts/AccountLayout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import Addresses from './pages/Addresses'
import Wishlist from './pages/Wishlist'
import Compare from './pages/Compare'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Search from './pages/Search'
import Categories from './pages/Categories'
import Brands from './pages/Brands'
import Review from './pages/Review'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminCategories from './pages/admin/AdminCategories'
import AdminBrands from './pages/admin/AdminBrands'
import AdminOrders from './pages/admin/AdminOrders'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminCoupons from './pages/admin/AdminCoupons'
import AdminBanners from './pages/admin/AdminBanners'
import AdminSliders from './pages/admin/AdminSliders'
import AdminReviews from './pages/admin/AdminReviews'
import AdminShippingZones from './pages/admin/AdminShippingZones'
import AdminTaxes from './pages/admin/AdminTaxes'
import AdminSettings from './pages/admin/AdminSettings'
import CustomerDashboard from './pages/account/CustomerDashboard'
import AccountOrders from './pages/account/AccountOrders'
import AccountProfile from './pages/account/AccountProfile'
import AccountAddresses from './pages/account/AccountAddresses'
import AccountWishlist from './pages/account/AccountWishlist'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import AccountRoute from './components/AccountRoute'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="categories" element={<Categories />} />
            <Route path="brands" element={<Brands />} />
            <Route path="search" element={<Search />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="compare" element={<Compare />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="review/:id" element={<ProtectedRoute><Review /></ProtectedRoute>} />
            <Route
              path="checkout"
              element={<ProtectedRoute><Checkout /></ProtectedRoute>}
            />
            <Route
              path="orders"
              element={<ProtectedRoute><Orders /></ProtectedRoute>}
            />
            <Route
              path="profile"
              element={<ProtectedRoute><Profile /></ProtectedRoute>}
            />
            <Route
              path="addresses"
              element={<ProtectedRoute><Addresses /></ProtectedRoute>}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>

          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="brands" element={<AdminBrands />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="coupons" element={<AdminCoupons />} />
            <Route path="banners" element={<AdminBanners />} />
            <Route path="sliders" element={<AdminSliders />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="shipping-zones" element={<AdminShippingZones />} />
            <Route path="taxes" element={<AdminTaxes />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          <Route path="/account" element={<AccountRoute><AccountLayout /></AccountRoute>}>
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="orders" element={<AccountOrders />} />
            <Route path="profile" element={<AccountProfile />} />
            <Route path="addresses" element={<AccountAddresses />} />
            <Route path="wishlist" element={<AccountWishlist />} />
            <Route path="*" element={<Navigate to="/account/dashboard" replace />} />
          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
