import { useState } from 'react'
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { SafeAreaView } from 'react-native-safe-area-context'
import { logout } from '@/api/auth'
import { Colors } from '@/constants/colors'
import { queryClient } from '@/lib/queryClient'
import {
  useDeleteUserAvatar,
  useUpdateProfile,
  useUploadUserAvatar,
} from '@/hooks/useProfile'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Field } from '@/components/ui/Field'

export default function ProfileScreen() {
  const router = useRouter()
  const user = useAuthStore((s) => s.user)
  const clearAuth = useAuthStore((s) => s.clearAuth)

  const [name,  setName]  = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  const updateProfile   = useUpdateProfile()
  const uploadAvatar    = useUploadUserAvatar()
  const deleteAvatar    = useDeleteUserAvatar()

  const handleSave = async () => {
    setError('')
    try {
      await updateProfile.mutateAsync({ name, email })
      setSaved(true)
      setTimeout(() => setSaved(false), 2200)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to update profile.')
    }
  }

  const handleAvatarPress = () => {
    const options: { text: string; onPress?: () => void; style?: 'cancel' | 'destructive' }[] = [
      { text: 'Take Photo',    onPress: () => pickAvatar('camera') },
      { text: 'Choose from Library', onPress: () => pickAvatar('library') },
    ]
    if (user?.avatar_url) {
      options.push({ text: 'Remove Photo', style: 'destructive', onPress: handleRemoveAvatar })
    }
    options.push({ text: 'Cancel', style: 'cancel' })
    Alert.alert('Profile Photo', 'Update your profile picture', options)
  }

  const pickAvatar = async (source: 'camera' | 'library') => {
    const result =
      source === 'camera'
        ? await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaType.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          })

    if (!result.canceled && result.assets[0]) {
      try {
        await uploadAvatar.mutateAsync(result.assets[0].uri)
      } catch (e: unknown) {
        Alert.alert('Error', e instanceof Error ? e.message : 'Failed to upload photo.')
      }
    }
  }

  const handleRemoveAvatar = () => {
    Alert.alert('Remove Photo', 'Are you sure you want to remove your profile photo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteAvatar.mutateAsync()
          } catch (e: unknown) {
            Alert.alert('Error', e instanceof Error ? e.message : 'Failed to remove photo.')
          }
        },
      },
    ])
  }

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try { await logout() } catch {}
          queryClient.clear()
          await clearAuth()
          router.replace('/(auth)/sign-in')
        },
      },
    ])
  }

  const avatarBusy = uploadAvatar.isPending || deleteAvatar.isPending

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <View style={{ backgroundColor: Colors.brown, padding: 20, paddingBottom: 44 }}>
          <Text className="text-white text-[22px] font-sans-extrabold mb-5">My Profile</Text>
          <View className="flex-row items-center" style={{ gap: 14 }}>
            {/* Avatar */}
            <Pressable onPress={handleAvatarPress} disabled={avatarBusy}>
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  backgroundColor: Colors.amber,
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  opacity: avatarBusy ? 0.6 : 1,
                  borderWidth: 2.5,
                  borderColor: 'rgba(255,255,255,0.3)',
                }}
              >
                {user?.avatar_url ? (
                  <Image
                    source={{ uri: user.avatar_url }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                ) : (
                  <Text className="text-[28px] font-sans-extrabold text-brown">
                    {user?.name?.charAt(0) ?? '?'}
                  </Text>
                )}
              </View>
              {/* Camera badge */}
              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: Colors.terra,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: Colors.brown,
                }}
              >
                <Text style={{ fontSize: 11 }}>📷</Text>
              </View>
            </Pressable>

            <View>
              <Text className="text-white text-[18px] font-sans-extrabold">{user?.name}</Text>
              <Text style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13 }} className="font-sans mt-0.5">
                {user?.email}
              </Text>
              <Pressable onPress={handleAvatarPress} disabled={avatarBusy}>
                <Text style={{ color: Colors.amber, fontSize: 12, marginTop: 4 }} className="font-sans-bold">
                  {avatarBusy ? 'Updating…' : 'Change photo'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View className="px-4 pb-10" style={{ gap: 14, marginTop: -12 }}>
          {/* Account card */}
          <View
            style={{
              backgroundColor: Colors.card,
              borderRadius: 20,
              padding: 20,
              borderWidth: 1.5,
              borderColor: Colors.border,
              gap: 16,
              shadowColor: Colors.brown,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.07,
              shadowRadius: 16,
              elevation: 3,
            }}
          >
            <Text className="text-[14px] font-sans-bold text-brown">Account Information</Text>
            <Field
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              autoComplete="name"
            />
            <Field
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            {saved && (
              <View style={{ backgroundColor: Colors.successBg, borderRadius: 10, padding: 12 }}>
                <Text style={{ color: Colors.success, fontSize: 13, fontWeight: '600' }}>
                  ✓ Profile updated!
                </Text>
              </View>
            )}
            <ErrorMessage message={error} />
            <Button onPress={handleSave} loading={updateProfile.isPending}>
              Save Changes
            </Button>
          </View>

          {/* Security card */}
          <View
            style={{
              backgroundColor: Colors.card,
              borderRadius: 20,
              padding: 20,
              borderWidth: 1.5,
              borderColor: Colors.border,
              gap: 12,
              shadowColor: Colors.brown,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.07,
              shadowRadius: 16,
              elevation: 3,
            }}
          >
            <Text className="text-[14px] font-sans-bold text-brown">Security</Text>
            <Button variant="ghost" onPress={() => router.push('/change-password')}>
              Change Password
            </Button>
          </View>

          <Button variant="danger" onPress={handleSignOut}>Sign Out</Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
