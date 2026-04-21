import { Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/colors'

interface BackButtonProps {
  onPress: () => void
}

export function BackButton({ onPress }: BackButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        width: 38,
        height: 38,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: Colors.border,
        backgroundColor: pressed ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.7)',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      })}
    >
      <Ionicons name="chevron-back" size={18} color={Colors.brown} />
    </Pressable>
  )
}
