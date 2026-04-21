import { Text } from 'react-native'

interface LabelProps {
  children: React.ReactNode
}

export function Label({ children }: LabelProps) {
  return (
    <Text className="text-[11px] font-sans-extrabold uppercase tracking-widest text-muted mb-1.5">
      {children}
    </Text>
  )
}
