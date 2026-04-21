import * as SecureStore from 'expo-secure-store'
import { create } from 'zustand'
import type { User } from '@/types'

interface AuthState {
  token: string | null
  user: User | null
  isLoading: boolean
  setAuth: (token: string, user: User) => Promise<void>
  setUser: (user: User) => void
  clearAuth: () => Promise<void>
  loadStoredAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: true,

  setAuth: async (token, user) => {
    await SecureStore.setItemAsync('auth_token', token)
    await SecureStore.setItemAsync('auth_user', JSON.stringify(user))
    set({ token, user })
  },

  setUser: (user) => {
    SecureStore.setItemAsync('auth_user', JSON.stringify(user))
    set({ user })
  },

  clearAuth: async () => {
    await SecureStore.deleteItemAsync('auth_token')
    await SecureStore.deleteItemAsync('auth_user')
    set({ token: null, user: null })
  },

  loadStoredAuth: async () => {
    try {
      const [token, userJson] = await Promise.all([
        SecureStore.getItemAsync('auth_token'),
        SecureStore.getItemAsync('auth_user'),
      ])
      if (token && userJson) {
        set({ token, user: JSON.parse(userJson) as User })
      }
    } finally {
      set({ isLoading: false })
    }
  },
}))
