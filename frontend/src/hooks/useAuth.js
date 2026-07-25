import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '../store/authStore'

export function useAuth() {
  const queryClient = useQueryClient()

  const loginMutation = useMutation({
    mutationFn: ({ email, password }) => import('../services/auth').then(m => m.login({ email, password })),
    onSuccess: (data) => {
      const token = data.token || data.access_token
      const user = data.user || data
      useAuthStore.getState().setCredentials(user, token)
      queryClient.invalidateQueries()
    },
  })

  return { loginMutation, logout: useAuthStore.getState().logout }
}
