# GymApps verification map

Maintained source for verifying user-facing GymApps behavior on the Android emulator. Read this index, then the matching feature file.

## Baseline preconditions

- Use the Android emulator as described in the **Android emulator** section of `../SKILL.md`. Confirm `adb devices -l` lists `emulator-5554` as `device`, and open package `halimgym.com`.
- Read the screen with `adb shell uiautomator dump`, and tap controls by the center of their bounds.
- Expo web is the fallback when no emulator is running: launch with `node .cursor/skills/verify-gymapps/scripts/launch.js`, require `doctor.js` to report `ok: true`, and open that URL in the Cursor browser.
- Web deps present: `react-dom`, `react-native-web`, `@expo/metro-runtime`.
- Firebase Auth is live (keys in `src/firebaseConfig.js`). Email/password provider must be enabled in the Firebase console.
- Start signed out unless the feature lists a signed-in precondition. If `Hello,` is visible and the recipe needs signed-out, sign out only a throwaway verification account. Do not sign out or delete the user’s personal account.

## Driving conventions

- Prefer visible text and `accessibilityRole` / `accessibilityLabel` over coordinates.
- Treat quoted labels as literal (`Sign in`, `Start my log`, `Week plan`, …).
- Skip `Continue with Google` on the web harness unless the journey is specifically about web Google popup auth.
- Assert implemented UI only. Appsflow targets that are not coded yet belong in Gotchas, not in forced green proofs.
- Restore settings you change (name, unit, rest) when the recipe says so. Keep proof artifacts.

## Proof and skip reporting

- Capture the action and the resulting state (screenshot + snapshot notes) under `artifacts/<runId>/`.
- Auth proof: leave or enter the auth shell, not only a toast.
- Settings proof: observe the value on Today or Train, not only on Profile.
- Record feature ID and entry point in artifact names.
- Unreachable path → report failure and the unmet precondition. Do not claim another entry point covered it.

## Feature entry contract

Each feature file: H1 + one paragraph, then exactly four H2s — `Sub-features`, `How to get to it (user POV)`, `Driving it with browser`, `Gotchas`.

## Features

- [Auth (sign in / register / sign out)](./auth.md) — email gate and session end.
- [Today and Train](./today-train.md) — Start/Resume, Leave, demo Pull session.
- [Week plan](./week-plan.md) — open week assignments from Today.
- [Library](./library.md) — exercise lookup from the Library tab.
- [Progress](./progress.md) — month history, BMI, body fat, and records.
- [Profile settings](./you-settings.md) — name, age, gender, body measurements, unit, rest, Sign out, and Delete account.
