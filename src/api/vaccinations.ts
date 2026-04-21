import type { Vaccination } from '@/types'
import { apiClient } from './client'

export interface VaccinationPayload {
  name: string
  date: string
  vet?: string | null
  notes?: string | null
  diseases?: string[]
}

export async function getVaccinations(petId: number): Promise<Vaccination[]> {
  const { data } = await apiClient.get<Vaccination[]>(`/pets/${petId}/vaccinations`)
  return data
}

export async function createVaccination(
  petId: number,
  payload: VaccinationPayload,
): Promise<Vaccination> {
  const { data } = await apiClient.post<Vaccination>(`/pets/${petId}/vaccinations`, payload)
  return data
}

export async function updateVaccination(
  petId: number,
  vaxId: number,
  payload: VaccinationPayload,
): Promise<Vaccination> {
  const { data } = await apiClient.put<Vaccination>(
    `/pets/${petId}/vaccinations/${vaxId}`,
    payload,
  )
  return data
}

export async function deleteVaccination(petId: number, vaxId: number): Promise<void> {
  await apiClient.delete(`/pets/${petId}/vaccinations/${vaxId}`)
}
