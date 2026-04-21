import { useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/colors'
import { useChangePassword } from '@/hooks/useProfile'
import { BackButton } from '@/components/ui/BackButton'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Field } from '@/components/ui/Field'

export default function ChangePasswordScreen() {
  const router = useRouter()
  const changePw = useChangePassword()

  const [current, setCurrent] = useState('')
  const [next,    setNext]    = useState('')
  const [confirm, setConfirm] = useState('')
  const [error,   setError]   = useState('')
  const [success, setSuccess] = useState(false)

  const submit = async () => {
    if (!current || !next || !confirm) { setError('All fields are required.'); return }
    if (next.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (next !== confirm) { setError('Passwords do not match.'); return }
    setError('')
    try {
      await changePw.mutateAsync({
        current_password: current,
        password: next,
        password_confirmation: confirm,
      })
      setSuccess(true)
      setTimeout(() => router.back(), 1800)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to change password.')
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
          backgroundColor: Colors.cream,
        }}
      >
        <BackButton onPress={() => router.back()} />
        <Text className="text-[19px] font-sans-extrabold text-brown">Change Password</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 18, gap: 16 }} keyboardShouldPersistTaps="handled">
        <Field label="Current Password"     value={current} onChangeText={setCurrent} secureTextEntry placeholder="••••••••" />
        <Field label="New Password"         value={next}    onChangeText={setNext}    secureTextEntry placeholder="Min. 6 characters" />
        <Field label="Confirm New Password" value={confirm} onChangeText={setConfirm} secureTextEntry placeholder="••••••••" />

        <ErrorMessage message={error} />
        {success && (
          <View style={{ backgroundColor: Colors.successBg, borderRadius: 10, padding: 12 }}>
            <Text style={{ color: Colors.success, fontSize: 13, fontWeight: '600' }}>
              ✓ Password updated! Returning…
            </Text>
          </View>
        )}
        <Button onPress={submit} loading={changePw.isPending} disabled={success}>
          Update Password
        </Button>
      </ScrollView>
    </SafeAreaView>
  )
}
