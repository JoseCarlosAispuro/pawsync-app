import { useState } from 'react'
import { Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { forgotPassword } from '@/api/auth'
import { AuthShell } from '@/components/AuthShell'
import { BackButton } from '@/components/ui/BackButton'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Field } from '@/components/ui/Field'

export default function ForgotPasswordScreen() {
  const router = useRouter()
  const [email,   setEmail]   = useState('')
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    if (!email) { setError('Please enter your email.'); return }
    setError('')
    setLoading(true)
    try {
      await forgotPassword(email)
      router.replace('/(auth)/reset-sent')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell>
      <BackButton onPress={() => router.back()} />

      <View style={{ gap: 8 }}>
        <Text className="text-[26px] font-sans-extrabold text-brown">Forgot Password?</Text>
        <Text className="text-muted text-[14px] font-sans leading-relaxed">
          Enter your email and we'll send you a reset link.
        </Text>
      </View>

      <View style={{ gap: 14 }}>
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <ErrorMessage message={error} />
        <Button onPress={submit} loading={loading} disabled={!email}>
          Send Reset Link
        </Button>
      </View>
    </AuthShell>
  )
}
