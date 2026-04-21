import { useState } from 'react'
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/colors'
import { usePet } from '@/hooks/usePets'
import { useVaccinations } from '@/hooks/useVaccinations'
import { BackButton } from '@/components/ui/BackButton'
import { calcAge, fmtDate } from '@/utils/date'

function ActionCard({
  icon,
  bg,
  title,
  sub,
  onPress,
}: {
  icon: string
  bg: string
  title: string
  sub: string
  onPress: () => void
}) {
  const [pressed, setPressed] = useState(false)
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={{
        backgroundColor: Colors.card,
        borderWidth: 1.5,
        borderColor: Colors.border,
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        shadowColor: Colors.brown,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 14,
        elevation: 2,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      }}
    >
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 16,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontSize: 24 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text className="text-[15px] font-sans-bold text-brown">{title}</Text>
        <Text className="text-[12px] text-muted font-sans mt-0.5">{sub}</Text>
      </View>
      <Text className="text-muted text-[18px]">›</Text>
    </Pressable>
  )
}

export default function PetDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const petId = Number(id)
  const router = useRouter()

  const { data: pet, isLoading } = usePet(petId)
  const { data: vaccinations } = useVaccinations(petId)
  const vaxCount = vaccinations?.length ?? 0

  if (isLoading || !pet) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={Colors.terra} size="large" />
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }} edges={['top', 'bottom']}>
      {/* Sticky nav bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 10,
          backgroundColor: Colors.cream,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        }}
      >
        <BackButton onPress={() => router.back()} />
        <Pressable
          onPress={() => router.push(`/pets/${petId}/edit`)}
          style={{
            backgroundColor: Colors.terra + '18',
            borderRadius: 12,
            borderWidth: 1.5,
            borderColor: Colors.terra,
            paddingHorizontal: 16,
            paddingVertical: 7,
          }}
        >
          <Text className="text-[13px] font-sans-bold text-terra">Edit</Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={{ height: 240, backgroundColor: pet.color }}>
          <View className="flex-1 items-center justify-center">
            {pet.photo_url ? (
              <Image
                source={{ uri: pet.photo_url }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            ) : (
              <Text style={{ fontSize: 110, lineHeight: 120 }}>{pet.emoji}</Text>
            )}
          </View>

          {/* Name overlay */}
          <View style={{ position: 'absolute', bottom: 18, left: 20, right: 20 }}>
            <View className="flex-row items-end justify-between">
              <View>
                <Text className="text-[34px] font-sans-extrabold text-brown leading-tight">
                  {pet.name}
                </Text>
                <Text className="text-[14px] font-sans text-brown/75 mt-1">
                  {pet.breed ?? pet.species}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.85)',
                  borderRadius: 12,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                }}
              >
                <Text className="text-[12px] font-sans-bold text-brown">{pet.species}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats strip */}
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: Colors.card,
            borderBottomWidth: 1,
            borderBottomColor: Colors.border,
          }}
        >
          {[
            { icon: '🎂', label: 'Birthday', value: fmtDate(pet.date_of_birth) },
            { icon: '⏳', label: 'Age',      value: calcAge(pet.date_of_birth) },
            { icon: '💉', label: 'Vaccines', value: `${vaxCount} dose${vaxCount !== 1 ? 's' : ''}` },
          ].map((item, i, arr) => (
            <View
              key={item.label}
              style={{
                flex: 1,
                padding: 16,
                alignItems: 'center',
                borderRightWidth: i < arr.length - 1 ? 1 : 0,
                borderRightColor: Colors.border,
              }}
            >
              <Text style={{ fontSize: 18, marginBottom: 4 }}>{item.icon}</Text>
              <Text className="text-[13px] font-sans-bold text-brown">{item.value}</Text>
              <Text className="text-[10px] text-muted font-sans uppercase tracking-widest mt-0.5">
                {item.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Action cards */}
        <View className="px-4 py-5" style={{ gap: 14 }}>
          <Text className="text-[11px] font-sans-extrabold text-muted uppercase tracking-widest mb-1">
            Manage
          </Text>

          <ActionCard
            icon="✏️"
            bg={Colors.amber + '44'}
            title="Edit Information"
            sub="Update name, breed, birthday & photo"
            onPress={() => router.push(`/pets/${petId}/edit`)}
          />
          <ActionCard
            icon="💉"
            bg="#e8f5ea"
            title="Vaccination Records"
            sub={
              vaxCount === 0
                ? 'No records yet — tap to add'
                : `${vaxCount} dose${vaxCount > 1 ? 's' : ''} on file`
            }
            onPress={() => router.push(`/pets/${petId}/vaccinations`)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
