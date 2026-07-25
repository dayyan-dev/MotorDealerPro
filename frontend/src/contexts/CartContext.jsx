import { createContext, useContext } from 'react'
import { useCartStore } from '../store/cartStore'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { items, addItem, removeItem, updateQuantity, clearCart, getTotalItems, getTotalPrice } = useCartStore()

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems: getTotalItems(),
      totalPrice: getTotalPrice(),
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
