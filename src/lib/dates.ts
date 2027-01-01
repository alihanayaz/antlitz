export function toDate(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

function toText(date: Date) {
  return date.toISOString().split("T")[0]!;
}

export function readDate(text?: string | null) {
  const date = toDate(text ?? "");
  const isDate = !Number.isNaN(date.getTime()) && toText(date) === text;
  return isDate ? text : undefined;
}

export function addDays(date: string, days: number) {
  const next = toDate(date);
  next.setUTCDate(next.getUTCDate() + days);
  return toText(next);
}

export function addMonths(date: string, months: number) {
  const next = toDate(date);
  const day = next.getUTCDate();
  next.setUTCMonth(next.getUTCMonth() + months);
  if (next.getUTCDate() !== day) next.setUTCDate(0);
  return toText(next);
}

export function isWithin(date: string | null, start?: string, end?: string) {
  return !!date && (!start || date >= start) && (!end || date <= end);
}

export function clamp(date: string, min?: string, max?: string) {
  if (min && date < min) return min;
  if (max && date > max) return max;
  return date;
}

export function getToday() {
  const now = new Date();
  return toText(
    new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
  );
}
