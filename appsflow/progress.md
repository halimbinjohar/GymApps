# Progress tracking

Progress is the history of finished sessions. It is not updated while you are typing a set, and it does not update because you opened the Progress screen.

**First session account.** Progress may open from the tab bar, but the month is empty of finished squares, Volume by week is —, and Records stay empty. That matches First session home: no history yet.

**Returning account.** The sample below is Tuesday on the flowchart. John Doe finishes Pull. Summary reads 48 min, 9,800 kg, and 1 PR. Today then marks Tuesday done.

**Built so far.** Progress shows the month grid, Volume by week rows, and a Records section. Volume cells read — and Records stay a placeholder until Finish writes real history. Opening the screen still changes nothing. The rules below are the product contract.

## When each number changes

| Moment | What changes | What does not change |
|---|---|---|
| Log | The open row only. It is a draft. | Volume, PRs, dots, the month, last time |
| Tick | The row is marked to be counted if you Finish. | Saved history. The week dot stays "now". |
| Leave mid-session | The draft is kept so Resume can return to that row. | Tuesday is not done. This Pull is not in weekly volume. |
| Finish | The session is saved. Summary is calculated from its ticked sets. | — |
| Return to Today | Tuesday's dot changes from now to done. | Opening Progress is not required for this. |
| Open Progress | Nothing. The screen only reads sessions that have already been finished. | — |

A ticked set in a session you have not finished is not history yet. If that session is abandoned by Finish with the row left unticked, the draft is dropped and never counted.

## Which day a session belongs to

A session belongs to the calendar date of Start, in the phone's local timezone. Not the date of Finish.

If you press Start on Tuesday and press Finish after midnight, the done mark, the month square, and the weekly total all use Tuesday. Summary still uses the real elapsed time from Start to Finish.

While that session is unfinished, Today offers Resume and does not offer Start, including on a later morning. Wednesday does not get its own session until Tuesday's Pull is finished.

## One finished session per date

A date has at most one finished session.

After Tuesday is marked done, Today does not offer Start again that day. The next Start is the next weekday that has a routine. On the sample plan that is Thursday, and the routine is Legs.

A rest day never gets a session, because Today does not show Start. An empty square on the month is not a stored rest record. It is the absence of a finished session.

Editing the week plan does not move or delete a session already finished. Monday stays done if you later rename Push.

## What a ticked set contributes

Only a ticked set in a finished session is counted. For each of those sets the app keeps the exercise, the weight, the reps, and the session it belongs to.

Weight is stored in kilograms. If Profile is set to pounds, the screen converts for display and converts back when you type. Comparisons use kilograms, so changing the unit does not create a second record and does not erase one.

Display rounding is not part of the comparison. 52 kg stored stays 52 kg. In pounds it is shown as the nearest 0.5 lb.

## Volume

For one session:

```text
volume = sum of (weight × reps) over every ticked set
```

Unticked rows are not in the sum. A set with no reps logged cannot be ticked.

The 9,800 kg on Summary is this sum for the finished Pull. It is not a number you type. A smaller session makes the rule obvious:

| Ticked set | Weight × reps | Adds |
|---|---|---|
| 100 kg × 5 | 500 | 500 kg |
| 100 kg × 5 | 500 | 500 kg |
| 80 kg × 8 | 640 | 640 kg |
| Draft, 90 kg × 8, not ticked | — | nothing |
| Session volume | | 1,640 kg |

Weekly volume is the sum of those session volumes for every finished session whose Start date falls in that Monday–Sunday week. The open session is not included.

On the sample Tuesday, before Finish, this week's volume is Monday's Push only. After Finish it is Monday's Push plus 9,800 kg. Wednesday adds nothing.

## Personal records

Records are per exercise. Pull does not have a PR. Lat pulldown does.

The previous best is the best ticked set of that exercise in finished sessions started before this one. "Best" is decided in this order:

1. Heavier weight wins.
2. If the weight is the same, more reps wins.
3. If weight and reps are both the same, the earlier session keeps the record. The date on the PR list does not move.

A ticked set in this session beats that best only when:

- its weight is heavier, or
- its weight is equal and its reps are higher

These are not records:

