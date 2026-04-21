import { useState } from 'react'
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import type { VaccinationPayload } from '@/api/vaccinations'
import { DISEASE_TAGS, VACCINE_NAMES } from '@/constants/vaccines'
import { Colors } from '@/constants/colors'
import type { Pet, Vaccination } from '@/types'
import { BackButton } from '../ui/BackButton'
import { Button } from '../ui/Button'
import { ErrorMessage } from '../ui/ErrorMessage'
import { Field } from '../ui/Field'
import { Label } from '../ui/Label'

interface VaccineFormProps {
  pet?: Pet
  vaccination?: Vaccination
  onSave: (payload: VaccinationPayload) => Promise<void>
  onDelete?: () => Promise<void>
  onBack: () => void
  saving?: boolean
  error?: string
}

export function VaccineForm({ pet, vaccination, onSave, onDelete, onBack, saving, error }: VaccineFormProps) {
  const isEdit = !!vaccination

  const [name,     setName]     = useState(vaccination?.name     ?? '')
  const [date,     setDate]     = useState(vaccination?.date     ?? '')
  const [vet,      setVet]      = useState(vaccination?.vet      ?? '')
  const [notes,    setNotes]    = useState(vaccination?.notes    ?? '')
  const [diseases, setDiseases] = useState<string[]>(vaccination?.diseases ?? [])
  const [showVaxPicker, setShowVaxPicker] = useState(false)
  const [search,   setSearch]   = useState('')

  const species    = pet?.species ?? 'Other'
  const vaxList    = VACCINE_NAMES[species] ?? VACCINE_NAMES.Other
  const diseaseList = DISEASE_TAGS[species]  ?? DISEASE_TAGS.Other
  const filtered   = vaxList.filter((v) => v.toLowerCase().includes(search.toLowerCase()))

  const toggleDisease = (d: string) =>
    setDiseases((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d])

  const canSave = name.trim() !== '' && date !== ''

  const handleSave = async () => {
    if (!canSave) return
    await onSave({
      name: name.trim(),
      date,
      vet: vet || null,
      notes: notes || null,
      diseases,
    })
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete this record?',
      'This vaccine dose record will be permanently removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete?.() },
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
        <View style={{ flex: 1 }}>
          <Text className="text-[19px] font-sans-extrabold text-brown">
            {isEdit ? 'Edit Vaccine' : 'Add Vaccine'}
          </Text>
          {pet ? (
            <Text className="text-[12px] text-muted font-sans">{pet.name}'s record</Text>
          ) : null}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 18, gap: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Vaccine name picker trigger */}
        <View style={{ gap: 6 }}>
          <Label>Vaccine Name</Label>
          <Pressable
            onPress={() => { setShowVaxPicker(true); setSearch('') }}
            style={{
              borderRadius: 14,
              borderWidth: 1.5,
              borderColor: name ? Colors.terra : Colors.border,
              backgroundColor: 'rgba(255,255,255,0.9)',
              paddingHorizontal: 16,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ color: name ? Colors.brown : Colors.muted, fontSize: 15 }} className="font-sans">
              {name || 'Select vaccine…'}
            </Text>
            <Text className="text-muted text-[16px]">⌄</Text>
          </Pressable>
        </View>

        {/* Disease tags */}
        <View style={{ gap: 8 }}>
          <Label>Diseases Covered</Label>
          <View className="flex-row flex-wrap" style={{ gap: 8 }}>
            {diseaseList.map((d) => {
              const on = diseases.includes(d)
              return (
                <Pressable
                  key={d}
                  onPress={() => toggleDisease(d)}
                  style={{
                    paddingHorizontal: 13,
                    paddingVertical: 7,
                    borderRadius: 20,
                    borderWidth: 1.5,
                    borderColor: on ? Colors.terra : Colors.border,
                    backgroundColor: on ? Colors.terra : 'rgba(255,255,255,0.8)',
                  }}
                >
                  <Text style={{ color: on ? '#fff' : Colors.muted, fontSize: 12, fontWeight: on ? '700' : '500' }}>
                    {d}
                  </Text>
                </Pressable>
              )
            })}
          </View>
          {diseases.length === 0 ? (
            <Text className="text-[12px] text-muted font-sans mt-1">
              Select all diseases this vaccine covers
            </Text>
          ) : null}
        </View>

        <Field
          label="Date Administered"
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
          keyboardType="numeric"
        />
        <Field
          label="Vet / Clinic"
          value={vet}
          onChangeText={setVet}
          placeholder="e.g. City Vet Clinic"
        />

        {/* Notes */}
        <View style={{ gap: 6 }}>
          <Label>Notes</Label>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Any additional notes…"
            placeholderTextColor={Colors.muted}
            multiline
            numberOfLines={4}
            style={{
              borderRadius: 14,
              borderWidth: 1.5,
              borderColor: Colors.border,
              backgroundColor: 'rgba(255,255,255,0.9)',
              paddingHorizontal: 16,
              paddingVertical: 13,
              fontSize: 15,
              color: Colors.brown,
              height: 90,
              textAlignVertical: 'top',
            }}
            className="font-sans"
          />
        </View>

        <ErrorMessage message={error} />

        <Button onPress={handleSave} loading={saving} disabled={!canSave || saving}>
          {isEdit ? 'Save Changes' : 'Add Vaccine'}
        </Button>

        {isEdit && onDelete ? (
          <Button variant="danger" onPress={handleDelete} disabled={saving}>
            Delete Record
          </Button>
        ) : null}
      </ScrollView>

      {/* Vaccine picker modal */}
      <Modal visible={showVaxPicker} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.card }}>
          <View style={{ padding: 20, gap: 12, borderBottomWidth: 1, borderBottomColor: Colors.border }}>
            <View className="flex-row items-center justify-between">
              <Text className="text-[17px] font-sans-extrabold text-brown">Select Vaccine</Text>
              <Pressable onPress={() => setShowVaxPicker(false)}>
                <Text className="text-terra font-sans-bold text-[15px]">Done</Text>
              </Pressable>
            </View>
            {/* Search input */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 12,
                borderWidth: 1.5,
                borderColor: Colors.border,
                backgroundColor: '#fff',
                paddingHorizontal: 12,
              }}
            >
              <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
              <TextInput
                autoFocus
                value={search}
                onChangeText={setSearch}
                placeholder="Search vaccines…"
                placeholderTextColor={Colors.muted}
                style={{ flex: 1, paddingVertical: 11, fontSize: 14, color: Colors.brown }}
                className="font-sans"
              />
            </View>
          </View>

          <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 32 }}>
            {filtered.length === 0 ? (
              <Text className="text-muted font-sans text-[14px] text-center py-5">
                No vaccines match "{search}"
              </Text>
            ) : (
              filtered.map((v) => (
                <TouchableOpacity
                  key={v}
                  onPress={() => { setName(v); setShowVaxPicker(false) }}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    backgroundColor: name === v ? Colors.terra + '18' : 'transparent',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={{ color: name === v ? Colors.terra : Colors.brown, fontSize: 14, fontWeight: name === v ? '700' : '500' }}>
                    {v}
                  </Text>
                  {name === v ? <Text style={{ color: Colors.terra }}>✓</Text> : null}
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  )
}
