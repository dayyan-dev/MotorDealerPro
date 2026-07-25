import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatters'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <div className="card p-4 flex gap-4">
      <img
        src={item.image || '/placeholder-product.jpg'}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-xl"
      />
      <div className="flex-1 min-w-0">
        <Link to={`/product/${item.id}`} className="font-semibold text-gray-900 hover:text-accent transition-colors">
          {item.name}
        </Link>
        <p className="text-sm text-gray-500 mt-1">{item.brand?.name}</p>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-3 py-1 hover:bg-gray-50 transition-colors"
            >
              -
            </button>
            <span className="px-3 py-1">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-3 py-1 hover:bg-gray-50 transition-colors"
            >
              +
            </button>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="text-red-500 hover:text-red-600 text-sm"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-lg">{formatPrice(item.price * item.quantity)}</p>
      </div>
    </div>
  )
}
