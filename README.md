# Onotepad - Offline Notepad App 📝

A simple, fast, and offline-first notepad application built with Expo and React Native. Perfect for quick notes, ideas, and thoughts - everything is saved locally on your device.

## Features

- ✨ **Offline First**: All notes are saved locally on your device
- 📱 **Cross-Platform**: Works on iOS, Android, and Web
- 🎨 **Dark Mode Support**: Automatically switches between light and dark themes
- ⚡ **Fast & Responsive**: Built with React Native for optimal performance
- 💾 **Auto-Save**: Notes are automatically saved as you type
- 📝 **Simple & Clean**: Minimal UI focused on writing

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app:

   ```bash
   npm start
   ```

3. Choose how to run:
   - **Expo Go**: Scan the QR code with Expo Go app or your phone's camera
   - **Android Emulator**: Press `a` in the terminal
   - **iOS Simulator**: Press `i` in the terminal (macOS only)
   - **Web**: Press `w` in the terminal

## Running on Your Device

### Same WiFi Network

```bash
npm start
# Make sure your phone is on the same WiFi as your computer
# Scan the QR code with Expo Go app
```

### Different Network (Tunnel Mode)

```bash
npx expo start --tunnel
# Scan the QR code with Expo Go
```

## Project Structure

```
app/
  (tabs)/           # Tab navigation layout
    index.tsx       # Notes list and editor
explore.tsx         # Secondary tab (optional)
components/
  note-editor.tsx   # Note editor components
hooks/
  use-notes-storage.ts  # Local storage management
```

## How to Use

1. **Create a Note**: Tap the "+ New" button
2. **Edit a Note**: Tap any note in the list
3. **Delete a Note**: Swipe left or tap the × button
4. **Save**: Changes are auto-saved as you type

## Tech Stack

- **Framework**: React Native with Expo
- **Routing**: Expo Router (file-based routing)
- **Storage**: AsyncStorage (local persistence)
- **Styling**: React Native StyleSheet with themed components
- **Language**: TypeScript

## Available Scripts

```bash
npm start              # Start development server
npm run android        # Start on Android emulator
npm run ios           # Start on iOS simulator
npm run web           # Start web version
npm run lint          # Run ESLint
npm run reset-project # Reset to blank slate
```

## Building for Production

### Using EAS Build (Recommended)

1. Create an [EAS account](https://expo.dev/eas)
2. Build for your platform:
   ```bash
   eas build --platform android   # For Android
   eas build --platform ios       # For iOS (macOS only)
   ```

### Local Build

```bash
# Android (requires Android Studio setup)
eas build --platform android --local

# iOS (requires Xcode, macOS only)
eas build --platform ios --local
```

## Troubleshooting

### "Failed to download remote update" error

This happens when your device can't connect to the dev server:

1. Ensure both devices are on the same WiFi network
2. Or use tunnel mode: `npx expo start --tunnel`

### Port already in use

```bash
# Kill the process using the port
lsof -ti :8081 | xargs kill -9

# Or start on a different port
npx expo start --port 8082
```

### Clearing cache

```bash
# Clear Metro cache
npx expo start --clear

# Clear AsyncStorage data (from device/emulator)
# In the app: delete all notes and restart
```

## Contributing

Feel free to fork and submit pull requests for any improvements!

## License

MIT
