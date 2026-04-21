# Pawsync

A pet health tracking app built with React Native (Expo). Users can manage multiple pets, track vaccination records, and maintain their profile. The backend is a Laravel API using Sanctum Bearer token authentication.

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
| Package manager | pnpm |

## Prerequisites

Before you begin, make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or later
- [pnpm](https://pnpm.io/installation) — `npm install -g pnpm`
- [Expo CLI](https://docs.expo.dev/get-started/installation/) — `npm install -g expo-cli`
- [Expo Go](https://expo.dev/go) app on your iOS or Android device (for physical device testing)

For iOS simulator (macOS only):
- Xcode with iOS Simulator (install from the Mac App Store)

For Android emulator:
- [Android Studio](https://developer.android.com/studio) with an AVD configured

A running instance of the [Pawsync Laravel API](https://github.com/) is also required.

## Local Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd pawsync-app
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Open `.env` and set the API URL to point to your running Laravel backend:

```env
EXPO_PUBLIC_API_URL=http://localhost:8000/api
```

> **Note:** If you're testing on a physical device, `localhost` won't resolve to your machine. Use your local network IP instead (e.g. `http://192.168.1.x:8000/api`). You can find your IP with `ipconfig` (Windows) or `ifconfig` / `ip a` (macOS/Linux).

### 4. Start the development server

```bash
pnpm start
```

This launches the Expo dev server with a QR code in the terminal.

### 5. Run on a device or simulator

**Physical device (iOS or Android):**
- Open the Expo Go app
- Scan the QR code from the terminal

**iOS Simulator (macOS only):**
```bash
pnpm ios
```

**Android Emulator:**
```bash
pnpm android
```

**Web browser:**
```bash
pnpm web
```

## Available Scripts

| Command | Description |
|---|---|
| `pnpm start` | Start the Expo dev server |
| `pnpm ios` | Open in iOS Simulator |
| `pnpm android` | Open in Android Emulator |
| `pnpm web` | Open in the browser |
| `pnpm type-check` | Run TypeScript type checking |

## Project Structure

```
pawsync-app/
├── app/                    # expo-router screens (file-based routing)
│   ├── _layout.tsx         # Root layout: fonts, splash, auth guard, QueryClient
│   ├── index.tsx           # Entry redirect → (auth) or (tabs)
│   ├── (auth)/             # Unauthenticated screens (sign-in, sign-up, etc.)
│   ├── (tabs)/             # Authenticated tab screens (dashboard, profile)
│   ├── change-password.tsx
│   └── pets/               # Pet detail, edit, and vaccination screens
├── src/
│   ├── api/                # Axios API functions (auth, pets, vaccinations)
│   ├── hooks/              # TanStack Query hooks
│   ├── store/              # Zustand auth store
│   ├── components/         # Reusable UI components
│   ├── constants/          # Colors, breeds, vaccines
│   ├── types/              # Shared TypeScript types
│   └── utils/              # Date helpers
├── assets/images/          # App icons, splash, logo
├── global.css              # Tailwind base styles
├── tailwind.config.js
├── metro.config.js
├── babel.config.js
├── app.json
└── .env                    # Local environment variables (not committed)
```

## Authentication

The app uses Laravel Sanctum Bearer token authentication. On first launch, users are redirected to the sign-in screen. After successful authentication, the token is persisted in the device's secure storage (`expo-secure-store`) and automatically attached to all subsequent API requests.

## Troubleshooting

**Metro bundler cache issues:**
```bash
pnpm start --clear
```

**Expo Go version mismatch:**
Make sure the Expo Go app on your device is up to date. This project uses Expo SDK 52.

**Cannot connect to API on a physical device:**
Replace `localhost` in your `.env` with your machine's local network IP address.

**TypeScript errors:**
```bash
pnpm type-check
```
