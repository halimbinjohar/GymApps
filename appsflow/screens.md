# Screens

There are seven places in the app. Three of them are the session. Four of them are outside it.

The bar you see when you are not training is **Today**, **Library**, **Progress**, and **You**. The week plan is opened from Today. It is not on the bar. Train hides the bar until the session is finished.

## Today

Today is the screen the app opens on.

**Purpose.** Tell you which routine belongs to this weekday, and start it. Or, if a session is already open, resume it.

**What is on it**

- The greeting, using the name from You. On the chart: Hello, John Doe.
- A seven-day strip, Monday to Sunday. This is not a month calendar.
- The weekday and the routine name. On the chart: Tuesday, Pull.
- How long the previous session of that routine took. On the chart: Last time, 48 min.
- One primary button.

**The button**

| Situation | Button | What it opens |
|---|---|---|
| This weekday has a routine, and nothing is in progress | Start | Train, with that routine |
| A session was started and not finished | Resume, in the same place as Start | The same Train session, on the set you left |
| This weekday is rest (Wednesday, Saturday, Sunday) | No Start button | Nothing. There is no routine to open |

Start never asks you to choose a workout. The week plan already chose it.

**How you leave**

- Start or Resume goes to Train.
- The bar can open Library, Progress, or You.
- Editing the week is a separate visit from Today, used on a rest day.

## Train

Train is one exercise at a time, from the routine Start opened.

**Purpose.** Log the set in front of you, with the last performance visible, then rest.

**What is on it, for the exercise in the chart**

- The exercise name: Lat pulldown.
- Last time: 52 kg × 10. That is the most recent ticked set of this exercise, copied forward so the weight is already there.
- The set list. Set 1 is ticked at 52 kg × 10. Set 2 is open: 52 kg is filled in, reps are empty.
- Three actions that repeat for every set: Log, Tick, Rest.
- Form: the animation and 3 cues for this exercise only.

**Log, Tick, Rest**

| Action | Result |
|---|---|
| Log | Weight and reps sit on the open row. The row is still a draft. |
| Tick | The row counts. It can update last time, volume, and a personal record. |
| Rest | A timer starts. The length is the default from You, 90 seconds in the sample. When it ends, the next empty row is the one you log. |

When that exercise's sets are done, Train shows the next exercise in the routine and the same three actions start again, using that exercise's own last time.

The last exercise does not lead to another exercise. It leads to Finish.

**Form**

Form opens the library entry for the exercise on screen. The demo loops. Three cues are shown. Closing it puts you back on the same open set. The weight you already typed is still there. You do not go through Form to reach Start.

**How you leave**

Finish closes the session and opens Summary. Finish is allowed before the last exercise. Rows that were never ticked are not part of the totals. The day still counts as done.

You cannot leave Train by the tab bar. The bar is not on this screen.

## Summary

Summary is the receipt for the session you just closed. You do not edit the workout here.

**What is on it, for the sample session**

- 48 min. Time from Start to Finish.
- 9,800 kg. Every ticked set, as weight × reps, added together.
- 1 PR. One ticked set beat that exercise's previous best.

Under those figures the screen says you do not stay here, Tuesday's dot fills in, and you go back to Today. Charts are offered underneath, and you can ignore them.

**How you leave**

The app returns to Today on its own after the receipt. That return is what changes Tuesday from "now" to "done". Opening Progress is optional and is not required for the day to be marked.

## Week plan

**Purpose.** Decide which routine belongs to which weekday. It does not start a workout.

The assignments on the chart are Push, Pull, Legs, and Upper, on Monday, Tuesday, Thursday, and Friday. The other three days are rest.

Each routine is an ordered list of exercises. The chart shows the exercise Train is currently on, not the whole list. Pull includes lat pulldown. When lat pulldown's sets are finished, Train moves to the next exercise in Pull.

**When you edit it.** On a rest day. Changing Tuesday's row changes what Start will open next Tuesday. It does not open Train by itself.

**How you get there.** From Today. It is not on the tab bar, and it is not a step between Today and Train.

## You

**Purpose.** The three settings the rest of the app reads.

| Setting | Sample | Used by |
|---|---|---|
| Name | John Doe | The greeting on Today |
| Unit | kg or lb | Weights in Train, and the volume on Summary. The sample is kg. |
| Default rest | 90 s | The timer that starts when you tick a set |

You is on the tab bar. It is not on the way to Start. The chart describes it as opened rarely.

## Library

**Purpose.** Hold the form instruction for each exercise: a demo that loops, and three cues.

**During a session.** Opened only from Form on the exercise you are logging. Lat pulldown's Form opens lat pulldown's demo and lat pulldown's three cues.

**Outside a session.** Library is on the tab bar, so you can look up a lift without starting one. Looking one up does not change what Start will open. Start still opens the weekday's routine.

Library is not a catalog you must walk through before the first set.

## Progress

**Purpose.** The history you open when you want it. This is the analysis screen, and it is not required after a workout.

**What is on it**

- Finished days. A month grid. Filled squares are finished sessions. Today is marked. This is the only month calendar in the app. Today uses the week strip instead.
- Volume by week. The same total Summary shows for one session, added up across each week.
- The PR list. Exercises whose best ticked set has changed, including the one record from the sample session.

**How you get there**

- From the tab bar, any time Train is not covering the screen.
- From Summary, as an optional next step. Skipping it still marks the day done.
