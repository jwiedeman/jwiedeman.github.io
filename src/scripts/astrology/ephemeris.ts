// Positions for the astrology calculator. Astronomy Engine (MIT) supplies the
// planets, sidereal time and obliquity. Angles are degrees throughout.
// Longitudes are tropical: apparent, geocentric, measured from the true equinox of date.
import {
  Body, Ecliptic, Equator, GeoMoonState, GeoVector, Horizon, Illumination, KM_PER_AU, MakeTime, Observer,
  RotateVector, Rotation_EQJ_ECT, SearchHourAngle, SearchRiseSet, SiderealTime, Vector, e_tilt,
} from 'astronomy-engine';

const RAD = Math.PI / 180;
const MINUTE = 60000;
export const DAY = 86400000;

export const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
export const PLANETS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];

export interface Site { lat: number; lon: number }
export interface Position { name: string; lon: number; speed: number; retrograde: boolean }
export type HouseSystem = 'placidus' | 'whole';

export const norm = (x: number) => ((x % 360) + 360) % 360;
/** Shortest signed difference, -180 to 180. */
export const wrap = (x: number) => norm(x + 180) - 180;

export function longitude(name: string, ms: number): number {
  return norm(Ecliptic(GeoVector(name as Body, new Date(ms), true)).elon);
}

export function position(name: string, ms: number): Position {
  const h = name === 'Moon' ? 10 * MINUTE : 6 * 60 * MINUTE;
  const speed = (wrap(longitude(name, ms + h) - longitude(name, ms - h)) * DAY) / (2 * h);
  return { name, lon: longitude(name, ms), speed, retrograde: speed < 0 };
}

export const positions = (ms: number) => PLANETS.map((name) => position(name, ms));

/** Lunar ascending node: the mean node, and the true (osculating) node taken from the Moon's position and velocity. */
export function nodes(ms: number) {
  const time = MakeTime(new Date(ms));
  const T = time.tt / 36525;
  const mean = 125.0445479 - 1934.1362891 * T + 0.0020754 * T ** 2 + T ** 3 / 467441 - T ** 4 / 60616000;
  const s = GeoMoonState(time);
  const orbit = new Vector(s.y * s.vz - s.z * s.vy, s.z * s.vx - s.x * s.vz, s.x * s.vy - s.y * s.vx, time);
  const L = RotateVector(Rotation_EQJ_ECT(time), orbit);
  return { mean: norm(mean + e_tilt(time).dpsi / 3600), true: norm(Math.atan2(L.x, -L.y) / RAD) };
}

/** Right ascension of the meridian (local apparent sidereal time) and true obliquity, in radians. */
function frame(ms: number, lon: number) {
  const time = MakeTime(new Date(ms));
  return { theta: norm(SiderealTime(time) * 15 + lon) * RAD, eps: e_tilt(time).tobl * RAD };
}

