import { API_URL } from '../utils/constants'

export const getOrders = async () => {
  const response = await fetch(`${API_URL}/customer/orders`, {
    headers: getAuthHeaders(),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Failed to fetch orders')
  return data
}

export const getOrder = async (id) => {
  const response = await fetch(`${API_URL}/customer/orders/${id}`, {
    headers: getAuthHeaders(),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Failed to fetch order')
  return data
}

export const createOrder = async (orderData) => {
  const response = await fetch(`${API_URL}/customer/orders`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(orderData),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Order failed')
  return data
}

export const cancelOrder = async (id) => {
  const response = await fetch(`${API_URL}/customer/orders/${id}/cancel`, {
    method: 'POST',
    headers: getAuthHeaders(),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Cancel failed')
  return data
}

export const getAddresses = async () => {
  const response = await fetch(`${API_URL}/customer/addresses`, {
    headers: getAuthHeaders(),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Failed to fetch addresses')
  return data
}

export const createAddress = async (addressData) => {
  const response = await fetch(`${API_URL}/customer/addresses`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(addressData),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Failed to create address')
  return data
}

export const updateAddress = async (id, addressData) => {
  const response = await fetch(`${API_URL}/customer/addresses/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(addressData),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Failed to update address')
  return data
}

export const deleteAddress = async (id) => {
  const response = await fetch(`${API_URL}/customer/addresses/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Failed to delete address')
  return data
}

export const createReview = async (productId, reviewData) => {
  const response = await fetch(`${API_URL}/customer/reviews`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ ...reviewData, product_id: productId }),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Review failed')
  return data
}

function getAuthHeaders() {
  const token = localStorage.getItem('auth_token')
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}
