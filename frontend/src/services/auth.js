import { API_URL } from '../utils/constants'
import axios from 'axios'

export const login = async (credentials) => {
  const { data } = await axios.post(`${API_URL}/auth/login`, credentials)
  return data
}

export const register = async (userData) => {
  const { data } = await axios.post(`${API_URL}/auth/register`, userData)
  return data
}

export const logout = async () => {
  await axios.post(`${API_URL}/auth/logout`)
}

export const forgotPassword = async (email) => {
  const { data } = await axios.post(`${API_URL}/auth/forgot-password`, { email })
  return data
}

export const resetPassword = async (token, password, passwordConfirmation) => {
  const { data } = await axios.post(`${API_URL}/auth/reset-password`, {
    token,
    password,
    password_confirmation: passwordConfirmation,
  })
  return data
}

export const getProfile = async () => {
  const { data } = await axios.get(`${API_URL}/auth/profile`)
  return data
}

export const updateProfile = async (userData) => {
  const { data } = await axios.put(`${API_URL}/auth/profile`, userData)
  return data
}

export const changePassword = async (currentPassword, newPassword) => {
  const { data } = await axios.post(`${API_URL}/auth/change-password`, {
    current_password: currentPassword,
    new_password: newPassword,
  })
  return data
}
