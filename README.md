# Pressable Bug Demo - React Native Screens Android Issue

This repository demonstrates a bug where `Pressable` components do not work properly on Android devices when placed inside `react-native-screens` native stack containers.

## Bug Description

When a `Pressable` component is rendered inside a native modal screen (using `react-native-screens` under the hood), it fails to respond to touch events on Android physical devices (works fine on emulators and iOS).

This demo uses Expo Router's native modal presentation (`presentation: "modal"`), which uses `react-native-screens` internally. This is the same underlying issue that affects:

- `@react-navigation/native-stack` (native modals and screens)
- `@lodev09/react-native-true-sheet` (native bottom sheets)
- Expo Router (native stack and modal presentations)

## Quick Test

**Video Demo:**
https://www.loom.com/share/f8b7177fd2d7436c9097ae003923601b?sid=2df58faf-74da-475d-aa92-360748c16fde

**Download APK:**
Download and install the APK to test on your Android device:
https://expo.dev/accounts/felipe-krein/projects/android-stack-pressable/builds/50ed961d-959e-4bbd-a5cd-39e7fc1578a5

## Reproduction

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start Expo:

   ```bash
   npm start
   ```

3. Scan QR code with Expo Go on your Android device

4. Test the Pressables:
   - **Home Screen**: Pressable works correctly ✅
   - **Native Modal** (tap "Open Native Modal"): Pressable does not respond on Android device ❌

## Environment

- React Native: 0.81.4
- Expo: ~54.0.11
- Expo Router: ~6.0.9 (uses native stack by default)
- react-native-screens: nightly (4.17.0-nightly-20250930-6525eabd8)

## Expected Behavior

Both Pressable components should respond to touch events on all platforms.

## Actual Behavior

The Pressable inside the native stack screen (Details screen) does not respond to touch events on Android physical devices.

## Related Issues

- https://github.com/lodev09/react-native-true-sheet/issues/163
- https://github.com/software-mansion/react-native-screens/issues/2219
- https://github.com/software-mansion/react-native-screens/pull/3239
