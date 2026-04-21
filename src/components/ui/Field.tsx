import { useState } from 'react'
import { TextInput, View, type TextInputProps } from 'react-native'
import { Colors } from '@/constants/colors'
import { Label } from './Label'

interface FieldProps extends Omit<TextInputProps, 'onChangeText'> {
  label?: string
  value: string
  onChangeText: (text: string) => void
}

export function Field({ label, value, onChangeText, ...props }: FieldProps) {
  const [focused, setFocused] = useState(false)

  return (
    <View>
      {label ? <Label>{label}</Label> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full rounded-2xl px-4 py-3.5 text-[15px] text-brown font-sans bg-white/90"
        style={{
          borderWidth: 1.5,
          borderColor: focused ? Colors.terra : Colors.border,
        }}
        placeholderTextColor={Colors.muted}
        {...props}
      />
    </View>
  )
}