| Compared with a best of 52 kg × 10 | Result | Why |
|---|---|---|
| 54 kg × 8 | PR | Heavier |
| 52 kg × 12 | PR | Same weight, more reps |
| 52 kg × 10 | No | Same as the best |
| 50 kg × 15 | No | Lighter, even with more reps |
| 60 kg × 5, not ticked | No | Drafts never count |
| Any set, session not finished | No | History updates at Finish |

The first ticked set you ever finish for an exercise is a PR. There was no previous best.

### How many PRs a session has

Count exercises, not sets. Each exercise adds at most 1 to the number on Summary.

Take lat pulldown, previous best 52 kg × 10, and this Pull:

| Set | Ticked | Beats 52 × 10? | Effect |
|---|---|---|---|
| 52 × 10 | Yes | No | No record |
| 54 × 6 | Yes | Yes | Lat pulldown is a PR for this session |
| 54 × 8 | Yes | Yes | Still one PR. The stored best becomes 54 × 8, because the reps are higher at the same weight |
| 56 × 3 | Yes | Yes | Still one PR. The stored best becomes 56 × 3, because 56 is heavier than 54 |

Summary shows 1 PR for that exercise. A second exercise in the same Pull that also beats its own best makes the Summary number 2. The flowchart's sample is the first case: one exercise, so the receipt says 1 PR.

The best saved for the exercise is the best ticked set inside the session, not the first set that happened to beat the old record.

## The PR list

Progress shows one row per exercise that has a best set.

| Column | Rule |
|---|---|
| Exercise | The library name, for example Lat pulldown |
| Best | Weight and reps of the saved best set |
| When | The Start date of the session that set that best |

Order is most recently set first. After this Pull, a lat pulldown record that was just beaten moves to the top. A tie does not. The old row stays where it is, with the old date.

The list does not show the routine name, the other sets from that day, or drafts.

## Week dots on Today

The strip is the Monday–Sunday week that contains today. It is not the month.

| Dot | Rule, checked in this order |
|---|---|
| Filled, done | This date already has a finished session. Monday in the picture. Tuesday after Finish. |
| Orange, now | This date is today, and it does not yet have a finished session. Tuesday before Finish, whether or not Start has been pressed. |
| Ring | This date is after today, and the week plan assigns a routine. Thursday and Friday. |
| Small gray dot | The week plan assigns no routine. Wednesday, Saturday, Sunday. |
| Missed | This date is before today, a routine was assigned, and there is no finished session. Not shown on the sample chart, because Monday was finished. |

Resume does not change the dot. An unfinished Tuesday stays now until Finish.

## Month squares on Progress

One square per date in the month that contains today. You can move to earlier months. Months after the current one are not shown.

| Square | Rule |
|---|---|
| Filled | That date has a finished session |
| Marked as today | That date is today, filled only if the session is already finished |
| Empty | No finished session. Rest, missed, and future days look the same here |

The month does not repeat the week-strip's rings and gray dots. Those exist only on Today.

## Volume by week

Progress shows eight Monday–Sunday weeks, ending with the week that contains today. Future weeks are not shown.

Each bar is that week's volume, using the sum in the Volume section. A week with no finished session is a zero bar, not a hidden bar. The open session is not inside the current week's bar until Finish.

## Last time is not a progress chart

Train shows two "last time" figures. Both are reads of history. Neither is a Progress total.

| Label | What it reads | Sample |
|---|---|---|
| Last time under Pull on Today | Duration of the previous finished session of that same routine. After this Pull is saved, the next Pull shows this session's 48 min. | 48 min |
| Last time on the exercise in Train | Weight and reps of the most recent ticked set of that exercise in a finished session started before this one. It does not change when you tick a set in the open session. | 52 kg × 10 |

The weight already written on the next open row is different. If this session already has a ticked set for that exercise, the open row copies that weight. If it does not, the open row copies the historical last-time weight. Reps are left empty either way. That is why set 2 shows 52 kg and a blank for reps.

## What progress never does

- It does not mark the day done. Returning to Today does that.
- It does not count a set you have not ticked.
- It does not count a session you have not finished.
- It does not treat a lighter set with more reps as a record.
- It does not add a second PR when several sets of one exercise all beat the old best.
- It does not change a finished day because the week plan changed later.
- It does not require you to open it. Tuesday is done either way.
