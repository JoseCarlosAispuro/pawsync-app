import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createVaccination,
  deleteVaccination,
  getVaccinations,
  updateVaccination,
  type VaccinationPayload,
} from '@/api/vaccinations'

export const vaxKeys = {
  all: (petId: number) => ['vaccinations', petId] as const,
}

export function useVaccinations(petId: number) {
  return useQuery({
    queryKey: vaxKeys.all(petId),
    queryFn: () => getVaccinations(petId),
  })
}

export function useCreateVaccination(petId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: VaccinationPayload) => createVaccination(petId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vaxKeys.all(petId) })
    },
  })
}

export function useUpdateVaccination(petId: number, vaxId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: VaccinationPayload) => updateVaccination(petId, vaxId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vaxKeys.all(petId) })
    },
  })
}

export function useDeleteVaccination(petId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vaxId: number) => deleteVaccination(petId, vaxId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vaxKeys.all(petId) })
    },
  })
}
