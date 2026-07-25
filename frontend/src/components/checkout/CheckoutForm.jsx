import React from 'react'

export default function CheckoutForm({ onSubmit, loading }) {
  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>
      <p className="text-gray-500">Checkout form component</p>
    </form>
  )
}
