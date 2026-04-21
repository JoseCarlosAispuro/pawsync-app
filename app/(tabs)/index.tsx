import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/colors'
import { usePets } from '@/hooks/usePets'
import { useAuthStore } from '@/store/authStore'
import { PetCard } from '@/components/pets/PetCard'
import { Logo } from '@/components/Logo'

export default function DashboardScreen() {
  const router = useRouter()
  const user = useAuthStore((s) => s.user)
  const { data: pets, isLoading, isError, refetch } = usePets()

  const firstName = user?.name?.split(' ')[0] ?? 'there'

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 18,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
          backgroundColor: Colors.cream,
        }}
      >
        <View>
          <Text className="text-[12px] text-muted font-sans">Good morning,</Text>
          <Text className="text-[22px] font-sans-extrabold text-brown">
            {firstName} 👋
          </Text>
        </View>
        <Logo />
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={Colors.terra} size="large" />
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center px-8" style={{ gap: 12 }}>
          <Text className="text-[14px] text-muted font-sans text-center">
            Couldn't load your pets.
          </Text>
          <Pressable onPress={() => refetch()}>
            <Text className="text-terra text-[14px] font-sans-bold">Try again</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={{ padding: 18, gap: 14, paddingBottom: 40 }}
          columnWrapperStyle={{ gap: 14 }}
          ListHeaderComponent={() => (
            <View className="flex-row items-center justify-between mb-2">
              <View>
                <Text className="text-[16px] font-sans-extrabold text-brown">Your Pets</Text>
                <Text className="text-[12px] text-muted font-sans">
                  {pets?.length ?? 0} {(pets?.length ?? 0) === 1 ? 'companion' : 'companions'}
                </Text>
              </View>
              <Pressable
                onPress={() => router.push('/pets/add')}
                style={{
                  backgroundColor: Colors.terra,
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 9,
                }}
              >
                <Text className="text-white text-[13px] font-sans-bold">+ Add Pet</Text>
              </Pressable>
            </View>
          )}
          ListEmptyComponent={() => (
            <View className="items-center py-16" style={{ gap: 12 }}>
              <Text style={{ fontSize: 52 }}>🐾</Text>
              <Text className="text-muted font-sans text-[14px] text-center leading-relaxed">
                No pets yet.{'\n'}Tap "Add Pet" to get started!
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View style={{ flex: 1 }}>
              <PetCard pet={item} onPress={() => router.push(`/pets/${item.id}`)} />
            </View>
          )}
        />
      )}
    </SafeAreaView>
  )
}
