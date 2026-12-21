---
name: verify-gymapps
description: Drive GymApps (Expo React Native workout log) on the Android emulator the way a user does — auth, Today/Train, Week plan, Progress, Profile. Use when proving a GymApps UI change, after auth/navigation/settings work, or when a feature map journey needs evidence.
---

# Verify GymApps

Agent-facing control skill for **GymApps**, an Expo SDK 58 React Native app (`App.js` + tab state; not Expo Router). Primary verification surface is the **Android emulator** (`Pixel_10_Pro_XL`), driven with `adb`. The installed development build is package `halimgym.com`, activity `com.halimgym.gymapps.MainActivity`. Expo web in the Cursor browser is a fallback only when no emulator is running.

## Android emulator

Check the device:

```bash
adb devices -l
```

Require `emulator-5554` with state `device`. If it is missing, start the AVD:

```bash
"%LOCALAPPDATA%\Android\Sdk\emulator\emulator.exe" -avd Pixel_10_Pro_XL
```

The development build loads JavaScript from Metro on port **8081**. If the user already has `expo run:android` or Metro on 8081, use that server. Forward the port and open the app:

```bash
adb -s emulator-5554 reverse tcp:8081 tcp:8081
adb -s emulator-5554 shell am force-stop halimgym.com
adb -s emulator-5554 shell monkey -p halimgym.com 1
```

After adding a native module such as `expo-image-picker`, rebuild and install the debug app before driving. A stale build fails with `Cannot find native module`.

```bash
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.16.8-hotspot"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
cd android
.\gradlew.bat app:installDebug --console=plain
cd ..
```

Doctor for Android: `adb devices` shows the emulator, `adb shell pm path halimgym.com` prints the installed APK, and the foreground activity is `halimgym.com/com.halimgym.gymapps.MainActivity`.

Drive with the accessibility tree. Dump it, find the node by `text` or `content-desc`, and tap the center of its `bounds`:

```bash
adb -s emulator-5554 shell uiautomator dump /sdcard/gymapps-ui.xml
adb -s emulator-5554 shell cat /sdcard/gymapps-ui.xml
adb -s emulator-5554 shell input tap <x> <y>
adb -s emulator-5554 shell input text "<text>"
adb -s emulator-5554 exec-out screencap -p > .cursor/skills/verify-gymapps/artifacts/<runId>/<name>.png
```

Use `input text` only for text without spaces, or replace spaces with `%s`. Hide the keyboard with `adb shell input keyevent 111` before tapping controls it covers.

The emulator may already be signed in to the user's account. Do not sign that account out, and restore any setting or photo changed during a check. To test a photo, copy an image into `/sdcard/Pictures/`, scan it, choose it in the Android photo picker, and confirm the crop with **CROP**. Delete that test image afterward.

The web launch, doctor, and browser steps below apply only to the fallback.

Product intent lives in `appsflow/`. Several flows there (Summary, Log/Tick/Finish, editable week plan, real volume) are **not fully implemented** — assert what the code shows, and put unmet appsflow targets in the feature `Gotchas`.

## Launch

From the repo root (`GymApps/`):

```bash
node .cursor/skills/verify-gymapps/scripts/launch.js
# optional: node .cursor/skills/verify-gymapps/scripts/launch.js --port 19007
```

What it does:

- Starts `npx expo start --web --port <port>` (default **19006**) with `CI=1` and `BROWSER=none`.
- Writes `.cursor/skills/verify-gymapps/run/instance.json` with `pid`, `url`, `artifactsDir`.
- Waits until HTTP on `http://127.0.0.1:<port>` answers.

Ready means Metro/web serves that port. Usable UI still needs a first browser load of the URL (fonts + Firebase init). After navigate, expect either the **Sign in** screen or an authenticated **Hello,** greeting.

Web deps required (already added for this skill): `react-dom`, `react-native-web`, `@expo/metro-runtime`. Reinstall with `npx expo install react-dom react-native-web @expo/metro-runtime` if missing.

Teardown: run Cleanup below. Do not leave Metro on 19006 after a failed attempt.

## Doctor

```bash
node .cursor/skills/verify-gymapps/scripts/doctor.js
```

Require `ok: true` before driving. Doctor checks: `instance.json` present, recorded pid alive, web deps in `package.json`, HTTP reachability of the instance URL. Exit code `1` means do not drive.

Never drive a Metro/browser session that this run did not start. If the user’s own `expo start` is already on 8081, leave it alone and use the verification port.

## Drive

Harness: **Cursor browser tools** (`browser_navigate`, `browser_snapshot`, `browser_click`, `browser_fill` / `browser_type`, `browser_take_screenshot`) against the URL from `instance.json`.

