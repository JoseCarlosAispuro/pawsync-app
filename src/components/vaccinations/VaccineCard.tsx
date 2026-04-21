import { Pressable, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import type { Vaccination } from '@/types'
import { Colors } from '@/constants/colors'
import { fmtDate } from '@/utils/date'

interface VaccineCardProps {
  vaccination: Vaccination
  onPress: () => void
}

export function VaccineCard({ vaccination, onPress }: VaccineCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: Colors.card,
        borderRadius: 18,
        borderWidth: 1.5,
        borderColor: Colors.border,
        padding: 16,
        shadowColor: Colors.brown,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        transform: [{ scale: pressed ? 0.98 : 1 }],
        gap: 10,
      })}
    >
      {/* Name + chevron */}
      <View className="flex-row items-center justify-between">
        <Text className="text-[14px] font-sans-bold text-brown flex-1 leading-snug" numberOfLines={2}>
          {vaccination.name}
        </Text>
        <Ionicons name="chevron-forward" size={16} color={Colors.muted} />
      </View>

      {/* Date + vet */}
      <View className="flex-row" style={{ gap: 20 }}>
        <View>
          <Text className="text-[10px] text-muted font-sans uppercase tracking-widest">
            Administered
          </Text>
          <Text className="text-[13px] font-sans-bold text-brown mt-0.5">
            {fmtDate(vaccination.date)}
          </Text>
        </View>
        {vaccination.vet ? (
          <View>
            <Text className="text-[10px] text-muted font-sans uppercase tracking-widest">Clinic</Text>
            <Text className="text-[13px] font-sans-bold text-brown mt-0.5">{vaccination.vet}</Text>
          </View>
        ) : null}
      </View>

      {/* Disease tags */}
      {vaccination.diseases.length > 0 ? (
        <View className="flex-row flex-wrap" style={{ gap: 6 }}>
          {vaccination.diseases.map((d) => (
            <View
              key={d}
              style={{ backgroundColor: Colors.terra + '18', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3 }}
            >
              <Text className="text-[11px] font-sans-bold" style={{ color: Colors.terra }}>{d}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {/* Notes */}
      {vaccination.notes ? (
        <Text className="text-[12px] text-muted font-sans italic">"{vaccination.notes}"</Text>
      ) : null}
    </Pressable>
  )
}
