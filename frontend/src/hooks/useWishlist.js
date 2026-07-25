import { useWishlistStore } from '../store/wishlistStore'

export function useWishlist() {
  const { items, addItem, removeItem, toggleItem, isInWishlist } = useWishlistStore()

  return {
    items,
    addItem,
    removeItem,
    toggleItem,
    isInWishlist: (id) => isInWishlist(id),
    count: items.length,
  }
}
