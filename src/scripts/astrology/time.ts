// Local clock time to UTC and back, using the browser's own IANA time zone data.
const formats = new Map<string, Intl.DateTimeFormat>();
const DAY = 86400000;

function format(zone: string) {
  let f = formats.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: zone, calendar: 'gregory', numberingSystem: 'latn', hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    formats.set(zone, f);
  }
  return f;
}

export function zoneExists(zone: string): boolean {
  try { format(zone); return zone.length > 0; } catch { return false; }
}

/** The wall clock in a zone, encoded as if it were UTC. */
function wall(ms: number, zone: string): number {
  const p: Record<string, number> = {};
  for (const part of format(zone).formatToParts(ms)) p[part.type] = Number(part.value);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
}

/** Zone offset from UTC in milliseconds at an instant. */
export const offsetAt = (ms: number, zone: string) => wall(ms, zone) - Math.floor(ms / 1000) * 1000;

/** The start of the current minute on a zone's clock. Before standard time, offsets had odd seconds, so this is not always a whole UTC minute. */
export const minuteStart = (ms: number, zone: string) => ms - ((((ms + offsetAt(ms, zone)) % 60000) + 60000) % 60000);

/** "2026-01-31" and "14:05" for an instant. */
export function localParts(ms: number, zone: string) {
  const iso = new Date(wall(ms, zone)).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

export type Resolved =
  | { kind: 'one'; ms: number }
  | { kind: 'twice'; ms: number; later: number }
  /** The clock skipped this time. `ms` is the same reading moved forward by the size of the jump. */
  | { kind: 'missing'; ms: number };

/** Find the instant or instants when a zone's clocks showed this date and time. */
export function resolveLocal(date: string, time: string, zone: string): Resolved | null {
  const naive = Date.parse(`${date}T${time.slice(0, 5)}:00Z`);
  if (!Number.isFinite(naive)) return null;
  // Offsets in force around the reading. The wide window covers zones that skipped a whole day.
  const offsets = new Set<number>();
  for (let h = -36; h <= 36; h += 3) offsets.add(offsetAt(naive + (h * DAY) / 24, zone));
  const hits = [...offsets].map((o) => naive - o).filter((ms) => wall(ms, zone) === naive).sort((a, b) => a - b);
  if (hits.length > 1) return { kind: 'twice', ms: hits[0], later: hits[hits.length - 1] };
  if (hits.length === 1) return { kind: 'one', ms: hits[0] };
  return { kind: 'missing', ms: naive - offsetAt(naive - 1.5 * DAY, zone) };
}

/** "UTC+5:30", with seconds only for old local mean time. */
export function offsetText(ms: number, zone: string): string {
  const total = Math.round(offsetAt(ms, zone) / 1000);
  if (!total) return 'UTC';
  const a = Math.abs(total);
  const pad = (n: number) => String(n).padStart(2, '0');
  const h = Math.floor(a / 3600), m = Math.floor((a % 3600) / 60), s = a % 60;
  return `UTC${total < 0 ? '−' : '+'}${h}${m || s ? `:${pad(m)}` : ''}${s ? `:${pad(s)}` : ''}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dateText(ms: number, zone: string): string {
  const [y, m, d] = localParts(ms, zone).date.split('-');
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}
export const timeText = (ms: number, zone: string) => localParts(ms, zone).time;
