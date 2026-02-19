# Quick Build & Submit Checklist

## Pre-Build Checklist (5 minutes)

- [ ] App tested and working on real device
- [ ] All features working: create, edit, delete notes
- [ ] Dark mode tested
- [ ] Offline functionality verified
- [ ] No console errors or warnings

## Build for Production (15 minutes)

```bash
# 1. Install EAS CLI globally (if not already installed)
npm install -g eas-cli

# 2. Login to Expo/EAS account
eas login

# 3. Configure EAS for your app (first time only)
eas build:configure

# 4. Build Android App Bundle for Play Store
eas build --platform android --profile production
```

Expected output: AAB file ready for Play Store (AAB files are smaller and required for Play Store).

## Google Play Store Submission (30-45 minutes)

### 1. Create Google Play Developer Account

- Go to https://play.google.com/console
- Pay $25 registration fee
- Wait for approval (1-2 days)

### 2. Create New App

- Click "Create app"
- App name: "Onotepad"
- Default language: English
- App category: Productivity
- Check "Free app"

### 3. Fill App Listing

Required:

- Short description (50 chars max)
- Full description (4000 chars max)
- App icon (512x512 PNG)
- 2+ screenshots (1080x1920)
- Feature graphic (1024x500 PNG)

Example Description:

```
Onotepad - Simple Offline Notepad

A fast and lightweight notepad for quick notes, ideas, and thoughts.

Features:
✓ Works completely offline - no internet needed
✓ Dark mode support
✓ All notes saved locally on your device
✓ Simple and clean interface
✓ No ads, no tracking, no data collection

Perfect for quick notes, shopping lists, ideas, and more!
```

### 4. Content Rating

- Complete questionnaire (5-10 minutes)
- Get automatic age rating

### 5. Create Internal Test Release

1. Go to Testing → Internal Testing
2. Create new release
3. Upload AAB file from EAS build
4. Add release notes
5. Add test email addresses
6. Test with 2-3 devices

### 6. Create Production Release

1. Go to Release → Production
2. Create new release
3. Upload the same AAB file
4. Add release notes: "Version 1.0.0 - Initial Release"
5. Complete all store listing details

### 7. Submit for Review

- Click "Review and roll out"
- Google reviews (usually 2-4 hours)
- Approved = Live on Play Store!

## Updating the App

When releasing version 1.0.1 or later:

```bash
# 1. Update version in app.json
# Change: "version": "1.0.0" → "1.0.1"

# 2. Update Android version code
# Change: "versionCode": 1 → 2

# 3. Rebuild
eas build --platform android --profile production

# 4. Upload to Play Store
# Follow submission steps again
```

## Key Files Created

- `eas.json` - EAS build configuration
- `PLAYSTORE_SUBMISSION.md` - Detailed guide
- This file - Quick reference

## Useful Links

- **EAS Build Docs**: https://docs.expo.dev/build/setup/
- **Play Store Docs**: https://support.google.com/googleplay/android-developer
- **Expo Submit Docs**: https://docs.expo.dev/submit/android/

## Support

If you encounter issues:

1. Check `PLAYSTORE_SUBMISSION.md` for detailed troubleshooting
2. Check EAS build logs for build errors
3. Check Play Store console for submission rejection reasons
4. Visit Expo Discord: https://chat.expo.dev

---

**You're ready to submit!** 🚀

Next command to run:

```bash
eas build --platform android --profile production
```