export function angles(ms: number, site: Site) {
  const { theta, eps } = frame(ms, site.lon);
  const phi = Math.max(-89.999, Math.min(89.999, site.lat)) * RAD;
  // Where the ecliptic crosses the horizon. Inside the polar circles this can be the western crossing, so check.
  const crossing = Math.atan2(Math.cos(theta), -(Math.sin(theta) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
  const ra = Math.atan2(Math.sin(crossing) * Math.cos(eps), Math.cos(crossing));
  const west = Math.sin(theta - ra) > 0;
  return {
    asc: norm(crossing / RAD + (west ? 180 : 0)),
    mc: norm(Math.atan2(Math.sin(theta), Math.cos(theta) * Math.cos(eps)) / RAD),
  };
}

/** Placidus needs every degree of the ecliptic to rise and set, which stops at the polar circles. */
export const placidusWorks = (ms: number, lat: number) => Math.abs(lat) < 90 - e_tilt(MakeTime(new Date(ms))).tobl;

/** Twelve cusp longitudes, first house first. Null when Placidus is undefined at this latitude. */
export function houses(ms: number, site: Site, system: HouseSystem): number[] | null {
  const { asc, mc } = angles(ms, site);
  if (system === 'whole') return SIGNS.map((_, i) => norm(Math.floor(asc / 30) * 30 + i * 30));
  if (!placidusWorks(ms, site.lat)) return null;
  const { theta, eps } = frame(ms, site.lon);
  const phi = site.lat * RAD;
  const eclipticAt = (ra: number) => Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(eps));
  const cusp = (fraction: number, below: boolean) => {
    let ra = theta + (below ? Math.PI - (fraction * Math.PI) / 2 : (fraction * Math.PI) / 2);
    for (let i = 0; i < 200; i++) {
      const dec = Math.asin(Math.sin(eps) * Math.sin(eclipticAt(ra)));
      const arc = Math.acos(Math.max(-1, Math.min(1, -Math.tan(phi) * Math.tan(dec))));
      const next = theta + (below ? Math.PI - fraction * (Math.PI - arc) : fraction * arc);
      const done = Math.abs(next - ra) < 1e-12;
      ra = next;
      if (done) break;
    }
    return norm(eclipticAt(ra) / RAD);
  };
  const upper = [mc, cusp(1 / 3, false), cusp(2 / 3, false)];
  const lower = [asc, cusp(2 / 3, true), cusp(1 / 3, true)];
  const flip = (x: number) => norm(x + 180);
  return [...lower, ...upper.map(flip), ...lower.map(flip), ...upper];
}

/** House number, 1 to 12, for a longitude. */
export function houseOf(lon: number, cusps: number[]): number {
  for (let i = 0; i < 12; i++) if (norm(lon - cusps[i]) < norm(cusps[(i + 1) % 12] - cusps[i])) return i + 1;
  return 12;
}

export const ASPECTS = [
  { name: 'Conjunction', angle: 0, orb: 8, tone: 'join' },
  { name: 'Sextile', angle: 60, orb: 5, tone: 'soft' },
  { name: 'Square', angle: 90, orb: 7, tone: 'hard' },
  { name: 'Trine', angle: 120, orb: 7, tone: 'soft' },
  { name: 'Opposition', angle: 180, orb: 8, tone: 'hard' },
];
export const TRANSIT_ORB = 2;

export interface AspectHit { a: string; b: string; name: string; tone: string; orb: number; applying: boolean }
type Point = { name: string; lon: number; speed?: number };

function aspectBetween(a: Point, b: Point, limit?: number): AspectHit | null {
  const gap = Math.abs(wrap(a.lon - b.lon));
  for (const t of ASPECTS) {
    const orb = Math.abs(gap - t.angle);
    if (orb > (limit ?? t.orb)) continue;
    const dt = 0.01;
    const later = Math.abs(Math.abs(wrap(a.lon - b.lon + ((a.speed ?? 0) - (b.speed ?? 0)) * dt)) - t.angle);
    return { a: a.name, b: b.name, name: t.name, tone: t.tone, orb, applying: later < orb };
  }
  return null;
}

/** Aspects inside one chart, tightest first. */
export function aspects(points: Point[]): AspectHit[] {
  return points.flatMap((a, i) => points.slice(i + 1).map((b) => aspectBetween(a, b))).filter((x) => x !== null).sort((x, y) => x.orb - y.orb);
}

/** Aspects from moving planets to the fixed points of a chart, tightest first. */
export function transits(moving: Point[], fixed: Point[]): AspectHit[] {
  return moving.flatMap((a) => fixed.map((b) => aspectBetween(a, { ...b, speed: 0 }, TRANSIT_ORB))).filter((x) => x !== null).sort((x, y) => x.orb - y.orb);
}

export interface SkyPoint { name: string; az: number; alt: number }

/** Azimuth from north through east, and altitude of the body's centre without refraction. */
export function horizontal(name: string, ms: number, site: Site): SkyPoint {
  const date = new Date(ms);
  const obs = new Observer(site.lat, site.lon, 0);
  const eq = Equator(name as Body, date, obs, true, true);
  const h = Horizon(date, obs, eq.ra, eq.dec);
  return { name, az: h.azimuth, alt: h.altitude };
}

export function appearance(name: string, ms: number) {
  const i = Illumination(name as Body, new Date(ms));
  return { magnitude: i.mag, lit: i.phase_fraction, km: i.geo_dist * KM_PER_AU };
}

/** Next rise, highest point and set within 24 hours. Null when it does not happen. */
export function skyEvents(name: string, ms: number, site: Site) {
  const obs = new Observer(site.lat, site.lon, 0);
  const start = new Date(ms);
  const at = (t: { date: Date } | null) => (t && t.date.getTime() - ms <= DAY ? t.date.getTime() : null);
  const high = SearchHourAngle(name as Body, obs, 0, start, 1);
  return {
    rise: at(SearchRiseSet(name as Body, obs, 1, start, 1)),
    set: at(SearchRiseSet(name as Body, obs, -1, start, 1)),
    high: at(high.time),
    highAlt: high.hor.altitude,
  };
}

export const signOf = (lon: number) => Math.floor(norm(lon) / 30);

/** Every moment in [from, to] when a longitude changes sign. */
export function signChanges(fn: (ms: number) => number, from: number, to: number, step: number) {
  const out: { ms: number; from: number; to: number }[] = [];
  for (let a = from; a < to; a += step) {
    const b = Math.min(a + step, to);
    const sa = signOf(fn(a));
    const sb = signOf(fn(b));
    if (sa === sb) continue;
    let lo = a, hi = b;
    while (hi - lo > 1000) {
      const mid = (lo + hi) / 2;
      if (signOf(fn(mid)) === sa) lo = mid; else hi = mid;
    }
    out.push({ ms: hi, from: sa, to: sb });
  }
  return out;
}

/** "12°34′", truncated so a planet never appears to have reached the next sign early. */
export function degreeText(lon: number, minutes = true): string {
  const d = norm(lon) % 30;
  const whole = Math.floor(d);
  return minutes ? `${whole}°${String(Math.floor((d - whole) * 60)).padStart(2, '0')}′` : `${whole}°`;
}
