import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,

      setCredentials: (user, token) => {
        set({
          user,
          token,
          isAuthenticated: !!token,
          role: user?.role || null,
        })
        if (token) {
          localStorage.setItem('auth_token', token)
        }
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false, role: null })
        localStorage.removeItem('auth_token')
      },

      updateUser: (userData) => {
        set({ user: { ...get().user, ...userData } })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
)
