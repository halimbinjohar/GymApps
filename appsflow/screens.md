# Screens

Screens are grouped by when they appear: **signed out**, **first session**, **returning home**, **session**, and **always available tabs**.

## Signed out

### Sign in

**Purpose.** Open an existing log. This path must land on **Today (returning)**, not on a first-session empty home.

**On screen**

- Hello, / Sign in
- Notice: the week is already planned; open the log and train the day that is yours
- Motives: Show up, Log sets, Come back
- Continue with Google
- Or use email: Email, Password, Sign in
- New here? Create an account

**Leaves to**

- Success → **Today (returning)**
- Create an account → Create account
- Empty fields → Enter your email and password

### Create account

**Purpose.** Start a brand-new log. This path must land on **First session** home, not on a returning week with fake history.

**On screen**

- Kicker: First session
- Hello, / Create account
- Notice: put your name on the log; after this, Start never asks which workout
- Same motives and Google
- Or use email: Name, Email, Password, Confirm password, Start my log
- Already training? Sign in

**Leaves to**

- Success → **First session** home (name already on the greeting)
- Sign in → Sign in

---

## First session home

Shown only after Create account (first time this account has a log). Same tab bar as returning (Today, Library, Progress, Profile), but the **Today tab content is different**.

**Purpose.** Confirm the name is on the log, show that a week is assigned, and invite the first Start — without pretending history exists.

**On screen**

- Greeting: Hello, + the name just entered (avatar as on returning Today)
- Week strip: every training day is upcoming or today-as-now; no done dots from a previous life; rest days read rest
- Primary card: today’s weekday and routine (or Rest). No Last time row — there is no previous session
- Primary button: Start when today has a routine (label stays Start, never Resume, until they have left an open first Train)
- Week plan row: Which routine belongs to each day — first place to understand or later edit the plan
- Soft lead (product): this is your first session; Start opens today’s routine

**What is not here**

- No Last time, 48 min
- No Monday already done unless they actually finished Monday
- No Resume until they have opened Train and used Leave in this visit
- Progress tab may open, but volume and records stay empty (—)

**Leaves to**

- Start → Train
- Week plan → Week plan
- Tabs → Library, Progress, Profile

After the first finished session (Finish → Summary → day marked done), this account permanently uses **Today (returning)** on the next Sign in. First session home is not shown again.

**Built so far.** Create account (and new Google users) open this home with empty finished dates. Sign in without the first-session flag opens Today (returning). The first-session flag should clear when Finish ships.

---

## Today (returning)

Shown after Sign in for an account that already has a log (at least one finished session, or any prior visit that left real week state). Default tab after auth for returning users.

**Purpose.** Answer: what is today, and Start or Resume it.

**On screen**

- Hello, + name from Profile / account; avatar
- Week strip Mon–Sun with captions: done, now, missed, rest, or routine name
- Card: weekday, routine or Rest; Last time when this routine was finished before (sample: Pull → 48 min)
- Start or Resume when the day can be trained; hidden on rest or when today is already finished
- Week plan row

**Leaves to**

- Start / Resume → Train
- Week plan → Week plan
- Tabs → Library, Progress, Profile

---

## Session

### Train

**Purpose.** One exercise at a time for the routine Start opened. Tab bar is hidden.

**On screen (sample Pull)**

- Leave
- Routine kicker (Pull)
- Lat pulldown; Last time 52 kg × 10 (unit from Profile); Set 1 Ticked; Set 2 Open
- Product target: Log, Tick, Rest, Form, Finish
- Built: sample rows + Leave; Tick/rest explained in copy

**Leaves to**

- Leave → tabs; Today shows Resume while the session is open this visit
- Finish (product) → Summary

### Summary

**Purpose.** Receipt after Finish. Product target until Finish exists.

**On screen (sample)**

- 48 min, 9,800 kg, 1 PR
- Then auto-return to Today (returning); that return marks the day done
- Optional step into Progress

---

## From Today / First session

### Week plan

**Purpose.** Show which routine belongs to which weekday. Does not start a workout.

**On screen**

- ‹ Today
- Week plan / Assigns the routine. It does not start a workout.
- Seven rows: day, Push|Pull|Legs|Upper|Rest, state

**Product.** Editable on a rest day. **Built.** Read-only list. Tab bar stays; Today tab stays selected.

---

## Tab bar (signed in)

Visible except on Train.

### Library

**Purpose.** Look up a lift without starting one. Does not change what Start opens.

**On screen.** Title, lead, sample Lat pulldown card. Demo + three cues are product (also via Form on Train).

### Progress

**Purpose.** History when you want it. Opening it changes nothing.

**On screen.** Month grid (earlier / later month); Volume by week; Records.

- First session account: empty volume (—), empty records, empty finished squares
- Returning: filled days and totals from finished sessions (product; sample UI may still show — until Finish writes data)

### Profile

**Purpose.** The lifter’s profile, body measurements, goal, and training settings, plus Sign out.

| Control | Sample | Used by |
|---|---|---|
| Email (lead) | account email | identity |
| Profile image | photo, with Change photo and Remove photo | Profile and the picture beside the greeting on Today |
| Name | John Doe | greeting |
| Body weight | 78 kg, or lb | profile |
| Height | 178 cm, or in | profile |
| Waist | 84 cm, or in | profile |
| Goal | Build strength, Build muscle, Lose fat, Stay consistent | profile |
| Unit | kg / lb | Train weights, Summary volume, and body measurement units |
| Default rest | 90 s (− / +, 15–300) | Tick timer |
| Sign out | — | back to Sign in |

The screen groups these under **Profile**, **Body**, and **Training**. Changes are saved for the signed-in account on this device.

Sign out clears the open session UI for that visit. The saved profile remains for the next sign-in.
