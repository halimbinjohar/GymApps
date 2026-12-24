export const PLAN = {
  0: null,
  1: 'Push',
  2: 'Pull',
  3: null,
  4: 'Legs',
  5: 'Upper',
  6: null,
};

export const ROUTINES = ['Push', 'Pull', 'Legs', 'Upper', 'Rest'];

export function normalizePlan(value) {
  if (!value || typeof value !== 'object') return { ...PLAN };
  const plan = {};
  for (let day = 0; day <= 6; day += 1) {
    const routine = value[day];
    plan[day] = ROUTINES.includes(routine) && routine !== 'Rest' ? routine : null;
  }
  return plan;
}

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function atMidnight(date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function startOfWeek(date) {
  const next = atMidnight(date);
  const day = next.getDay();
  const distance = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + distance);
  return next;
}

export function addDays(date, count) {
  const next = new Date(date);
  next.setDate(next.getDate() + count);
  return next;
}

export function formatWeight(kg, unit) {
  if (unit === 'lb') {
    const pounds = Math.round(kg * 2.2046226218 * 2) / 2;
    return `${pounds} lb`;
  }
  return `${kg} kg`;
}

export function dayState(date, today, finishedDates, plan = PLAN) {
  if (finishedDates.some((done) => sameDay(done, date))) return 'Done';
  if (!plan[date.getDay()]) return 'Rest';
  if (sameDay(date, today)) return 'Now';
  return date < today ? 'Missed' : 'Upcoming';
}

export function monthCells(cursor) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= count; day += 1) {
    cells.push(new Date(year, month, day));
  }
  return cells;
}

export function weekSpan(monday) {
  const sunday = addDays(monday, 6);
  const label = (date) =>
    date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return `${label(monday)} – ${label(sunday)}`;
}
