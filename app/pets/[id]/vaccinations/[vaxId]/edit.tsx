import { useLocalSearchParams, useRouter } from 'expo-router'
import { usePet } from '@/hooks/usePets'
import { useDeleteVaccination, useUpdateVaccination, useVaccinations } from '@/hooks/useVaccinations'
import { VaccineForm } from '@/components/vaccinations/VaccineForm'
import type { VaccinationPayload } from '@/api/vaccinations'

export default function EditVaccineScreen() {
  const { id, vaxId } = useLocalSearchParams<{ id: string; vaxId: string }>()
  const petId  = Number(id)
  const vaccId = Number(vaxId)
  const router = useRouter()

  const { data: pet } = usePet(petId)
  const { data: vaccinations } = useVaccinations(petId)
  const vaccination = vaccinations?.find((v) => v.id === vaccId)

  const updateVax = useUpdateVaccination(petId, vaccId)
  const deleteVax = useDeleteVaccination(petId)

  const handleSave = async (payload: VaccinationPayload) => {
    await updateVax.mutateAsync(payload)
    router.back()
  }

  const handleDelete = async () => {
    await deleteVax.mutateAsync(vaccId)
    router.back()
  }

  return (
    <VaccineForm
      pet={pet}
      vaccination={vaccination}
      onSave={handleSave}
      onDelete={handleDelete}
      onBack={() => router.back()}
      saving={updateVax.isPending || deleteVax.isPending}
      error={updateVax.error instanceof Error ? updateVax.error.message : undefined}
    />
  )
}
