# Killerparty

This repository contains the source code of the **Killerparty** app, API included - a social game where players must eliminate their targets while avoiding being killed themselves.

## 🏗️ Project Structure

This monorepo contains three applications:

- **`/api`** - REST API (Symfony + FrankenPHP + PostgreSQL + Mercure), see [api/README.md](api/README.md)
- **`/web`** - Marketing website (React + Vite + Tailwind CSS)
- **`/mobile`** - Cross-platform mobile app (React Native + Expo)

## 🛠️ Tech Stack

- **TypeScript** - Type-safe development
- **React** - UI framework
- **React Native** - Mobile development
- **Expo** - Mobile development platform
- **Vite** - Build tool for web
- **Tailwind CSS** - Styling (web)
- **React Query** - Data fetching & caching
- **Paraglide JS** - Internationalization

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- For mobile development: [Expo Go](https://expo.dev/go) app on your phone, or iOS Simulator/Android Emulator

### Web Application

Navigate to the web directory and install dependencies:

```bash
cd web
npm install
```

Start the development server:

```bash
npm start
```

The web app will be available at `https://localhost:4000`

Build for production:

```bash
npm run build
```

### Mobile Application

Navigate to the mobile directory and install dependencies:

```bash
cd mobile
npm install
```

Start the Expo development server:

```bash
npm start
```

Run on specific platforms:

- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app for physical device

Build for production:

```bash
# Android
npm run build:android

# iOS
npm run build:ios
```

- `/mobile/messages/` and `/web/messages/` (compiled to `paraglide/` by `npm run paraglide`)

## 📱 Features

- Real-time game updates via Server-Sent Events (SSE)
- Push notifications for game events
- Multiple game modes (Free-for-all, Game Master)
- Custom missions creation
- Avatar selection
- Room management
- Multi-language support

## 📄 License

This project is private and proprietary.
