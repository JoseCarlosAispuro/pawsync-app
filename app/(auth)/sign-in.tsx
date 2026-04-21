import { useState } from 'react'
import { Text, View } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { login } from '@/api/auth'
import { AuthShell } from '@/components/AuthShell'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Field } from '@/components/ui/Field'
import { useAuthStore } from '@/store/authStore'

export default function SignInScreen() {
  const router = useRouter()
  const setAuth = useAuthStore((s) => s.setAuth)

  const [email,   setEmail]   = useState('')
  const [password, setPassword] = useState('')
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setError('')
    setLoading(true)
    try {
      const { token, user } = await login({ email, password })
      await setAuth(token, user)
      router.replace('/(tabs)')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Invalid credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell>
      {/* Logo + tagline */}
      <View className="items-center" style={{ gap: 10 }}>
        <Logo size="lg" />
        <Text className="text-muted text-[13px] font-sans tracking-wide">
          Your pet's life, perfectly synced.
        </Text>
      </View>

      {/* Form */}
      <View style={{ gap: 14 }}>
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
          autoComplete="current-password"
        />
        <ErrorMessage message={error} />
        <View className="items-end">
          <Link href="/(auth)/forgot-password">
            <Text className="text-terra text-[13px] font-sans-bold">Forgot password?</Text>
          </Link>
        </View>
        <Button onPress={submit} loading={loading}>Sign In</Button>
      </View>

      {/* Sign up link */}
      <View className="flex-row items-center justify-center" style={{ gap: 4 }}>
        <Text className="text-muted text-[13px] font-sans">No account?</Text>
        <Link href="/(auth)/sign-up">
          <Text className="text-terra text-[13px] font-sans-bold">Sign Up</Text>
        </Link>
      </View>
    </AuthShell>
  )
}
