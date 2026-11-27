# How to Cook

A Burmese-first recipe app built with Expo and React Native. The starter includes one demo recipe each for Myanmar, Thai and Korean cooking. Recipe content and generated dish photos are bundled for offline use. The recipes are prototype content pending kitchen testing.

## Run locally on Windows

```powershell
npm.cmd install
npm.cmd run android
```

Start an Android Studio emulator or connect an Android device with USB debugging before running the Android command. It builds and runs the native development app. `npm.cmd run web` opens a browser preview. Run `npm.cmd run lint` and `npm.cmd run typecheck` to check the source.

On Windows, use a short project path for native builds. The local build hit a CMake/Ninja `mkdir` error while compiling React Native Screens from the long workspace path. A mapped drive also hit an Expo autolinking error. To preview the UI from this folder, use the web command. The EAS preview profile is configured for a cloud build.

The preview profile in `eas.json` builds an installable Android APK. With EAS CLI configured for your Expo account, run `npx.cmd eas-cli@latest build --platform android --profile preview`.

## Project layout

- `src/app` contains navigation and screens.
- `src/components` contains shared controls and colors.
- `src/recipes` contains recipe data, search and image references.
- `src/state` persists bookmarks, ingredient checklists and one cooking session on the device.

Cooking timers resume from their saved end time. The expiry message appears in Cooking Mode when the app is open or reopened.
