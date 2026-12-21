# Profile settings

Profile holds the profile image, name, age, gender, body measurements, weight unit, default rest, Sign out, and Delete account. Name and the profile image feed Today’s greeting. Unit and rest feed Train copy. Body measurements feed BMI and body fat on Progress. Profile data is saved on the device and synced to Firebase Realtime Database under `users/{uid}`.

## Sub-features

- `profile-open` shows title `Your profile` and the account email. The tab label is `Profile`.
- `profile-name` edits the name and reflects on Today.
- `profile-age` edits `Age`.
- `profile-gender` selects `Male` or `Female`.
- `profile-unit` toggles `kg` / `lb`.
- `profile-rest` steps rest with `Shorter rest` / `Longer rest`.
- `profile-sign-out` returns to Sign in.
- `profile-delete-account` asks for confirmation, shows `Deleting your account…`, and returns to Sign in.
- `profile-image` shows the profile image, `Change photo`, and `Remove photo` after a photo is chosen.
- `profile-body` edits `Body weight`, `Height`, and `Neck`. Male profiles show `Abdomen`. Female profiles and profiles without a selected gender show `Waist`. Female profiles also show `Hips`.
- `profile-persist` keeps saved profile values after a restart.

## How to get to it (user POV)

- Tab bar → `Profile`.

## Driving it with browser

Preconditions:

- Signed in on the Android emulator. Do not sign out or delete the user’s personal account.

- **Open.** Tap tab `Profile`. Title `Your profile`; email lead visible; fields `Name`, `Age`, `Gender`, `Body weight`, `Height`, `Neck`, `Unit`, and `Default rest`. The `Profile` tab is selected.
- **Gender fields.** With `Male` selected, `Abdomen` is visible and `Hips` is absent. With `Female` selected, `Waist` and `Hips` are visible. If gender is changed for this check, restore the original selection.
- **Name.** Change `Name` only when the check is allowed to edit profile data. Tab `Today`. Greeting shows that name. Restore the previous name.
- **Unit.** On Profile, tap `lb` (or `kg`). Body measurement suffixes follow the unit. Restore the previous unit.
- **Rest.** Tap `Longer rest` once; the value increases by 15 seconds. Tap `Shorter rest` to restore.
- **Body.** Read the existing measurement values. If values are entered for a check, restore the previous values afterward.
- **Profile image.** `Change photo` opens the photo library. Do not replace the user’s photo unless the check requires it, and restore it afterward.
- **Persistence.** Restart the app while signed in. The saved name, measurements, unit, and chosen photo remain.
- **Sign out and Delete account.** These end the current session or remove the account. Observe that the buttons are present. Do not activate them on the user’s personal account.
- **Proof.** Screenshots `profile-open.png` and `profile-body.png`, with matching accessibility dumps.

## Gotchas

- Profile data is written to the device immediately and sent to Firebase Realtime Database at `users/{uid}` after edits pause. The database rules in `database.rules.json` allow each signed-in user to access only their own node. If those rules are not published, remote reads and writes can fail while the device copy remains.
- Male abdomen is stored as `users/{uid}/profile/abdomenCm`. Female waist is stored as `users/{uid}/profile/waistCm`, and female hips as `users/{uid}/profile/hipCm`.
- Choosing a photo opens the system picker.
- The goal selector is not shown on the current Profile screen.
- Delete account permanently removes the Firebase account. Do not confirm it for the user’s personal account.
