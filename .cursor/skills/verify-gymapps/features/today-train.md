# Today and Train

After auth, the Today tab is either **First session** home (new account) or **Today (returning)**. Start opens Train (tab bar hidden); Leave returns to tabs with Resume if the session was opened.

## Sub-features

- `today-first-session` after Create account: lead *This is your first session…*, no `Last time`, no demo done dots.
- `today-returning` after Sign in on an existing log: week history captions, `Last time` on Pull sample.
- `today-greeting` shows `Hello,` plus the Profile name.
- `today-week-strip` shows Mon–Sun captions (`done` / `now` / `missed` / `rest` / routine).
- `today-start` opens Train when the weekday has a routine and is not already finished.
- `today-resume` shows `Resume` after Leave from an open session.
- `train-leave` hides the tab bar on Train and restores it after `Leave`.
- `train-pull-demo` on Pull days shows `Lat pulldown`, set rows, and rest copy (first session: Set 1 Open, no Last time).

## How to get to it (user POV)

- Land on Today after auth (default tab).
- Tab bar → `Today`.
- On a trainable day, choose `Start` or `Resume`.
- On Train, choose `Leave`.

## Driving it with browser

Preconditions:

- Signed in; Today visible (`Hello,`).
- Prefer a weekday with a routine in `src/plan.js` (Mon Push, Tue Pull, Thu Legs, Fri Upper). On Wed/Sat/Sun there is no Start button — report unmet precondition, do not invent a Start.

- **Confirm Today.** Snapshot shows greeting, week strip, card kicker weekday, card title routine or `Rest`.
- **Start.** Click `Start` when present. Train appears; tab labels `Today`/`Library`/`Progress`/`Profile` are gone; `Leave` is visible.
- **Pull demo (Tue only).** Expect `Lat pulldown`, `Last time`, `Set 1`/`Ticked`, `Set 2`/`Open`, body copy mentioning rest seconds.
- **Leave.** Click `Leave`. Tab bar returns; Today shows `Resume` instead of `Start` while `sessionOpen` remains true this session.
- **Proof.** Screenshots: Today with Start, Train with Leave, Today with Resume. Artifact names `today-before-start.png`, `train-open.png`, `today-resume.png`.

## Gotchas

- Demo seed may mark this week’s Monday `done` without a real Finish — do not treat that as a Summary proof.
- Log / Tick / Rest / Finish / Summary from `appsflow/screens.md` are not fully implemented; Train is largely static. Do not fail the journey for missing Tick if Leave and tab-hide work.
- Rest days have no Start — that is correct behavior.
- Unit/rest text on Train comes from Profile; change them there before asserting weight/`N s` copy.
