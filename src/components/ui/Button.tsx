import { useState } from 'react'
import { ActivityIndicator, Pressable, Text } from 'react-native'
import { Colors } from '@/constants/colors'

type Variant = 'primary' | 'accent' | 'ghost' | 'danger'

interface ButtonProps {
  children: React.ReactNode
  onPress?: () => void
  variant?: Variant
  disabled?: boolean
  loading?: boolean
  small?: boolean
}

const variantStyles: Record<Variant, { bg: string; text: string; border?: string }> = {
  primary: { bg: Colors.brown,  text: Colors.white },
  accent:  { bg: Colors.terra,  text: Colors.white },
  ghost:   { bg: 'transparent', text: Colors.brown, border: Colors.border },
  danger:  { bg: Colors.danger, text: Colors.white },
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  small = false,
}: ButtonProps) {
  const styles = variantStyles[variant]
  const isDisabled = disabled || loading
  const [pressed, setPressed] = useState(false)

  return (
    <Pressable
      onPress={isDisabled ? undefined : onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={{
        backgroundColor: styles.bg,
        borderRadius: 14,
        paddingVertical: small ? 10 : 14,
        paddingHorizontal: 20,
        opacity: isDisabled ? 0.45 : pressed ? 0.85 : 1,
        transform: [{ scale: pressed && !isDisabled ? 0.97 : 1 }],
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: styles.border ? 1.5 : 0,
        borderColor: styles.border,
        flexDirection: 'row',
        gap: 8,
      }}
    >
      {loading ? (
        <ActivityIndicator color={styles.text} size="small" />
      ) : null}
      <Text
        style={{
          color: styles.text,
          fontSize: small ? 13 : 15,
          fontWeight: '700',
        }}
        className="font-sans-bold"
      >
        {children}
      </Text>
    </Pressable>
  )
}
