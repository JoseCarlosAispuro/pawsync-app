# Pawsync — Project Context

This document is intended for developers and AI agents to understand the full architecture, conventions, and data flow of the Pawsync mobile app before making changes.

---

## Overview

Pawsync is a **pet health tracking app** built with React Native (Expo managed workflow). Users can manage multiple pets, track vaccination records, and maintain their profile. The backend is a **Laravel API** using **Sanctum Bearer token authentication**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native via Expo SDK 52 |
| Routing | expo-router (file-based) |
| Language | TypeScript (strict mode) |
| Styling | NativeWind v4 + Tailwind CSS v3 |
| State — server | TanStack Query v5 |
| State — auth | Zustand v5 |
| HTTP client | Axios |
| Auth persistence | expo-secure-store |
| Image picker | expo-image-picker |
| Date picker | @react-native-community/datetimepicker v9 |
| Package manager | pnpm |

---

## Project Structure

```
pawsync-app/
├── app/                        # expo-router screens (file-based routing)
│   ├── _layout.tsx             # Root layout: fonts, splash, auth guard, QueryClient
│   ├── index.tsx               # Entry redirect → (auth) or (tabs)
│   ├── (auth)/                 # Unauthenticated screens
│   │   ├── _layout.tsx
│   │   ├── sign-in.tsx
│   │   ├── sign-up.tsx
│   │   ├── forgot-password.tsx
│   │   └── reset-sent.tsx
│   ├── (tabs)/                 # Authenticated tab screens
│   │   ├── _layout.tsx
│   │   ├── index.tsx           # Pet dashboard
│   │   └── profile.tsx         # User profile + avatar
│   ├── change-password.tsx
│   └── pets/
│       ├── add.tsx
│       └── [id]/
│           ├── index.tsx       # Pet detail
│           ├── edit.tsx
│           └── vaccinations/
│               ├── index.tsx
│               ├── add.tsx
│               └── [vaxId]/edit.tsx
├── src/
│   ├── api/                    # Raw API functions (axios calls)
│   │   ├── client.ts           # Axios instance with auth interceptor
│   │   ├── auth.ts             # Auth + user profile + avatar
│   │   ├── pets.ts             # Pet CRUD + pet avatar
│   │   └── vaccinations.ts     # Vaccination CRUD
│   ├── hooks/                  # TanStack Query hooks
│   │   ├── useProfile.ts
│   │   ├── usePets.ts
│   │   └── useVaccinations.ts
│   ├── lib/
│   │   └── queryClient.ts      # Singleton QueryClient instance
│   ├── store/
│   │   └── authStore.ts        # Zustand store: token + user + SecureStore
│   ├── components/
│   │   ├── ui/                 # Reusable primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Field.tsx
│   │   │   ├── Label.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── BackButton.tsx
│   │   │   └── DatePickerField.tsx
│   │   ├── pets/
│   │   │   ├── PetForm.tsx     # Shared create/edit form
│   │   │   └── PetCard.tsx     # Dashboard grid card
│   │   ├── AuthShell.tsx       # Wrapper for auth screens
│   │   └── Logo.tsx
│   ├── constants/
│   │   ├── colors.ts           # Design tokens (Colors + PetPalettes)
│   │   ├── breeds.ts           # BREEDS, SPECIES_EMOJI, ALL_SPECIES
│   │   └── vaccines.ts         # VACCINE_NAMES, DISEASE_TAGS per species
│   ├── types/
│   │   └── index.ts            # All shared TypeScript types
│   └── utils/
│       └── date.ts             # calcAge, fmtDate, toApiDate
├── assets/images/              # App icons, splash, logo
├── global.css                  # Tailwind base/components/utilities
├── tailwind.config.js
├── metro.config.js             # withNativeWind wrapper
├── babel.config.js
├── app.json
└── .env                        # EXPO_PUBLIC_API_URL
```

---

## Environment

```env
EXPO_PUBLIC_API_URL=https://your-api.example.com/api
```

All API calls go through `src/api/client.ts` which reads this value. The axios instance automatically attaches the Bearer token and flattens Laravel validation errors into a single `error.message`.

---

## Authentication

**Flow:**
1. App boots → `app/_layout.tsx` calls `loadStoredAuth()` on mount
2. `loadStoredAuth` reads `auth_token` + `auth_user` from SecureStore and populates Zustand
3. `AuthGuard` (inside `_layout.tsx`) watches `token` + `isLoading` and redirects accordingly:
   - No token + not in `(auth)` group → replace to `/(auth)/sign-in`
   - Token present + in `(auth)` group → replace to `/(tabs)`
4. `app/index.tsx` also does an immediate `<Redirect>` based on token for first render

**Token storage:** `expo-secure-store` under keys `auth_token` and `auth_user`

**Axios interceptor** (`src/api/client.ts`): reads `auth_token` from SecureStore on every request and sets `Authorization: Bearer <token>`.

