import { useRouter } from 'expo-router'
import { uploadPetAvatar } from '@/api/pets'
import { useCreatePet } from '@/hooks/usePets'
import { PetForm } from '@/components/pets/PetForm'
import type { PetPayload } from '@/api/pets'

export default function AddPetScreen() {
  const router = useRouter()
  const createPet = useCreatePet()

  const handleSave = async (payload: PetPayload, localPhotoUri?: string | null) => {
    const pet = await createPet.mutateAsync(payload)
    if (localPhotoUri) {
      await uploadPetAvatar(pet.id, localPhotoUri)
    }
    router.replace('/(tabs)')
  }

  return (
    <PetForm
      onSave={handleSave}
      onBack={() => router.back()}
      saving={createPet.isPending}
      error={createPet.error instanceof Error ? createPet.error.message : undefined}
    />
  )
}
