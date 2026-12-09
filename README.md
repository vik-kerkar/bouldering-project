# Welcome to your Climbing Destinations app 👋

Discover climbing destinations around the world, then add your own. This early prototype offers helpful tips, interactive maps, image carousels, and a growing list of crags to explore.

## Features

- View climbing destinations
- Add your own climbing destinations
- Interactive maps
- Image carousels
- Upload photos
- Add climbing areas
- Helpful tips

## Tech Stack

- Expo
- React Native
- Supabase
- Tanstack Query
- Zustand
- React Native Testing Library
- TypeScript

## Get started

### Prerequisites

- Node.js (20.19.0 or higher)
- npm (10 or higher)

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference:

```bash
cp .env.example .env
```

Configure the required environment variables.

You will need valid API credentials for the services used by the application, including:

- Supabase URL and anonymous key. - This will be provided upon request. Please send an email to vikkerkar@gmail.com if you would like to contribute to this project.
- Geoapify API keys - You can get these for free from [Geoapify](https://www.geoapify.com/)
- Google Maps iOS API key (optional, only required for the development build on iOS) - You can get one for free from [Google Cloud Console](https://console.cloud.google.com/)

Refer to `.env.example` for the required variable names.

**Note:** API credentials should not be committed to GitHub. Contributors must supply their own credentials where applicable.

### Run tests

```bash
npm test
```

## Run the app on Expo Go (recommended)

[Expo Go](https://expo.dev/go) runs the app without building any native code. You can run it on an iOS Simulator, on an Android Emulator, or on your own iPhone or Android phone.

Before you start:

- Install the dependencies and create the `.env` file (see [Get started](#get-started)).
- Expo Go must support the project's Expo SDK version (**SDK 58**). On simulators and emulators, Expo CLI installs the right Expo Go version for you. On a phone, the Expo Go app from the App Store or Play Store must support SDK 58.
- Maps: on iOS, Expo Go has no Google Maps, so the app falls back to Apple Maps. On Android, Expo Go shows Google Maps.
- Use the [development build](#run-the-app-on-the-ios-simulator-development-build) to test Google Maps on iOS.

### Mobile device instructions

#### iPhone

1. Install [Expo Go](https://apps.apple.com/app/expo-go/id982107779) from the App Store.
2. Connect the iPhone to the same Wi-Fi network as your Mac.
3. Start Metro in Expo Go mode from the project root:

   ```bash
   npx expo start --go
   ```

4. Open the iPhone **Camera** app, point it at the QR code in the terminal and tap **Open in Expo Go**.
5. The first time, Expo Go asks to find devices on your local network. Tap **Allow**; without it, Expo Go can't reach Metro.
6. To reload, shake the iPhone to open the developer menu and tap **Reload**.

#### Android phone

1. Install [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) from the Play Store.
2. Connect the phone to the same Wi-Fi network as your computer.
3. Start Metro in Expo Go mode from the project root:

   ```bash
   npx expo start --go
   ```

4. Open Expo Go, tap **Scan QR code** and scan the QR code in the terminal.
5. To reload, shake the phone to open the developer menu and tap **Reload**.

### Instructions for testing on a local machine

#### iOS Simulator

Requirements: a Mac with [Xcode](https://developer.apple.com/xcode/) and at least one iOS Simulator runtime (Xcode → **Settings** → **Components**).

1. Start Metro in Expo Go mode from the project root:

   ```bash
   npx expo start --go
   ```

2. Press `i` in the terminal. If no simulator is running, Expo CLI boots one. It then installs the matching Expo Go on the simulator and opens the app. The first run takes a few minutes.

   To start Metro and open the iOS Simulator in one step, run `npx expo start --go --ios` instead.

3. If the development build is also installed on the simulator, a page asks **"How would you like to open this project?"**. Tap **Expo Go**.

To use a specific simulator (for example iPhone 17 Pro), press `Shift+I` instead of `i` and pick it from the list.

Useful commands:

- Reload the app: press `r` in the terminal.
- Stop Metro: press `Ctrl+C`.
- Shut down all simulators: `xcrun simctl shutdown all`.

#### Android Emulator

Requirements: Android Studio with the Android SDK, at least one virtual device (Android Studio → **Device Manager**), and `ANDROID_HOME` set in your shell. If these aren't set up yet, follow Expo's [Android Studio Emulator guide](https://docs.expo.dev/workflow/android-studio-emulator/).

1. Start Metro in Expo Go mode from the project root:

   ```bash
   npx expo start --go
   ```

2. Press `a` in the terminal. If no emulator is running, Expo CLI boots one. It then installs the matching Expo Go on the emulator and opens the app. The first boot takes 1–2 minutes.

   To start Metro and open the Android Emulator in one step, run `npx expo start --go --android` instead.

To use a specific emulator, press `Shift+A` instead of `a` and pick it from the list.

Useful commands:

- Reload the app: press `r` in the terminal.
- Stop Metro: press `Ctrl+C`.
- Shut down the emulator: `adb emu kill`.

#### Troubleshooting

- If `a` fails with **"No Android connected device found"**, `ANDROID_HOME` is not set in that terminal. Open a new terminal or run `source ~/.zshrc`.
- If the map shows only a grey background with the Google logo, sign in to a Google account on the emulator (Settings → **Passwords, passkeys & accounts**), update Google Play services in the Play Store, or test on a real phone.

### Expo Go troubleshooting

- **The phone can't connect to Metro:** check that the phone and computer are on the same network and that no VPN or firewall blocks the connection. If they can't share a network, use a tunnel:

  ```bash
  npx expo start --go --tunnel
  ```

- **"Project is incompatible with this version of Expo Go":** the Expo Go app on the phone doesn't support SDK 58. Update Expo Go, or use a simulator or emulator, where Expo CLI installs the matching version.
- **Changes don't appear:** press `r` in the terminal, or shake the device and tap **Reload**.

## Run the app on the iOS Simulator (development build)

An Expo [development build](https://docs.expo.dev/develop/development-builds/introduction/) is your own build of the app, with the native code and config (Google Maps, config plugins) that Expo Go does not include.

Use it instead of Expo Go when you need to:

- Test Google Maps on iOS. Expo Go falls back to Apple Maps.
- Change native config: `app.json` native settings, config plugins in `plugins/`, or a new library with native code.
- Test the app closer to how it ships: its own app icon, splash screen, bundle ID and permissions.
- Keep working when your phone's Expo Go no longer supports the project's SDK version.

The native `ios/` project is generated by [Continuous Native Generation](https://docs.expo.dev/workflow/continuous-native-generation/) and is **not** committed. Do not edit or commit `ios/`. Change `app.json`, `app.config.js` or `plugins/` instead.

### Prerequisites

- macOS with [Xcode](https://developer.apple.com/xcode/) (tested with Xcode 27) and an iOS Simulator runtime
- [CocoaPods](https://cocoapods.org/)
- Node.js and npm (see above)
- A configured `.env` file (see above). `GOOGLE_MAPS_IOS_API_KEY` is required for the iOS build.

### First run

```bash
npm install
npx expo run:ios
```

This generates `ios/`, installs the CocoaPods dependencies, builds the app, installs it on a simulator, starts Metro and opens the app. The first build takes about 15 minutes.

To choose the simulator (for example iPhone 17 Pro), run `npx expo run:ios --device` and pick one from the list.

### Day-to-day development

Once the development build is installed on the simulator, start Metro and press `i`:

```bash
npx expo start --dev-client
```

JavaScript/TypeScript changes reload instantly (Fast Refresh). No rebuild is needed.

### After native changes

Rebuild when a pull or change touches native dependencies in `package.json`, `app.json`, `app.config.js` or `plugins/`:

```bash
npx expo prebuild --platform ios --clean
npx expo run:ios
```

### Troubleshooting

- **Stuck at "Installing CocoaPods" / downloading React Native artifacts:** Maven Central can be very slow. Use Google's mirror:
  ```bash
  ENTERPRISE_REPOSITORY=https://maven-central.storage-download.googleapis.com/maven2 npx expo run:ios
  ```
- **Pressing `i` opens the wrong simulator, or fails with `simctl openurl ... code: 115`:** `i` opens the first booted simulator, and the development build may not be installed there. Shut the other simulators down with `xcrun simctl shutdown all`, or press `Shift+I` and pick the simulator that has the build.
- **"Open in bouldering-project?" prompt:** tap **Open**.

## Run the app on the Android Simulator (development build)

Android development builds are not supported yet: `npx expo run:android` has not been set up or tested.

To run the app on Android, use Expo Go on the [Android Emulator](#android-emulator) or on an [Android phone](#android-phone).
