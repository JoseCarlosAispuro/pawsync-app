import { Text } from 'react-native'

interface ErrorMessageProps {
  message: string | null | undefined
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null
  return <Text className="text-[12px] text-[#d04040] font-sans">{message}</Text>
}
