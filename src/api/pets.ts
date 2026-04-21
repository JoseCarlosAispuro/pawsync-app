import type { Pet } from '@/types'
import { apiClient } from './client'

export interface PetPayload {
  name: string
  species: string
  breed?: string | null
  sex?: 'male' | 'female' | null
  date_of_birth: string
  color: string
  emoji: string
}

export async function getPets(): Promise<Pet[]> {
  const { data } = await apiClient.get<Pet[]>('/pets')
  return data
}

export async function getPet(id: number): Promise<Pet> {
  const { data } = await apiClient.get<Pet>(`/pets/${id}`)
  return data
}

export async function createPet(payload: PetPayload): Promise<Pet> {
  const { data } = await apiClient.post<Pet>('/pets', payload)
  return data
}

export async function updatePet(id: number, payload: PetPayload): Promise<Pet> {
  const { data } = await apiClient.put<Pet>(`/pets/${id}`, payload)
  return data
}

export async function deletePet(id: number): Promise<void> {
  await apiClient.delete(`/pets/${id}`)
}

// Upload pet avatar — multipart/form-data
export async function uploadPetAvatar(petId: number, uri: string): Promise<void> {
  const formData = new FormData()
  // @ts-expect-error RN FormData accepts uri objects
  formData.append('avatar', { uri, name: 'avatar.jpg', type: 'image/jpeg' })
  await apiClient.post(`/pets/${petId}/avatar`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export async function deletePetAvatar(petId: number): Promise<void> {
  await apiClient.delete(`/pets/${petId}/avatar`)
}
