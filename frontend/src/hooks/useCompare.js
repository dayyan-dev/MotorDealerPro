import { useCompareStore } from '../store/compareStore'

export function useCompare() {
  const { items, addItem, removeItem, clearCompare, isInCompare } = useCompareStore()

  return {
    items,
    addItem,
    removeItem,
    clearCompare,
    isInCompare: (id) => isInCompare(id),
    count: items.length,
  }
}
