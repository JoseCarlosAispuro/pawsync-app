import { useState } from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import type { Pet } from '@/types'
import { Colors } from '@/constants/colors'
import { calcAge, fmtDate } from '@/utils/date'

interface PetCardProps {
  pet: Pet
  onPress: () => void
}

export function PetCard({ pet, onPress }: PetCardProps) {
  const [pressed, setPressed] = useState(false)

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={{
        backgroundColor: Colors.card,
        borderRadius: 22,
        borderWidth: 1.5,
        borderColor: Colors.border,
        overflow: 'hidden',
        shadowColor: Colors.brown,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
        transform: [{ scale: pressed ? 0.96 : 1 }],
      }}
    >
      {/* Banner */}
      <View
        style={{
          height: 104,
          backgroundColor: pet.color,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {pet.photo_url ? (
          <Image
            source={{ uri: pet.photo_url }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        ) : (
          <Text style={{ fontSize: 46 }}>{pet.emoji}</Text>
        )}
        {/* Species badge */}
        <View
          style={{
            position: 'absolute',
            bottom: 7,
            right: 9,
            backgroundColor: 'rgba(255,255,255,0.88)',
            borderRadius: 8,
            paddingHorizontal: 8,
            paddingVertical: 2,
          }}
        >
          <Text className="text-[10px] font-sans-bold text-brown">{pet.species}</Text>
        </View>
      </View>

      {/* Info */}
      <View className="px-3.5 pt-3 pb-3.5">
        <Text className="text-[15px] font-sans-extrabold text-brown">{pet.name}</Text>
        <Text className="text-[11px] text-muted font-sans mt-0.5 mb-2.5">{pet.breed ?? '—'}</Text>

        <View style={{ gap: 4 }}>
          <View className="flex-row justify-between">
            <Text className="text-[11px] text-muted font-sans">Age</Text>
            <Text className="text-[11px] font-sans-bold text-brown">{calcAge(pet.date_of_birth)}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-[11px] text-muted font-sans">Birthday</Text>
            <Text className="text-[11px] font-sans-bold text-brown">{fmtDate(pet.date_of_birth)}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  )
}
