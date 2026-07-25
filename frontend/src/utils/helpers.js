export const cdn = (asset) => asset

export const debounce = (fn, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email)

export const isValidPhone = (phone) => /^\+?[\d\s-()]{10,}$/.test(phone)
