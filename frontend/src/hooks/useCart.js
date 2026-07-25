import { useQueryClient } from '@tanstack/react-query'
import { useCartStore } from '../store/cartStore'
import { api } from '../services/api'

export function useCart() {
  const { items, addItem, removeItem, updateQuantity, clearCart, getTotalItems, getTotalPrice } = useCartStore()
  const queryClient = useQueryClient()

  const syncCart = async () => {
    if (getTotalItems() === 0) return
    const token = localStorage.getItem('auth_token')
    if (!token) return
    try {
      await api.post('/cart', { items })
    } catch {
      // silent sync error
    }
  }

  return {
    items,
    addItem: (product, quantity) => {
      addItem(product, quantity)
      syncCart()
    },
    removeItem: (id) => {
      removeItem(id)
      syncCart()
    },
    updateQuantity: (id, qty) => {
      updateQuantity(id, qty)
      syncCart()
    },
    clearCart,
    totalItems: getTotalItems(),
    totalPrice: getTotalPrice(),
  }
}
