# Progress

Progress is the history tab: a month grid of finished days, a Body section with BMI and body fat, and a Records section.

## Sub-features

- `progress-open` shows title `Progress` from the tab bar.
- `progress-month` navigates earlier months. `Later month` is disabled on the current month.
- `progress-body` shows `BMI` and `Body fat`, calculated from the measurements on Profile. Missing inputs show `—`.
- `progress-records` shows the Records section.

## How to get to it (user POV)

- Tab bar → `Progress` while not on Train.

## Driving it with browser

Preconditions:

- Signed in; not on Train overlay.

- **Open.** Tap tab `Progress`. Title `Progress` and the lead “Finished sessions only. Opening this screen changes nothing.” appear. The `Progress` tab is selected.
- **Body.** The Body section shows `BMI` and `Body fat`. For a male profile, the body-fat note mentions height, neck, and abdomen from Profile. For a female profile, it mentions height, neck, waist, and hips from Profile.
- **Earlier month.** Tap the control with accessibility label `Earlier month`. The month title changes.
- **Later month.** Tap `Later month` to return to the current month.
- **Proof.** Screenshots `progress-current.png` and `progress-earlier.png`, with accessibility dumps.

## Gotchas

- Records stays descriptive until finished sessions are stored.
- BMI needs body weight and height. Body fat needs the measurements required by the selected gender.
- Summary → Progress is an appsflow path. The Summary screen is not implemented, so only the tab entry is verified.
