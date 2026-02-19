# Android Support for Onotepad

## Overview

This document provides information about Android support and setup for the Onotepad React Native Expo application.

## Android Configuration

### App Configuration (app.json)

The Android settings are configured in `app.json` under the `expo.android` section:

```json
"android": {
  "adaptiveIcon": {
    "backgroundColor": "#E6F4FE",
    "foregroundImage": "./assets/images/android-icon-foreground.png",
    "backgroundImage": "./assets/images/android-icon-background.png",
    "monochromeImage": "./assets/images/android-icon-monochrome.png"
  },
  "edgeToEdgeEnabled": true,
  "predictiveBackGestureEnabled": false
}
```

### Key Features

- **Adaptive Icons**: Supports Android 8.0+ adaptive icon format with multiple image assets
- **Edge-to-Edge Display**: Enabled for full-screen experience on modern Android devices
- **Predictive Back Gesture**: Disabled for custom back navigation handling

## Running on Android

### Option 1: Android Emulator

```bash
npm run android
# or
npx expo start --android
```

This launches the app in an Android emulator if you have Android Studio set up.

### Option 2: Physical Android Device (Expo Go)

1. Install [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) from Google Play Store
2. Start the development server:
   ```bash
   npx expo start
   ```
3. Scan the QR code with Expo Go app or your device's camera

### Option 3: Physical Android Device (Tunnel Mode)

For devices on different networks:

```bash
npx expo start --tunnel
```

Scan the QR code with Expo Go to connect via secure tunnel.

## Troubleshooting

### "Failed to download remote update" Error

This error occurs when the Android device cannot connect to your development server:

**Solution 1: Use Tunnel Mode (Recommended)**

```bash
npx expo start --tunnel
```

**Solution 2: Same WiFi Network (LAN Mode)**

- Ensure both computer and Android device are on the same WiFi network
- Run: `npx expo start --lan`
- Scan the QR code with Expo Go

**Solution 3: Clear Expo Go Cache**

1. Uninstall Expo Go from Play Store
2. Install a fresh copy
3. Ensure app permissions are granted (camera, storage, etc.)

### Expo Go Version Mismatch

- Keep Expo Go updated from Play Store
- Ensure your project's Expo version matches: `expo": "~54.0.33"`

## Android Dependencies

Key packages for Android:

- `expo`: Core Expo framework (~54.0.33)
- `react-native`: React Native for Android (0.81.5)
- `expo-router`: File-based routing (~6.0.23)
- `react-native-screens`: Native screen management (~4.16.0)
- `react-native-gesture-handler`: Gesture handling (~2.28.0)
- `react-native-reanimated`: Animation library (~4.1.1)

## Android Build

For production builds:

```bash
eas build --platform android
```

This requires an [EAS account](https://expo.dev/eas) and will build a signed APK/AAB.

## Android Permissions

Requested permissions are defined in the Expo manifest. Common permissions include:

- Camera (for QR code scanning if needed)
- Storage (for file access)
- Network (automatically handled)

## Performance

- **React Compiler**: Enabled in app.json for optimized performance
- **New Architecture**: Enabled (`newArchEnabled: true`) for better performance and stability

## Resources

- [Expo Android Documentation](https://docs.expo.dev/workflow/android-studio-emulator/)
- [React Native Android Guide](https://reactnative.dev/docs/android-environment-setup)
- [EAS Build Documentation](https://docs.expo.dev/build/setup/)