**Auth store** (`src/store/authStore.ts`):
```ts
{
  token: string | null
  user: User | null
  isLoading: boolean      // true until loadStoredAuth completes
  setAuth(token, user)    // persists to SecureStore
  setUser(user)           // partial update (e.g. after profile edit)
  clearAuth()             // removes from SecureStore
  loadStoredAuth()        // reads SecureStore → sets isLoading false when done
}
```

---

## Data Types

```ts
// src/types/index.ts

interface User {
  id: number
  name: string
  email: string
  avatar_url?: string | null
  created_at?: string
}

type Species = 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Other'
type Sex = 'male' | 'female'

interface Pet {
  id: number
  name: string
  species: Species
  breed: string | null
  sex: Sex | null           // stored as "sex" in API, shown as "Gender" in UI
  date_of_birth: string     // YYYY-MM-DD — API/DB column name; UI label is "Birthday"
  color: string             // hex — used as card banner background
  emoji: string             // species emoji
  photo_url: string | null  // set by the avatar endpoint, not the CRUD payload
  vaccinations_count?: number
}

interface Vaccination {
  id: number
  pet_id: number
  name: string
  date: string              // YYYY-MM-DD
  vet: string | null
  notes: string | null
  diseases: string[]
}
```

---

## API Reference

Base URL: `EXPO_PUBLIC_API_URL` (e.g. `https://api.example.com/api`)

All requests require: `Authorization: Bearer <token>` and `Accept: application/json`

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Login → `{ token, user }` |
| POST | `/auth/register` | Register → `{ token, user }` |
| POST | `/auth/logout` | Invalidate token |
| POST | `/auth/forgot-password` | Send reset email |

### User
| Method | Endpoint | Description |
|---|---|---|
| GET | `/user` | Get current user |
| PUT | `/user` | Update name/email |
| PUT | `/user/password` | Change password |
| POST | `/user/avatar` | Upload profile photo (multipart) |
| DELETE | `/user/avatar` | Remove profile photo |

### Pets
| Method | Endpoint | Description |
|---|---|---|
| GET | `/pets` | List user's pets |
| POST | `/pets` | Create pet |
| GET | `/pets/{id}` | Get single pet |
| PUT | `/pets/{id}` | Update pet |
| DELETE | `/pets/{id}` | Delete pet |
| POST | `/pets/{id}/avatar` | Upload pet photo (multipart) |
| DELETE | `/pets/{id}/avatar` | Remove pet photo |

**PetPayload** (create/update — does NOT include photo, handled separately):
```ts
{
  name: string
  species: string
  breed?: string | null
  sex?: 'male' | 'female' | null
  date_of_birth: string   // YYYY-MM-DD — DB column name; UI label is "Birthday"
  color: string           // hex
  emoji: string
}
```

**Avatar upload** uses `multipart/form-data` with field name `avatar`.

### Vaccinations
| Method | Endpoint | Description |
|---|---|---|
| GET | `/pets/{id}/vaccinations` | List vaccinations |
| POST | `/pets/{id}/vaccinations` | Create vaccination |
| PUT | `/pets/{id}/vaccinations/{vaxId}` | Update vaccination |
| DELETE | `/pets/{id}/vaccinations/{vaxId}` | Delete vaccination |

---

## State Management Pattern

### Server state — TanStack Query

Query keys are centralised per domain:
```ts
// usePets.ts
petKeys.all          → ['pets']
petKeys.detail(id)   → ['pets', id]

// useVaccinations.ts
vaxKeys.all(petId)   → ['vaccinations', petId]
```

**Convention:** mutations always invalidate or `setQueryData` on success. Never manually refetch.

**QueryClient singleton** lives in `src/lib/queryClient.ts` and is imported by both `app/_layout.tsx` (passed to `QueryClientProvider`) and any screen that needs to call `queryClient.clear()` directly (e.g. on logout).

### Client state — Zustand

Only `authStore` uses Zustand. Everything else is TanStack Query. Do not add new Zustand stores unless the state is genuinely global and not server-derived.

---

## Routing Conventions

- `app/(auth)/` — unauthenticated screens; `AuthGuard` redirects away if token exists
- `app/(tabs)/` — tab bar screens; `AuthGuard` redirects to sign-in if no token
- `app/pets/[id]/` — pet detail/edit; pet ID comes from `useLocalSearchParams<{ id: string }>()`
- Navigation: use `router.replace()` after auth events; use `router.push()` for normal navigation; use `router.back()` from edit/detail screens
- Pet detail (`app/pets/[id]/index.tsx`): sticky nav bar (Back + Edit) sits outside the `ScrollView` so it's always reachable. The hero section scrolls underneath it.

---

## Design System

### Colors (`src/constants/colors.ts`)
```ts
cream:   '#f0ebe0'   // app background
brown:   '#3d2314'   // primary text, headers
terra:   '#c45a5a'   // CTA / accent / active states
amber:   '#e8c97a'   // highlights, avatar background
card:    '#faf7f2'   // card backgrounds
muted:   '#9a8878'   // secondary text, placeholders
border:  '#e0d8cc'   // borders, dividers
white:   '#ffffff'
danger:  '#d04040'
success: '#3a7a44'
```

Pet card palette (`PetPalettes`): 6 hex values used as banner background colors when no photo is set.

