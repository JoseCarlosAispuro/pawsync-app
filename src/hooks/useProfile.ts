import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  changePassword,
  deleteUserAvatar,
  getProfile,
  updateProfile,
  uploadUserAvatar,
} from '@/api/auth'
import { useAuthStore } from '@/store/authStore'

export function useProfile() {
  const setUser = useAuthStore((s) => s.setUser)
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const user = await getProfile()
      setUser(user)
      return user
    },
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((s) => s.setUser)
  return useMutation({
    mutationFn: (payload: { name: string; email: string }) => updateProfile(payload),
    onSuccess: (user) => {
      setUser(user)
      queryClient.setQueryData(['profile'], user)
    },
  })
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
  })
}

export function useUploadUserAvatar() {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((s) => s.setUser)
  return useMutation({
    mutationFn: (uri: string) => uploadUserAvatar(uri),
    onSuccess: async () => {
      const user = await getProfile()
      setUser(user)
      queryClient.setQueryData(['profile'], user)
    },
  })
}

export function useDeleteUserAvatar() {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((s) => s.setUser)
  return useMutation({
    mutationFn: deleteUserAvatar,
    onSuccess: async () => {
      const user = await getProfile()
      setUser(user)
      queryClient.setQueryData(['profile'], user)
    },
  })
}
