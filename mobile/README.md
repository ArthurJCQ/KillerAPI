# Killerparty Mobile

A mobile application for playing the classic "Killer" party game with friends. Built with React Native and Expo.

## About

Killerparty is a social deduction game where players are assigned secret missions to "eliminate" other players. Create or join a room, get your target and mission, and try to complete it without getting caught!

## Features

- Create and join game rooms with QR codes or room codes
- Onboarding flow with avatar and pseudo selection
- Real-time game state updates
- Push notifications
- Multi-language support (English, French)
- Dark mode support

## Tech Stack

- **Framework**: [Expo](https://expo.dev) (SDK 58)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) with file-based routing
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Data Fetching**: [TanStack Query](https://tanstack.com/query)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Testing**: [Maestro](https://maestro.mobile.dev/) for E2E tests

## Getting Started

### Prerequisites

- Node.js 22+
- npm
- iOS Simulator (macOS) or Android Emulator

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm start
```

Then press:
- `i` to open in iOS Simulator
- `a` to open in Android Emulator
- Scan the QR code with Expo Go on your device

### Building

Build for Android:

```bash
npm run build:android:dev    # Development build
npm run build:android:prod   # Production build
```

Build for iOS:

```bash
npm run build:ios:preview    # Preview build
npm run build:ios:prod       # Production build
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Expo development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run format:check` | Check code formatting with Prettier |
| `npm run format:fix` | Fix code formatting |
| `npm test` | Run Maestro E2E tests |

## Project Structure

```
mobile/
├── app/                    # File-based routes (Expo Router)
│   ├── onboarding/         # User onboarding screens
│   ├── create-room/        # Room creation flow
│   ├── join-room/          # Join room flow
│   ├── room/[roomId]/      # Dynamic room routes
│   │   ├── pending/        # Waiting room screens
│   │   ├── in-game/        # Active game screens
│   │   └── ended/          # Game over screens
│   └── settings/           # App settings
├── components/             # Reusable UI components
├── services/               # API and external services
├── stores/                 # Zustand state stores
├── hooks/                  # Custom React hooks
├── helpers/                # Utility functions
├── locales/                # i18n translation files
└── images/                 # Static assets
```

## License

Private - All rights reserved.
