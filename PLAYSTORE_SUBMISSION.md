# Google Play Store Build & Submission Guide

Complete guide to build and submit your Onotepad app to Google Play Store.

## Prerequisites

1. **Google Play Developer Account**
   - Create at https://play.google.com/console
   - One-time registration fee: $25 USD
   - Takes 24-48 hours for approval

2. **EAS Account**
   - Sign up at https://expo.dev/eas
   - Free tier available (limited builds per month)

3. **Installed Tools**
   - Node.js and npm
   - Expo CLI: `npm install -g expo-cli`

## Step 1: Prepare Your App

### 1.1 Update App Version (in app.json)

```json
{
  "expo": {
    "name": "onotepad",
    "version": "1.0.0" // Change this for each release
  }
}
```

### 1.2 Update Android-Specific Version (in app.json)

```json
{
  "expo": {
    "android": {
      "versionCode": 1 // Increment for each release: 1, 2, 3, etc.
    }
  }
}
```

### 1.3 Create App Store Listing Assets

You'll need these images:

- **App Icon**: 512x512 PNG (high quality)
- **Screenshots**: 5 screenshots (1080x1920 or 1440x2560)
- **Feature Graphic**: 1024x500 PNG
- **Preview Video** (optional)

Store these in a separate folder for reference.

## Step 2: Build for Android

### Option A: EAS Build (Recommended & Easiest)

**Step 2A.1: Install EAS CLI**

```bash
npm install -g eas-cli
```

**Step 2A.2: Create EAS Configuration**
Create `eas.json` in your project root:

```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "preview2": {
      "android": {
        "buildType": "apk"
      }
    },
    "preview3": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

**Step 2A.3: Login to EAS**

```bash
eas login
# Follow the prompts to sign in with your Expo account
```

**Step 2A.4: Configure Your App**

```bash
eas build:configure
# Choose: Android
# Keystore: Use existing or create new (choose "Create new")
```

**Step 2A.5: Build the Production APK (for testing)**

```bash
eas build --platform android --profile preview
# This creates a testable APK
```

**Step 2A.6: Build the Production Bundle (for Play Store)**

```bash
eas build --platform android --profile production
# This creates an AAB file (Android App Bundle)
# EAS will handle code signing automatically
```

The build process takes ~10-15 minutes. You'll get download links when complete.

### Option B: Local Build (Advanced)

Requires Android Studio and SDK setup:

```bash
# Install Android development tools first
# Then run:
eas build --platform android --local
```

## Step 3: Test the Build

Before submitting to Play Store, test the APK on real devices:

```bash
# Download the APK from EAS
# Transfer to Android device and install
adb install app-release.apk

