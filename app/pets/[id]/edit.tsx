import { ActivityIndicator, View } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { uploadPetAvatar } from '@/api/pets'
import { Colors } from '@/constants/colors'
import { useDeletePet, usePet, useUpdatePet } from '@/hooks/usePets'
import { PetForm } from '@/components/pets/PetForm'
import type { PetPayload } from '@/api/pets'

export default function EditPetScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const petId = Number(id)
  const router = useRouter()

  const { data: pet, isLoading } = usePet(petId)
  const updatePet = useUpdatePet(petId)
  const deletePet = useDeletePet()

  if (isLoading || !pet) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.cream }}>
        <ActivityIndicator color={Colors.terra} />
      </View>
    )
  }

  const handleSave = async (payload: PetPayload, localPhotoUri?: string | null) => {
    await updatePet.mutateAsync(payload)
    if (localPhotoUri) {
      await uploadPetAvatar(petId, localPhotoUri)
    }
    router.back()
  }

  const handleDelete = async () => {
    await deletePet.mutateAsync(petId)
    router.replace('/(tabs)')
  }

  return (
    <PetForm
      pet={pet}
      onSave={handleSave}
      onDelete={handleDelete}
      onBack={() => router.back()}
      saving={updatePet.isPending || deletePet.isPending}
      error={updatePet.error instanceof Error ? updatePet.error.message : undefined}
    />
  )
}