Stable handles in this app (almost no `testID`s):

| Intent | Handle |
|---|---|
| Auth title | Visible text `Sign in` / `Create account` |
| Email / password fields | Labels `Email`, `Password` (placeholders `you@email.com`, `Password`) |
| Register extras | Labels `Name`, `Confirm password`; button `Start my log` |
| Sign in submit | Button role, name `Sign in` (busy: `Signing in…`) |
| Switch auth pages | `Create an account` / `Sign in` |
| Google | `Continue with Google` — **skip on web verification** unless proving web Google; prefer email |
| Tabs | Tab role, names `Today`, `Library`, `Progress`, `Profile` |
| Start session | Button `Start` or `Resume` on Today |
| Leave Train | Button `Leave` |
| Week plan | Button/row titled `Week plan` |
| Profile settings | `Name`, `Age`, `Male` / `Female`, body measurements; buttons `kg` / `lb`; `Shorter rest` / `Longer rest`; `Sign out`; `Delete account` |
| Library | Title `Library`; exercise `Lat pulldown` |
| Progress body | `BMI` and `Body fat` |
| Progress month | `Earlier month` / `Later month` |

Recipe pattern:

1. Read `features/README.md`, then the feature file.
2. `doctor.js` → navigate to `instance.url`.
3. Snapshot. If already signed in (`Hello,`) and the recipe needs signed-out, open tab `Profile` → `Sign out` → confirm `Sign in`.
4. Drive with labeled clicks/fills from the feature file. Prefer role + accessible/visible name over coordinates.
5. Capture evidence under `instance.artifactsDir` (or `.cursor/skills/verify-gymapps/artifacts/<runId>/`). Browser screenshots may land in Cursor’s `browser-screenshots` folder — copy them into `artifactsDir` before cleanup.

Throwaway email auth (Firebase real backend):

- Register: `gymapps.verify.<timestamp>@gmail.com` style address, password ≥ 6 chars, unique each run if creating accounts.
- Or set `GYMAPPS_VERIFY_EMAIL` / `GYMAPPS_VERIFY_PASSWORD` for a dedicated test user you own.
- Google Sign-In on native needs a **dev build** (`npx expo run:android`); Expo Go and this web harness are not enough for native Google.

## Evidence

Proof root: `.cursor/skills/verify-gymapps/artifacts/<runId>/` (also recorded in `instance.json` as `artifactsDir`). **Cleanup must not delete this tree.**

Standards:

- Exercise the real UI path (auth screens, tabs, Start/Leave). Do not call Firebase from a script and call that a UI proof.
- Capture **before action** and **after state** (ARIA/accessibility snapshot text + screenshot).
- Side effects: Firebase Auth session (signed-in Today vs Sign in). Profile settings (name, measurements, kg/lb, rest) are saved on the device and synced to Firebase Realtime Database under `users/{uid}`. A changed name must show on Today.
- Name the feature ID and entry point in the artifact filenames, e.g. `auth-switch-register.png`, `auth-switch-register.snapshot.md`.

Minimum proof set for a journey:

1. Screenshot of the starting screen with GymApps identity visible (black chrome, `Sign in` or `Hello,`).
2. Snapshot or notes of the click/fill sequence.
3. Screenshot of the resulting state.
4. For mutations (register, name, unit): a second observation (Today greeting, Train weight unit, or Sign in after Sign out).

## Cleanup

```bash
node .cursor/skills/verify-gymapps/scripts/cleanup.js
```

Kills only the pid recorded in `instance.json` (Windows: `taskkill /T /F`). Removes `instance.json`. Leaves `artifacts/` and Metro log files under `run/` for debugging; you may delete logs later, never the proof screenshots as part of cleanup.

If launch failed mid-way, still run cleanup.

## Helpers

| Script | Invocation |
|---|---|
| Launch | `node .cursor/skills/verify-gymapps/scripts/launch.js [--port 19006]` |
| Doctor | `node .cursor/skills/verify-gymapps/scripts/doctor.js` |
| Cleanup | `node .cursor/skills/verify-gymapps/scripts/cleanup.js` |

State file: `.cursor/skills/verify-gymapps/run/instance.json`.

## Isolate

- Two verification Metros: different `--port` values; each needs its own `instance.json` (this skill supports one active instance — clean up before a second launch).
- Firebase Auth is a **shared** project: accounts created during verify are real. Prefer throwaway emails; do not delete the user’s personal account.
- Browser profile may keep a prior session — always Doctor + snapshot, Sign out when the recipe needs a cold auth screen.
- Do not attach to the user’s Expo Go session on the default port for automated driving.

## Feature map

See [features/README.md](./features/README.md).
