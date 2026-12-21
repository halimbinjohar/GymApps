# What the app remembers

GymApps keeps one lifter’s account, settings, plan, and finished sets. Summary numbers are computed from those records, not typed by hand.

## Account

Email/password or Google. One account, one lifter. No friends list, no public profile.

| Account state | Home after auth |
|---|---|
| Brand-new (just Create account) | **First session** home — empty history |
| Returning (Sign in, log already exists) | **Today (returning)** — week and last times |

Profile shows the email. Sign out returns to Sign in.

## Settings (Profile)

Profile keeps the lifter’s profile, body measurements, goal, and training preferences. These records belong to the signed-in account on this device and stay after a reload.

### Profile

| Record | Sample | Read by |
|---|---|---|
| Profile image | Chosen photo | The picture on Profile and beside the greeting on Today. If none is chosen, a Google account photo is used when there is one; otherwise the default profile picture. |
| Name | John Doe | Greeting on both homes |
| Email | account email | Shown on Profile. Comes from the account and is not edited there. |

**Change photo** opens the photo library and replaces the profile image. **Remove photo** returns to the account photo or the default picture.

### Body

| Record | Sample | Read by |
|---|---|---|
| Body weight | 78 kg | The lifter’s own weight on Profile. Separate from the weight lifted in a set. |
| Height | 178 cm | The lifter’s height on Profile. |
| Waist | 84 cm | The lifter’s waist measurement on Profile. |
| Goal | Build strength | One of Build strength, Build muscle, Lose fat, or Stay consistent. Tapping the selected goal again clears it. |

Body measurements follow **Unit**. With kg, body weight is in kg and height and waist are in cm. With lb, body weight is in lb and height and waist are in inches. Switching the unit converts the displayed numbers and keeps the same measurement.

An empty measurement stays empty. Text that is not a positive number is not stored as a measurement.

### Training

| Record | Sample | Read by |
|---|---|---|
| Unit | kg | Weights and volume display, and the units of body measurements |
| Default rest | 90 s | Tick timer |

Sign out returns to Sign in. It does not erase the saved profile for that account.


## The week

| Weekday | Routine |
|---|---|
| Monday | Push |
| Tuesday | Pull |
| Thursday | Legs |
| Friday | Upper |

Wednesday, Saturday, Sunday: no routine.

**First session.** The plan may already be assigned (sample week), but no weekday is done until Finish happens.

**Returning.** Finished dates drive done / missed on the strip.

**Built so far.** Plan is fixed; week plan screen is read-only. Demo may seed Monday done even for new accounts — product should not.

## An exercise

Name, looping demo, three cues. Form shows the exercise on Train. Library shows the same outside a session.

**Built so far.** Lat pulldown card only; demo not playable.

## A set

| Field | Set 1 sample | Set 2 sample |
|---|---|---|
| Exercise | Lat pulldown | Lat pulldown |
| Weight | 52 kg | 52 kg copied |
| Reps | 10 | empty |
| Ticked | Yes | No |

Only ticked sets in a **finished** session are history. Drafts survive Leave for Resume; Finish drops unticked rows from totals.

## A session

Start → routine → Finish (product). Leave keeps an unfinished session for Resume this visit.

| Field | Sample |
|---|---|
| Routine | Pull |
| Weekday | Tuesday |
| Started / Finished | Start / Finish moments |
| Duration / Volume / PRs | 48 min / 9,800 kg / 1 |

**Built so far.** Start / Leave / Resume for the visit. Finish and saved totals are product.

## How displayed numbers are produced

- **Last time (exercise):** latest ticked set of that exercise. Absent on First session home and on Train until history exists.
- **Last time (routine):** previous finished session duration for that routine (Today’s 48 min on Pull).
- **Volume / PR / week dots / month squares:** see [progress.md](progress.md). Leave does not mark done. Summary return does.

## What is not stored

- No second lifter or public profile
- No unticked sets after Finish
- No requirement that Progress was opened
- No subscription lock on demos
