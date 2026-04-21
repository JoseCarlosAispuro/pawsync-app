import { useRef, useState } from 'react'
import { Modal, Platform, Pressable, Text, View } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import { Colors } from '@/constants/colors'
import { Label } from './Label'

interface DatePickerFieldProps {
  label: string
  value: string // YYYY-MM-DD
  onChange: (date: string) => void
}

function safeDate(str: string): Date {
  const fallback = new Date()
  if (!str) return fallback
  const parts = str.split('-')
  if (parts.length !== 3) return fallback
  const y = parseInt(parts[0] ?? '', 10)
  const m = parseInt(parts[1] ?? '', 10)
  const d = parseInt(parts[2] ?? '', 10)
  if (isNaN(y) || isNaN(m) || isNaN(d)) return fallback
  const date = new Date(y, m - 1, d)
  return isNaN(date.getTime()) ? fallback : date
}

function isValidDate(date: unknown): date is Date {
  return date instanceof Date && !isNaN(date.getTime())
}

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function displayDate(str: string): string {
  if (!str) return ''
  const date = safeDate(str)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function DatePickerField({ label, value, onChange }: DatePickerFieldProps) {
  const [open, setOpen] = useState(false)
  const [temp, setTemp] = useState<Date>(() => safeDate(value))

  // Ref holds the latest selected date synchronously — avoids stale closure in confirm()
  const selectedRef = useRef<Date>(safeDate(value))

  // Always guaranteed to be a valid Date instance for the picker
  const pickerValue = isValidDate(temp) ? temp : new Date()

  const confirm = () => {
    onChange(formatDate(selectedRef.current))
    setOpen(false)
  }

  const cancel = () => {
    const reset = safeDate(value)
    selectedRef.current = reset
    setTemp(reset)
    setOpen(false)
  }

  const handleOpen = () => {
    const initial = safeDate(value)
    selectedRef.current = initial
    setTemp(initial)
    setOpen(true)
  }

  return (
    <View style={{ gap: 6 }}>
      <Label>{label}</Label>
      <Pressable
        onPress={handleOpen}
        style={{
          borderRadius: 14,
          borderWidth: 1.5,
          borderColor: value ? Colors.terra : Colors.border,
          backgroundColor: 'rgba(255,255,255,0.9)',
          paddingHorizontal: 16,
          paddingVertical: 14,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{ color: value ? Colors.brown : Colors.muted, fontSize: 15 }}
          className="font-sans"
        >
          {value ? displayDate(value) : 'Select birthday…'}
        </Text>
        <Text style={{ fontSize: 16 }}>📅</Text>
      </Pressable>

      {/* Android: renders inline when open */}
      {Platform.OS === 'android' && open && (
        <DateTimePicker
          value={pickerValue}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onValueChange={(_event, date) => {
            if (date && isValidDate(date)) {
              selectedRef.current = date
              onChange(formatDate(date))
            }
            setOpen(false)
          }}
          onDismiss={() => setOpen(false)}
        />
      )}

      {/* iOS: bottom sheet modal */}
      {Platform.OS === 'ios' && (
        <Modal visible={open} animationType="slide" transparent presentationStyle="overFullScreen">
          <View style={{ flex: 1, justifyContent: 'flex-end' }}>
            <Pressable
              style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' }}
              onPress={cancel}
            />
            <View
              style={{
                backgroundColor: Colors.card,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                paddingBottom: 36,
              }}
            >
              {/* Toolbar */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 20,
                  paddingVertical: 14,
                  borderBottomWidth: 1,
                  borderBottomColor: Colors.border,
                }}
              >
                <Pressable onPress={cancel}>
                  <Text style={{ color: Colors.muted, fontSize: 15 }} className="font-sans-bold">
                    Cancel
                  </Text>
                </Pressable>
                <Text style={{ color: Colors.brown, fontSize: 16 }} className="font-sans-extrabold">
                  {label}
                </Text>
                <Pressable onPress={confirm}>
                  <Text style={{ color: Colors.terra, fontSize: 15 }} className="font-sans-bold">
                    Done
                  </Text>
                </Pressable>
              </View>

              <DateTimePicker
                value={pickerValue}
                mode="date"
                display="spinner"
                maximumDate={new Date()}
                onValueChange={(_event, date) => {
                  if (date && isValidDate(date)) {
                    selectedRef.current = date
                    setTemp(date)
                  }
                }}
                style={{ height: 200 }}
                textColor={Colors.brown}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  )
}
