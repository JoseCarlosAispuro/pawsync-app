import { useState } from 'react'
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { SafeAreaView } from 'react-native-safe-area-context'
import type { PetPayload } from '@/api/pets'
import { ALL_SPECIES, BREEDS, SPECIES_EMOJI } from '@/constants/breeds'
import { Colors, PetPalettes } from '@/constants/colors'
import type { Pet, Sex, Species } from '@/types'
import { BackButton } from '../ui/BackButton'
import { Button } from '../ui/Button'
import { DatePickerField } from '../ui/DatePickerField'
import { ErrorMessage } from '../ui/ErrorMessage'
import { Field } from '../ui/Field'
import { Label } from '../ui/Label'

interface PetFormProps {
  pet?: Pet
  onSave: (payload: PetPayload, localPhotoUri?: string | null) => Promise<void>
  onDelete?: () => Promise<void>
  onBack: () => void
  saving?: boolean
  error?: string
}

export function PetForm({ pet, onSave, onDelete, onBack, saving, error }: PetFormProps) {
  const isEdit = !!pet

  const [name,       setName]       = useState(pet?.name      ?? '')
  const [species,    setSpecies]    = useState<Species>(pet?.species ?? 'Dog')
  const [breed,      setBreed]      = useState(pet?.breed     ?? '')
  const [sex,        setSex]        = useState<Sex | null>(pet?.sex ?? null)
  const [birthdate,  setBirthdate]  = useState(pet?.date_of_birth ?? '')
  const [color,      setColor]      = useState(pet?.color     ?? Colors.amber)
  const [photoUri,   setPhotoUri]   = useState<string | null>(pet?.photo_url ?? null)
  const [photoMode,  setPhotoMode]  = useState<'emoji' | 'photo'>(pet?.photo_url ? 'photo' : 'emoji')
  const [showBreed,  setShowBreed]  = useState(false)
  const [breedSearch, setBreedSearch] = useState('')

  const handleSpeciesChange = (s: Species) => { setSpecies(s); setBreed('') }

  const filteredBreeds = (BREEDS[species] ?? BREEDS.Other).filter((b) =>
    b.toLowerCase().includes(breedSearch.toLowerCase())
  )

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    })
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri)
    }
  }

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    })
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri)
    }
  }

  const handlePhotoPress = () => {
    Alert.alert('Pet Photo', 'Choose source', [
      { text: 'Camera',  onPress: takePhoto },
      { text: 'Gallery', onPress: pickPhoto },
      { text: 'Cancel',  style: 'cancel' },
    ])
  }

  const canSave = name.trim() !== '' && birthdate !== ''

  const handleSave = async () => {
    if (!canSave) return
    const localPhotoUri =
      photoMode === 'photo' && photoUri && !photoUri.startsWith('http')
        ? photoUri
        : null
    await onSave(
      {
        name: name.trim(),
        species,
        breed: breed || null,
        sex,
        date_of_birth: birthdate,
        color,
        emoji: SPECIES_EMOJI[species],
      },
      localPhotoUri,
    )
  }

  const handleDelete = () => {
    Alert.alert(
      `Delete ${pet?.name}?`,
      `This will permanently remove ${pet?.name} and all their data. This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: `Delete ${pet?.name}`, style: 'destructive', onPress: () => onDelete?.() },
      ],
    )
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
        <BackButton onPress={onBack} />
        <Text className="text-[19px] font-sans-extrabold text-brown">
          {isEdit ? `Edit ${pet.name}` : 'Add New Pet'}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 18, gap: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Photo mode toggle */}
        <View style={{ gap: 12 }}>
          <Label>Pet Photo</Label>
          <View className="flex-row" style={{ gap: 10 }}>
            {(['emoji', 'photo'] as const).map((mode) => {
              const on = photoMode === mode
              const label = mode === 'emoji' ? '🎨 Use Default' : '📷 Real Photo'
              return (
                <Pressable
                  key={mode}
                  onPress={() => setPhotoMode(mode)}
                  style={{
                    flex: 1,
                    paddingVertical: 11,
                    borderRadius: 12,
                    borderWidth: 1.5,
                    borderColor: on ? Colors.terra : Colors.border,
                    backgroundColor: on ? Colors.terra + '18' : 'rgba(255,255,255,0.7)',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{ color: on ? Colors.terra : Colors.muted, fontSize: 13, fontWeight: on ? '700' : '500' }}
                    className="font-sans"
                  >
                    {label}
                  </Text>
                </Pressable>
              )
            })}
          </View>

          {photoMode === 'emoji' ? (
            <View className="items-center" style={{ gap: 14 }}>
              <View
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 28,
                  backgroundColor: color,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 46 }}>{SPECIES_EMOJI[species]}</Text>
              </View>

              {/* Color picker — ring style so layout never shifts */}
              <View style={{ gap: 8 }}>
                <Label>Card Color</Label>
                <View className="flex-row justify-center" style={{ gap: 6 }}>
                  {PetPalettes.map((pc) => {
                    const active = color === pc
                    return (
                      <Pressable
                        key={pc}
                        onPress={() => setColor(pc)}
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 19,
                          borderWidth: 2.5,
                          borderColor: active ? Colors.brown : 'transparent',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <View
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 13,
                            backgroundColor: pc,
                          }}
                        />
                      </Pressable>
                    )
                  })}
                </View>
              </View>
            </View>
          ) : (
            <Pressable
              onPress={handlePhotoPress}
              style={{
                height: 160,
                borderRadius: 20,
                overflow: 'hidden',
                borderWidth: photoUri ? 0 : 2,
                borderStyle: 'dashed',
                borderColor: Colors.border,
                backgroundColor: photoUri ? 'transparent' : 'rgba(255,255,255,0.6)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {photoUri ? (
                <>
                  <Image
                    source={{ uri: photoUri }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                  <View
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      backgroundColor: 'rgba(0,0,0,0.35)',
                      paddingVertical: 6,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ color: '#fff', fontSize: 12 }} className="font-sans-bold">
                      Tap to change photo
                    </Text>
                  </View>
                </>
              ) : (
                <View className="items-center" style={{ gap: 8 }}>
                  <Text style={{ fontSize: 24 }}>📷</Text>
                  <Text className="text-[14px] font-sans-bold text-brown">Take or Upload a Photo</Text>
                  <Text className="text-[12px] text-muted font-sans">Tap to open camera or gallery</Text>
                </View>
              )}
            </Pressable>
          )}
        </View>

        <Field label="Pet Name" value={name} onChangeText={setName} placeholder="e.g. Biscuit" />

        {/* Sex selector */}
        <View style={{ gap: 8 }}>
          <Label>Gender</Label>
          <View className="flex-row" style={{ gap: 10 }}>
            {(['male', 'female'] as Sex[]).map((g) => {
              const on = sex === g
              const label = g === 'male' ? '♂  Male' : '♀  Female'
              return (
                <Pressable
                  key={g}
                  onPress={() => setSex(on ? null : g)}
                  style={{
                    flex: 1,
                    paddingVertical: 11,
                    borderRadius: 12,
                    borderWidth: 1.5,
                    borderColor: on ? Colors.terra : Colors.border,
                    backgroundColor: on ? Colors.terra + '18' : 'rgba(255,255,255,0.7)',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{ color: on ? Colors.terra : Colors.muted, fontSize: 14, fontWeight: on ? '700' : '500' }}
                    className="font-sans"
                  >
                    {label}
                  </Text>
                </Pressable>
              )
            })}
          </View>
        </View>

        {/* Species selector */}
        <View style={{ gap: 8 }}>
          <Label>Species</Label>
          <View className="flex-row flex-wrap" style={{ gap: 8 }}>
            {ALL_SPECIES.map((s) => {
              const on = species === s
              return (
                <Pressable
                  key={s}
                  onPress={() => handleSpeciesChange(s)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 10,
                    borderWidth: 1.5,
                    borderColor: on ? Colors.terra : Colors.border,
                    backgroundColor: on ? Colors.terra + '18' : 'rgba(255,255,255,0.7)',
                  }}
                >
                  <Text style={{ color: on ? Colors.terra : Colors.muted, fontSize: 13, fontWeight: on ? '700' : '500' }}>
                    {SPECIES_EMOJI[s]} {s}
                  </Text>
                </Pressable>
              )
            })}
          </View>
        </View>

        {/* Breed picker trigger */}
        <View style={{ gap: 6 }}>
          <Label>Breed</Label>
          <Pressable
            onPress={() => { setBreedSearch(''); setShowBreed(true) }}
            style={{
              borderRadius: 14,
              borderWidth: 1.5,
              borderColor: breed ? Colors.terra : Colors.border,
              backgroundColor: 'rgba(255,255,255,0.9)',
              paddingHorizontal: 16,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ color: breed ? Colors.brown : Colors.muted, fontSize: 15 }} className="font-sans">
              {breed || 'Select breed…'}
            </Text>
            <Text className="text-muted text-[16px]">⌄</Text>
          </Pressable>
        </View>

        {/* Birthday date picker */}
        <DatePickerField
          label="Birthday"
          value={birthdate}
          onChange={setBirthdate}
        />

        <ErrorMessage message={error} />

        <Button onPress={handleSave} loading={saving} disabled={!canSave || saving}>
          {isEdit ? 'Save Changes' : 'Add Pet'}
        </Button>

        {isEdit && onDelete ? (
          <Button variant="danger" onPress={handleDelete} disabled={saving}>
            Delete Pet
          </Button>
        ) : null}
      </ScrollView>

      {/* Breed picker modal with search */}
      <Modal visible={showBreed} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.card }}>
          {/* Modal header */}
          <View
            style={{
              padding: 20,
              borderBottomWidth: 1,
              borderBottomColor: Colors.border,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text className="text-[17px] font-sans-extrabold text-brown">Select Breed</Text>
            <Pressable onPress={() => setShowBreed(false)}>
              <Text className="text-terra font-sans-bold text-[15px]">Done</Text>
            </Pressable>
          </View>

          {/* Search input */}
          <View
            style={{
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: Colors.border,
            }}
          >
            <TextInput
              value={breedSearch}
              onChangeText={setBreedSearch}
              placeholder="Search breeds…"
              placeholderTextColor={Colors.muted}
              autoCorrect={false}
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderRadius: 12,
                borderWidth: 1.5,
                borderColor: Colors.border,
                paddingHorizontal: 14,
                paddingVertical: 10,
                fontSize: 15,
                color: Colors.brown,
                fontFamily: 'DMSans_400Regular',
              }}
            />
          </View>

          <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 32 }}>
            {filteredBreeds.length === 0 ? (
              <Text
                style={{ color: Colors.muted, fontSize: 14, textAlign: 'center', marginTop: 24 }}
                className="font-sans"
              >
                No breeds match "{breedSearch}"
              </Text>
            ) : (
              filteredBreeds.map((b) => (
                <Pressable
                  key={b}
                  onPress={() => { setBreed(b); setShowBreed(false) }}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    backgroundColor: breed === b ? Colors.terra + '18' : 'transparent',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text
                    style={{
                      color: breed === b ? Colors.terra : Colors.brown,
                      fontSize: 14,
                      fontWeight: breed === b ? '700' : '500',
                    }}
                  >
                    {b}
                  </Text>
                  {breed === b ? <Text style={{ color: Colors.terra }}>✓</Text> : null}
                </Pressable>
              ))
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  )
}