### Fonts

DM Sans via `@expo-google-fonts/dm-sans`. Loaded in `app/_layout.tsx`.

| Class | Font |
|---|---|
| `font-sans` | DMSans_400Regular |
| `font-sans-medium` | DMSans_500Medium |
| `font-sans-bold` | DMSans_700Bold |
| `font-sans-extrabold` | DMSans_800ExtraBold |

### NativeWind / Tailwind

Custom colors and fonts are registered in `tailwind.config.js` and available as utility classes: `text-brown`, `text-terra`, `text-muted`, `bg-cream`, `bg-card`, etc.

**Important:** Do not use the function-style `style={({ pressed }) => ...}` on `Pressable` — it conflicts with NativeWind v4's style processing. Use `useState` for pressed state instead:
```tsx
const [pressed, setPressed] = useState(false)
<Pressable
  onPressIn={() => setPressed(true)}
  onPressOut={() => setPressed(false)}
  style={{ opacity: pressed ? 0.85 : 1 }}
/>
```

---

## Key Components

### `Button`
Props: `variant` (`primary` | `accent` | `ghost` | `danger`), `loading`, `disabled`, `small`

Uses inline styles (not className) for background/text colors. Pressed state managed with `useState`.

### `Field`
Thin wrapper around `TextInput` with a `Label` and consistent border/padding. Passes all `TextInputProps` through.

### `DatePickerField`
Props: `label`, `value` (YYYY-MM-DD string), `onChange`

- iOS: bottom sheet modal with a spinner picker. Toolbar has Cancel/Done buttons.
- Android: native date dialog shown inline.
- Uses `onValueChange` from `@react-native-community/datetimepicker` v9. **Critical:** `onValueChange` signature is `(event, date)` — NOT `(date)`.
- Uses a `useRef` (`selectedRef`) to hold the latest date synchronously to avoid stale closures when pressing Done.

### `PetForm`
Shared between add and edit screens. Collects: name, sex, species, breed (searchable dropdown), birthday (DatePickerField), color (palette picker), photo (camera/gallery).

`onSave(payload, localPhotoUri?)` — the form passes the pet data payload AND an optional local file URI separately. Parent screens are responsible for calling the avatar upload endpoint after saving.

**Photo flow:**
- `photoMode: 'emoji'` → color palette + species emoji; no photo upload
- `photoMode: 'photo'` → user picks from camera/gallery; URI stored locally
- On save: if `localPhotoUri` is set (local path, not an `http` URL), the parent screen uploads it via `POST /pets/{id}/avatar`

### `PetCard`
Displays pet in a 2-column grid. Shows `photo_url` as a full-bleed banner image when set, otherwise renders `color` background + `emoji`.

---

## Adding New Features — Checklist

**New screen:**
1. Create file in `app/` following existing route structure
2. If it needs data, add an API function in `src/api/` and a hook in `src/hooks/`
3. If it's a protected screen, ensure it's outside `(auth)/`

**New API endpoint:**
1. Add the function to the relevant file in `src/api/`
2. Add a TanStack Query hook in `src/hooks/`
3. Invalidate the relevant query keys on mutation success

**New pet field:**
1. Add to `Pet` interface in `src/types/index.ts`
2. Add to `PetPayload` in `src/api/pets.ts` if it's part of create/update
3. Add the UI field in `src/components/pets/PetForm.tsx`
4. Wire the field into `handleSave`

---

## Known Decisions & Gotchas

- **`sex` vs `gender`:** The API column is `sex`. The UI label says "Gender". Do not rename the API field.
- **`date_of_birth` vs `birthdate`:** The DB column and API field is `date_of_birth`. The UI label is "Birthday". Internal form state uses `birthdate` as a variable name but it maps to `date_of_birth` in the payload and API response.
- **Avatar is separate from CRUD:** `photo_url` is NOT part of `PetPayload`. Avatar is uploaded via a dedicated `POST /avatar` endpoint after the pet is created/updated. This is because the pet ID is needed for the upload URL.
- **`expo-image-picker`:** Use `ImagePicker.MediaType.Images` (not the deprecated `MediaTypeOptions.Images`).
- **`@react-native-community/datetimepicker` v9:** `onValueChange` takes `(event, date)`, not just `(date)`. Passing only `(date)` silently receives the event object and the date never updates.
- **Cache clearing on logout:** `queryClient.clear()` must be called before `clearAuth()` on sign-out to prevent the next user from seeing stale data. Import `queryClient` from `src/lib/queryClient.ts`.
- **NativeWind + Pressable:** function-style `style` prop breaks NativeWind v4. Always use `useState` for pressed feedback.
- **`babel-preset-expo`:** Must be explicitly listed in `devDependencies` even though it's a transitive dep of `expo`.
- **`@babel/runtime`:** Must be in `dependencies` (not `devDependencies`).
- **`nativewind/babel` preset:** Do NOT add it to `babel.config.js`. NativeWind v4 uses `jsxImportSource` in `babel-preset-expo` and `withNativeWind` in `metro.config.js` instead.
