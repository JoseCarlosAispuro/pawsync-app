import { useState } from 'react'
import { Text, View } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { register } from '@/api/auth'
import { AuthShell } from '@/components/AuthShell'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Field } from '@/components/ui/Field'
import { useAuthStore } from '@/store/authStore'

export default function SignUpScreen() {
  const router = useRouter()
  const setAuth = useAuthStore((s) => s.setAuth)

  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const submit = async () => {
    if (!name || !email || !password || !confirm) { setError('Please fill in all fields.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (password !== confirm) { setError('Passwords do not match.'); return }
    setError('')
    setLoading(true)
    try {
      const { token, user } = await register({
        name,
        email,
        password,
        password_confirmation: confirm,
      })
      await setAuth(token, user)
      router.replace('/(tabs)')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell>
      <View className="items-center" style={{ gap: 6 }}>
        <Logo size="lg" />
        <Text className="text-muted text-[13px] font-sans">Create your account</Text>
      </View>

      <View style={{ gap: 14 }}>
        <Field label="Full Name"        value={name}     onChangeText={setName}     placeholder="Alex Rivera" autoComplete="name" />
        <Field label="Email" keyboardType="email-address" autoCapitalize="none" autoComplete="email"
               value={email}    onChangeText={setEmail}    placeholder="you@example.com" />
        <Field label="Password" secureTextEntry autoComplete="new-password"
               value={password} onChangeText={setPassword} placeholder="Min. 6 characters" />
        <Field label="Confirm Password" secureTextEntry autoComplete="new-password"
               value={confirm}  onChangeText={setConfirm}  placeholder="••••••••" />
        <ErrorMessage message={error} />
        <Button onPress={submit} loading={loading}>Create Account</Button>
      </View>

      <View className="flex-row items-center justify-center" style={{ gap: 4 }}>
        <Text className="text-muted text-[13px] font-sans">Already have an account?</Text>
        <Link href="/(auth)/sign-in">
          <Text className="text-terra text-[13px] font-sans-bold">Sign In</Text>
        </Link>
      </View>
    </AuthShell>
  )
}