# Or use EAS to install directly
eas build:run --platform android
```

Test all features:

- ✅ Create a note
- ✅ Edit note content
- ✅ Delete a note
- ✅ App saves data after closing and reopening
- ✅ Dark mode toggle
- ✅ Offline functionality works

## Step 4: Create Google Play Store Account

1. Go to [Google Play Console](https://play.google.com/console)
2. Click "Create App"
3. Fill in app details:
   - **App name**: Onotepad
   - **Default language**: English
   - **App category**: Productivity
   - **Check**: This app is free
4. Accept agreements and create

## Step 5: Fill in Store Listing

### 5.1 App Details (Required)

- Short description (50 chars): "Simple offline notepad"
- Full description (4000 chars max):

  ```
  Onotepad is a simple, fast, and offline notepad app.

  Features:
  - Create and edit notes offline
  - All data saved locally on your device
  - Dark mode support
  - Fast and lightweight
  - No internet connection required
  - No ads or tracking

  Perfect for quick notes, ideas, and thoughts!
  ```

### 5.2 Graphics (Required)

- Upload app icon (512x512)
- Upload at least 2 screenshots
- Upload feature graphic (1024x500)

### 5.3 Content Rating

- Complete the content rating questionnaire
- Usually takes 5-10 minutes
- Provides age rating for your app

### 5.4 Target Audience & Content

- **Target age**: 3+
- **Content guidance**: Unrated (or appropriate rating)

## Step 6: Prepare Release

### 6.1 Pricing & Distribution

- Select pricing: Free
- Select countries (optional, leave blank for worldwide)
- Enable all distribution options

### 6.2 Create Internal Testing Track

First, test with internal testers before public release:

1. Go to "Testing" → "Internal Testing"
2. Create a release:
   - Click "Create new release"
   - Upload your AAB file
   - Add release notes: "Initial release"
3. Add testers (email addresses)
4. Get feedback and test

## Step 7: Submit to Production

### 7.1 Create Production Release

1. Go to "Testing" → "Production"
2. Click "Create new release"
3. Upload your signed AAB file
4. Add release notes:

   ```
   Version 1.0.0 - Initial Release

   - Simple offline notepad
   - Dark mode support
   - Local data storage
   ```

### 7.2 Review & Submit

1. Review all store listing details
2. Check targeting (countries, devices)
3. Verify pricing is "Free"
4. Click "Review and roll out"
5. Review final checklist
6. Click "Start rollout to Production"

### 7.3 Submit for Review

- Google will review your app (usually 2-4 hours, up to 24 hours)
- You'll receive approval or feedback email
- If approved, it appears on Play Store within hours

## Step 8: Monitor & Maintain

### Post-Launch

1. Check Google Play Console daily for first week
2. Monitor crash rates and ANRs (Application Not Responding)
3. Read user reviews and respond to feedback
4. Monitor performance metrics

### Update the App

When releasing updates:

1. Update version in `app.json`
2. Increment `versionCode`
3. Build new AAB: `eas build --platform android --profile production`
4. Upload to "Internal Testing" first
5. After testing, release to "Production"
6. Increment versionCode for each new release

## Troubleshooting

### Build Fails

```bash
# Clean and rebuild
eas build --platform android --profile production --clear-cache
```

### App Crashes After Submission

- Check crash reports in Play Console
- Look at logs: `adb logcat`
- Common issues: missing permissions, incompatible Android version

### App Rejected by Google Play

Common rejection reasons:

- Minimum API level too low (set to 23+)
- Privacy policy missing or unclear
- Crashes on test devices
- App icon missing or wrong size

Check `android/app/build.gradle` and `app.json` for API level:

```json
{
  "android": {
    "minSdkVersion": 23
  }
}
```

## Build Configuration Reference

### Current app.json Settings

```json
{
  "expo": {
    "name": "onotepad",
    "version": "1.0.0",
    "orientation": "portrait",
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png"
      },
      "edgeToEdgeEnabled": true,
      "versionCode": 1
    }
  }
}
```

## Useful Commands

```bash
# Login to EAS
eas login

# Build for testing
eas build --platform android --profile preview

# Build for production
eas build --platform android --profile production

# Install APK on connected device
eas build:run --platform android

# Check build status
eas build:list

# Submit directly from CLI (requires Play Store setup)
eas submit --platform android
```

## Important Notes

1. **App Signing**: EAS handles this automatically
2. **Keystore**: Keep your keystore credentials safe
3. **Version Code**: Must increment with each release (auto-managed by EAS)
4. **Testing**: Always test on real devices before submitting
5. **Pricing**: Your app is free - never change this without planning
6. **Privacy Policy**: Consider adding one if you collect any data

## Resources

- [EAS Build Documentation](https://docs.expo.dev/build/setup/)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Expo Submission Guide](https://docs.expo.dev/submit/android/)
- [Google Play App Release Checklist](https://developer.android.com/studio/publish/app-signing)

## Next Steps

After successful submission:

1. ✅ App appears on Google Play Store
2. ✅ Monitor for crashes and crashes
3. ✅ Read user reviews
4. ✅ Plan future features based on feedback
5. ✅ Release updates regularly to stay active
