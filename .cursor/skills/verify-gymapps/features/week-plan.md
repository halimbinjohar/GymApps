# Week plan

Week plan lists which routine belongs to each weekday. It opens from Today, is not a tab, and does not start a workout.

## Sub-features

- `week-open` opens from the Today `Week plan` row.
- `week-rows` shows seven day rows with routine or rest state.
- `week-back` returns via `‹ Today` (back control).

## How to get to it (user POV)

- From Today, choose the `Week plan` row (`Which routine belongs to each day`).

## Driving it with browser

Preconditions:

- Signed in on Today (not covering Train). If Train is open, Leave first.

- **Open.** Click the control whose title is `Week plan`. Title `Week plan` appears; tab bar remains with Today highlighted.
- **Scan rows.** Snapshot includes weekday names and assignments from the plan (Push / Pull / Legs / Upper / rest states).
- **Back.** Click the back control showing `‹ Today` (or equivalent back affordance). Today greeting returns.
- **Proof.** Screenshots `week-plan-open.png` and `week-plan-back-today.png`.

## Gotchas

- Editing which routine belongs to a day is described in appsflow but not implemented as editable UI — observing the static list is the proof.
- Opening Week plan from a rest day is the intended edit moment in the product docs; verification still only reads the list today.
