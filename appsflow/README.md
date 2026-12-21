# GymApps

GymApps is a personal training log for one lifter. You sign in, see the day that belongs to you, log the sets in front of you, and come back tomorrow. It is not a social gym app, and it does not sell exercise instruction as a separate product. Form demos live on the lift you are logging.

These notes describe the product from the screens the app shows. They separate what a **new account** sees from what a **returning account** sees. The flowchart sample (Tuesday Pull, Monday already done) is the returning-lifter story, not the first-day story.

| File | What it covers |
|---|---|
| [screens.md](screens.md) | Every screen: purpose, what is on it, how you enter and leave |
| [training-day.md](training-day.md) | A returning training day (Tuesday Pull sample) |
| [records.md](records.md) | Account, settings, plan, sets, and what “empty” means for a new log |
| [progress.md](progress.md) | When history numbers change |

## Purpose

1. Get the lifter into an account (Sign in or Create account).
2. Put them on the right **home** for that account state.
3. On a training day, open Train for the weekday’s routine without picking a workout list.
4. Save finished sets so last time, volume, and Progress mean something on the next visit.

## Two homes after auth

The main menu after auth is not one screen with two greetings. It is two product states.

| Path | Lands on | What that home is for |
|---|---|---|
| **Create account** → Start my log | **First session** home | Empty log. Confirm who you are, see that the week is assigned, take the first Start (or open Week plan / Profile). No last-time history, no finished dots from a past life. |
| **Sign in** (or Google for an existing account) | **Today** (returning) | Resume the week you already live in. Week strip shows done / now / missed / rest. Start or Resume. Last time when this routine was finished before. Progress and Library are useful. |

Create account copy already says **First session** and **Start my log**. Sign in copy says the week is already planned and the day is yours. The homes after those buttons should match that promise.

**Built so far.** Create account and new Google users open **First session** home (empty strip, no Last time, first-session lead). Sign in for an existing log opens **Today (returning)** with demo week history. The first-session flag stays until Finish lands.

## Who it is for

One lifter per account. Name is editable on Profile. No friends list, no public profile, no second person on the same log.

Sign in with email and password, or Google.

## Screen map

```
Signed out
  ├─ Sign in ───────────────► Today (returning home)
  └─ Create account ────────► First session home
                                    │
Signed in tabs                      ▼
  Today / First session ──► Train (hides tabs) ──► Leave → Resume
                         └► Week plan
  Library
  Progress
  Profile ──► Sign out → Sign in
```

Finish → Summary → mark day done remains the product end of a training day once logging is complete. Until then, Leave / Resume is the live exit from Train.

## Sample week (returning lifter)

| Day | Routine |
|---|---|
| Monday | Push |
| Tuesday | Pull |
| Wednesday | Rest |
| Thursday | Legs |
| Friday | Upper |
| Saturday | Rest |
| Sunday | Rest |

The flowchart is Tuesday before Pull is finished. Monday is already done. That picture belongs to **Today (returning)**, not to First session.
