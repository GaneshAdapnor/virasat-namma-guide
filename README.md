# Virasat – Namma Guide 🏛️

A mobile heritage guide app for Karnataka's rich cultural and historical sites, built with React, TypeScript, and Capacitor for Android.

---

## Problem Statement

Karnataka is home to dozens of UNESCO and national heritage sites — Hampi, Badami, Belur, Mysore Palace, and more. Yet most visitors arrive with no context, no audio guide, and no easy way to discover nearby sites. **Virasat** solves this by putting a complete heritage guide in every visitor's pocket.

---

## Features

- **Home Screen** — Hero banner, quick-action grid, nearby places, upcoming events
- **Nearby Places** — Map view with distance-sorted heritage sites
- **Place Details** — Overview, Gallery, Audio Guide tab, entry fees, timings, facilities
- **QR Scanner** — Real camera-based QR code scanning to instantly identify heritage markers
- **Audio Guide** — Native text-to-speech narration for each heritage site track
- **Check-In** — Record and log visits to heritage sites with timestamps
- **Favourites** — Save and manage favourite places across sessions
- **Categories** — Filter places by Temples, Fort & Palaces, Caves, Museums, Nature
- **Events** — Upcoming heritage events with registration interest
- **Search** — Full-text search across place names, locations, and categories
- **Profile** — User stats (check-ins, favourites, cities explored)
- **Multi-language Support** — English, Kannada, Hindi, Tamil, Telugu
- **Settings** — Notifications, offline maps, HD audio toggles
- **Offline-ready** — Favourites and check-ins stored in localStorage

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Mobile Shell | Capacitor 5 (Android) |
| Styling | Custom CSS with CSS variables |
| Icons | Lucide React |
| QR Scanning | html5-qrcode |
| Audio | @capacitor-community/text-to-speech |
| Storage | localStorage (via Capacitor) |
| Build | Gradle 8.13, Android SDK 33 |

---

## Project Structure

```
virasat-app/
├── src/
│   ├── App.tsx               # Main app with all screens and routing
│   ├── main.tsx              # React entry point
│   ├── index.css             # Global styles and CSS variables
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces (Place, Event, Track, CheckIn)
│   ├── data/
│   │   └── index.ts          # App data (places, events, playlist, image URLs)
│   └── assets/               # Static assets
├── android/                  # Capacitor Android project
│   └── app/
│       └── src/main/
│           ├── AndroidManifest.xml   # App permissions
│           └── java/com/virasat/namaguide/
│               └── MainActivity.java
├── public/                   # Public static files
├── capacitor.config.ts       # Capacitor configuration
├── package.json              # Node dependencies
├── vite.config.ts            # Vite build config
└── README.md
```

---

## Installation & Setup

### Prerequisites

- Node.js 18+
- npm 9+
- Android Studio (for mobile build)
- Android SDK 33+
- Java 21 (JBR bundled with Android Studio)

### 1. Clone the repository

```bash
git clone https://github.com/GaneshAdapnor/virasat-app.git
cd virasat-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run in browser (development)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
```

### 5. Sync to Android

```bash
npx cap sync android
```

### 6. Open in Android Studio

```bash
npx cap open android
```

Then click **Run ▶** in Android Studio to deploy to a connected device or emulator.

---

## Android Permissions

The app requests the following permissions:

| Permission | Purpose |
|---|---|
| `INTERNET` | Load heritage images and data |
| `CAMERA` | QR code scanning |
| `ACCESS_FINE_LOCATION` | Nearby places detection |
| `ACCESS_COARSE_LOCATION` | Fallback location |
| `POST_NOTIFICATIONS` | Event alerts |
| `RECORD_AUDIO` | Voice guide interactions |
| `WAKE_LOCK` | Audio playback when screen off |
| `FLASHLIGHT` | QR scanner torch |

---

## Screens Overview

| Screen | Description |
|---|---|
| Home | Main dashboard with hero, quick actions, nearby places, events |
| Search | Full-text search with popular suggestions |
| Nearby | Map + sorted list of heritage sites |
| Place Details | Tabs: Overview, Gallery, Audio Guide, Info |
| QR Scanner | Live camera scanner for heritage site QR codes |
| Audio Guide | Native TTS narration with progress tracking |
| Check-In | Log visits with timestamp |
| My Check-Ins | History of visited sites |
| Favourites | Saved places list |
| Categories | Filter by type: Temples, Forts, Caves, Museums, Nature |
| Events | Upcoming heritage events with one-tap registration |
| Map View | Interactive SVG map with place pins |
| Profile | Stats, language selector, settings links |
| Language | Multi-language selection (5 languages) |
| Settings | Toggle notifications, offline maps, HD audio |
| Help & FAQ | Collapsible FAQ + contact options |
| About | App info, privacy policy, terms |

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production (TypeScript + Vite)
npm run lint      # Run ESLint
npm run preview   # Preview production build locally
```

---

## App ID & Configuration

- **App ID:** `com.virasat.namaguide`
- **App Name:** Virasat – Namma Guide
- **Min SDK:** 22 (Android 5.1)
- **Target SDK:** 33 (Android 13)
- **Version:** 1.0.0

---

## Heritage Sites Covered

1. Hampi Heritage Site — Koppal, Karnataka (UNESCO World Heritage)
2. Badami Caves — Bagalkote, Karnataka
3. Aihole Temples — Bagalkote, Karnataka
4. Gokarna Mahabaleshwar — Uttara Kannada, Karnataka
5. Belur Chennakeshava Temple — Hassan, Karnataka
6. Chitradurga Fort — Chitradurga, Karnataka
7. Mysore Palace — Mysuru, Karnataka
8. Indian Music Museum — Bengaluru, Karnataka

---

## Future Improvements

- [ ] Google Maps integration for real GPS navigation
- [ ] Backend API with real heritage site database
- [ ] User authentication and cloud sync
- [ ] Offline map tile downloads
- [ ] Multilingual audio narrations
- [ ] AR (Augmented Reality) site overlay
- [ ] Community reviews and photos
- [ ] Ticket booking integration

---

## License

MIT License — free to use for educational purposes.

---

**Made with ❤️ in Karnataka, India**
