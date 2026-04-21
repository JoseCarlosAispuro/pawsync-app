import { useLocalSearchParams, useRouter } from 'expo-router'
import { usePet } from '@/hooks/usePets'
import { useCreateVaccination } from '@/hooks/useVaccinations'
import { VaccineForm } from '@/components/vaccinations/VaccineForm'
import type { VaccinationPayload } from '@/api/vaccinations'

export default function AddVaccineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const petId = Number(id)
  const router = useRouter()

  const { data: pet } = usePet(petId)
  const createVax = useCreateVaccination(petId)

  const handleSave = async (payload: VaccinationPayload) => {
    await createVax.mutateAsync(payload)
    router.back()
  }

  return (
    <VaccineForm
      pet={pet}
      onSave={handleSave}
      onBack={() => router.back()}
      saving={createVax.isPending}
      error={createVax.error instanceof Error ? createVax.error.message : undefined}
    />
  )
}
