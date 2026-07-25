import { API_URL } from '../utils/constants'

export const getProducts = async (params = {}) => {
  const query = new URLSearchParams(params).toString()
  const response = await fetch(`${API_URL}/public/products${query ? `?${query}` : ''}`)
  if (!response.ok) throw new Error('Failed to fetch products')
  const json = await response.json()
  return json.data || []
}

export const getProduct = async (id) => {
  const response = await fetch(`${API_URL}/public/products/${id}`)
  if (!response.ok) throw new Error('Failed to fetch product')
  const json = await response.json()
  return json.data || json
}

export const searchProducts = async (query) => {
  const response = await fetch(`${API_URL}/public/products?search=${encodeURIComponent(query)}`)
  if (!response.ok) throw new Error('Search failed')
  const json = await response.json()
  return json.data || []
}

export const getCategories = async () => {
  const response = await fetch(`${API_URL}/public/categories`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  const json = await response.json()
  return json.data || json
}

export const getBrands = async () => {
  const response = await fetch(`${API_URL}/public/brands`)
  if (!response.ok) throw new Error('Failed to fetch brands')
  const json = await response.json()
  return json.data || json
}

export const getBanners = async () => {
  const response = await fetch(`${API_URL}/public/banners`)
  if (!response.ok) throw new Error('Failed to fetch banners')
  const json = await response.json()
  return json.data || json
}

export const getSliders = async () => {
  const response = await fetch(`${API_URL}/public/sliders`)
  if (!response.ok) throw new Error('Failed to fetch sliders')
  const json = await response.json()
  return json.data || json
}
