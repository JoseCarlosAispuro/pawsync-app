import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/colors'
import { usePet } from '@/hooks/usePets'
import { useVaccinations } from '@/hooks/useVaccinations'
import { BackButton } from '@/components/ui/BackButton'
import { VaccineCard } from '@/components/vaccinations/VaccineCard'

export default function VaccinationsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const petId = Number(id)
  const router = useRouter()

  const { data: pet } = usePet(petId)
  const { data: vaccinations, isLoading } = useVaccinations(petId)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
          backgroundColor: Colors.cream,
        }}
      >
        <BackButton onPress={() => router.back()} />
        <View style={{ flex: 1 }}>
          <Text className="text-[19px] font-sans-extrabold text-brown">Vaccinations</Text>
          {pet ? (
            <Text className="text-[12px] text-muted font-sans">{pet.name}'s records</Text>
          ) : null}
        </View>
        <Pressable
          onPress={() => router.push(`/pets/${petId}/vaccinations/add`)}
          style={{ backgroundColor: Colors.terra, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 9 }}
        >
          <Text className="text-white text-[13px] font-sans-bold">+ Add</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={Colors.terra} />
        </View>
      ) : (
        <FlatList
          data={vaccinations}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ padding: 18, gap: 12, paddingBottom: 40 }}
          ListEmptyComponent={() => (
            <View className="items-center py-16" style={{ gap: 12 }}>
              <Text style={{ fontSize: 52 }}>💉</Text>
              <Text className="text-muted font-sans text-[14px] text-center leading-relaxed">
                No vaccination records yet.{'\n'}Tap "+ Add" to get started!
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <VaccineCard
              vaccination={item}
              onPress={() => router.push(`/pets/${petId}/vaccinations/${item.id}/edit`)}
            />
          )}
        />
      )}
    </SafeAreaView>
  )
}
