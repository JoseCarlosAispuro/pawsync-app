import '../global.css'
import { useEffect } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
  DMSans_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/dm-sans'
import { Stack, useRouter, useSegments } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { queryClient } from '@/lib/queryClient'
import { useAuthStore } from '@/store/authStore'

SplashScreen.preventAutoHideAsync()


function AuthGuard() {
  const { token, isLoading, loadStoredAuth } = useAuthStore()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    loadStoredAuth()
  }, [loadStoredAuth])

  useEffect(() => {
    if (isLoading) return

    const inAuthGroup = segments[0] === '(auth)'

    if (!token && !inAuthGroup) {
      router.replace('/(auth)/sign-in')
    } else if (token && inAuthGroup) {
      router.replace('/(tabs)')
    }
  }, [token, isLoading, segments, router])

  return null
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
    DMSans_800ExtraBold,
  })

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded, fontError])

  if (!fontsLoaded && !fontError) return null

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthGuard />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="pets" />
          <Stack.Screen name="change-password" />
        </Stack>
      </QueryClientProvider>
    </GestureHandlerRootView>
  )
}
