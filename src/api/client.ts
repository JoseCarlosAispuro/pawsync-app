import axios from 'axios'
import * as SecureStore from 'expo-secure-store'

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api'

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15_000,
})

// Attach Sanctum Bearer token on every request
apiClient.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Surface Laravel validation errors as a flat message
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data
    if (data?.errors) {
      // Flatten first validation message
      const first = Object.values(data.errors as Record<string, string[]>)[0]
      error.message = first?.[0] ?? data.message ?? 'An error occurred.'
    } else if (data?.message) {
      error.message = data.message
    }
    return Promise.reject(error)
  },
)
