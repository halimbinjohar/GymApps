# What the app remembers

GymApps keeps one lifter's plan, settings, and finished sets. The flowchart's sample numbers all come from those records. Nothing on Summary is typed in by hand.

## Settings

From You:

| Record | Sample | Read by |
|---|---|---|
| Name | John Doe | Today, in the greeting |
| Unit | kg | Every weight, and the volume total. The sample session is in kg. Switching to lb changes how weights are shown. It does not create a second history. |
| Default rest | 90 s | The timer that starts on Tick |

## The week

From the week plan, one routine for each training weekday:

| Weekday | Routine |
|---|---|
| Monday | Push |
| Tuesday | Pull |
| Thursday | Legs |
| Friday | Upper |

Wednesday, Saturday, and Sunday have no routine.

A routine is an ordered list of exercises. The app only displays the exercise you are logging. The flowchart's open exercise is lat pulldown, inside Pull. The next exercise in that list is what Train shows after lat pulldown's sets are ticked.

Editing the plan does not rewrite sessions already finished. Monday's done dot stays a done dot if you later rename Push.

## An exercise

Library stores, for each exercise:

- its name
- one demo, which loops
- three cues

Lat pulldown is the one the chart spells out. Form can only show the entry for the exercise currently on Train.

## A set

Each row in Train is one set:

| Field | Set 1 on the chart | Set 2 on the chart |
|---|---|---|
| Exercise | Lat pulldown | Lat pulldown |
| Weight | 52 kg | 52 kg, copied from the last tick |
| Reps | 10 | Not entered yet |
| Ticked | Yes | No |

Only a ticked set is history. A draft is kept while the session is open, so Resume can put you back on that row. A draft is thrown away when you Finish, and it is not added to any total.

## A session

A session is one press of Start, one routine, and one Finish.

| Field | Sample |
|---|---|
| Routine | Pull |
| Weekday | Tuesday |
| Started | The moment Start is pressed |
| Finished | The moment Finish is pressed, or empty if you have only left and may Resume |
| Duration | 48 min, the finished sample |
| Volume | 9,800 kg |
| Personal records | 1 |

An unfinished session blocks a new Start for that day. Resume is the only primary action until you Finish.

## How the displayed numbers are produced

**Last time on an exercise.** The weight and reps of the most recent ticked set of that exercise, from any earlier session. For lat pulldown that is 52 kg × 10. Train copies the weight onto the next open row. It does not copy the reps, because the chart leaves set 2's reps blank.

**Last time on a routine.** The duration of the previous finished session of that routine. Today's "48 min" beside Pull is that previous duration. The 48 min on Summary is this session's own duration, measured from Start to Finish. After this session is saved, the next Pull's "last time" becomes this session's duration.

**Volume.** For every ticked set in the session, multiply weight by reps, then add those products. The sample total is 9,800 kg. Unticked rows are skipped. Weekly volume on Progress is those session totals added across the week. The full rules, including what is and is not a personal record, are in [progress.md](progress.md).

**Personal record.** A ticked set is a PR when its weight is heavier than any earlier ticked set of that exercise, or when the weight is equal to that best and the reps are higher. The sample session contains one such set. Progress lists the exercise, not the whole workout, as the record.

**Week dots on Today**

| Dot | Rule |
|---|---|
| Filled, done | This weekday already has a finished session. Monday, in the picture. |
| Orange, now | This is today, and today's session is not finished. Tuesday, before Finish. |
| Ring | A routine is assigned, and the day has not arrived. Thursday and Friday. |
| Small gray dot | No routine. Wednesday, Saturday, Sunday. |

The return from Summary to Today is what changes "now" into "done". Opening Progress does not.

**Month squares on Progress.** One square per day. A square is filled when that day has a finished session. Today is marked while it is still today. This grid is not shown on Today.

## What is not stored

- No account, and no second lifter.
- No set that was never ticked, once Finish has happened.
- No requirement that Progress was opened. The day is done without it.
- No subscription state. The demo and the three cues are part of the exercise record, not a locked feature.
