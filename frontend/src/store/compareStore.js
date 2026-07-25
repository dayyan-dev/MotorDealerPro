import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCompareStore = create(
  persist(
    (set, get) => ({
      items: [],
      maxItems: 4,

      addItem: (product) => {
        const items = get().items
        if (items.length >= get().maxItems) {
          throw new Error(`You can compare up to ${get().maxItems} products`)
        }
        if (items.some((item) => item.id === product.id)) {
          throw new Error('Product is already in compare list')
        }
        set({ items: [...items, product] })
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) })
      },

      clearCompare: () => set({ items: [] }),

      isInCompare: (id) => {
        return get().items.some((item) => item.id === id)
      },
    }),
    {
      name: 'compare-storage',
    }
  )
)
