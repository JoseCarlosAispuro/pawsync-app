import type { User } from '@/types'
import { apiClient } from './client'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface AuthResponse {
  token: string
  user: User
}

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', payload)
  return data
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', payload)
  return data
}

export async function logout(): Promise<void> {
  await apiClient.post('/auth/logout')
}

export async function forgotPassword(email: string): Promise<void> {
  await apiClient.post('/auth/forgot-password', { email })
}

export async function getProfile(): Promise<User> {
  const { data } = await apiClient.get<User>('/user')
  return data
}

export async function updateProfile(payload: { name: string; email: string }): Promise<User> {
  const { data } = await apiClient.put<User>('/user', payload)
  return data
}

export async function changePassword(payload: {
  current_password: string
  password: string
  password_confirmation: string
}): Promise<void> {
  await apiClient.put('/user/password', payload)
}

export async function uploadUserAvatar(uri: string): Promise<void> {
  const formData = new FormData()
  // @ts-expect-error RN FormData accepts uri objects
  formData.append('avatar', { uri, name: 'avatar.jpg', type: 'image/jpeg' })
  await apiClient.post('/user/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export async function deleteUserAvatar(): Promise<void> {
  await apiClient.delete('/user/avatar')
}
