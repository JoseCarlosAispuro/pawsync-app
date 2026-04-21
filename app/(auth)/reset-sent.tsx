import { Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/colors'
import { Button } from '@/components/ui/Button'

export default function ResetSentScreen() {
  const router = useRouter()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      <View className="flex-1 items-center justify-center px-8" style={{ gap: 22 }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 24,
            backgroundColor: Colors.amber,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 40 }}>📬</Text>
        </View>

        <Text className="text-[24px] font-sans-extrabold text-brown text-center">
          Check your inbox!
        </Text>
        <Text className="text-muted text-[14px] font-sans text-center leading-relaxed">
          We've sent a password reset link to your email address. Follow the instructions to create a
          new password.
        </Text>

        <View className="w-full">
          <Button variant="ghost" onPress={() => router.replace('/(auth)/sign-in')}>
            Back to Sign In
          </Button>
        </View>
      </View>
    </SafeAreaView>
  )
}
