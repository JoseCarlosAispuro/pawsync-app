import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createPet,
  deletePet,
  deletePetAvatar,
  getPet,
  getPets,
  updatePet,
  uploadPetAvatar,
  type PetPayload,
} from '@/api/pets'

export const petKeys = {
  all: ['pets'] as const,
  detail: (id: number) => ['pets', id] as const,
}

export function usePets() {
  return useQuery({
    queryKey: petKeys.all,
    queryFn: getPets,
  })
}

export function usePet(id: number) {
  return useQuery({
    queryKey: petKeys.detail(id),
    queryFn: () => getPet(id),
  })
}

export function useCreatePet() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PetPayload) => createPet(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: petKeys.all })
    },
  })
}

export function useUpdatePet(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PetPayload) => updatePet(id, payload),
    onSuccess: (updated) => {
      queryClient.setQueryData(petKeys.detail(id), updated)
      queryClient.invalidateQueries({ queryKey: petKeys.all })
    },
  })
}

export function useDeletePet() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deletePet(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: petKeys.all })
    },
  })
}

export function useUploadPetAvatar(petId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (uri: string) => uploadPetAvatar(petId, uri),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: petKeys.detail(petId) })
      queryClient.invalidateQueries({ queryKey: petKeys.all })
    },
  })
}

export function useDeletePetAvatar(petId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => deletePetAvatar(petId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: petKeys.detail(petId) })
      queryClient.invalidateQueries({ queryKey: petKeys.all })
    },
  })
}
