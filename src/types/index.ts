export interface User {
  id: number
  name: string
  email: string
  avatar_url?: string | null
  created_at?: string
}

export type Species = 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Other'

export type Sex = 'male' | 'female'

export interface Pet {
  id: number
  name: string
  species: Species
  breed: string | null
  sex: Sex | null
  date_of_birth: string    // YYYY-MM-DD
  color: string            // hex, used for the card banner
  emoji: string
  photo_url: string | null
  vaccinations_count?: number
}

export interface Vaccination {
  id: number
  pet_id: number
  name: string
  date: string             // YYYY-MM-DD
  vet: string | null
  notes: string | null
  diseases: string[]
}

// API response shapes
export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}
