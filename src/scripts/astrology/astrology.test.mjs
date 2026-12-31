// Run with: node --test src/scripts/astrology/astrology.test.mjs
// Reference longitudes: JPL Horizons, quantity 31, geocentric, apparent, ecliptic of date.
import test from 'node:test';
import assert from 'node:assert/strict';
import { angles, aspects, degreeText, horizontal, houseOf, houses, longitude, nodes, norm, position, signChanges, wrap } from './ephemeris.ts';
import { minuteStart, offsetText, resolveLocal, localParts } from './time.ts';
import { placeLabels, spread } from './layout.ts';

const near = (a, b, tolerance, label) => assert.ok(Math.abs(wrap(a - b)) <= tolerance, `${label}: ${a} vs ${b}`);
const London = { lat: 51.48, lon: 0 };

const JPL = {
  '1930-06-15T12:00Z': { Sun: 83.6415, Moon: 311.1118, Mercury: 60.6223, Venus: 115.5998, Mars: 39.1510, Jupiter: 87.3750, Saturn: 279.7095, Uranus: 14.8557, Neptune: 151.1018, Pluto: 108.4753 },
  '1969-07-20T20:00Z': { Sun: 117.8995, Moon: 187.7235, Mercury: 115.8177, Venus: 75.0244, Mars: 242.7713, Jupiter: 180.7445, Saturn: 38.0974, Uranus: 180.6896, Neptune: 236.0230, Pluto: 173.0069 },
  '2000-01-01T12:00Z': { Sun: 280.3689, Moon: 223.3238, Mercury: 271.8893, Venus: 241.5658, Mars: 327.9633, Jupiter: 25.2531, Saturn: 40.3956, Uranus: 314.8092, Neptune: 303.1930, Pluto: 251.4548 },
  '2024-04-08T18:00Z': { Sun: 19.3862, Moon: 19.1832, Mercury: 24.8071, Venus: 4.4272, Mars: 343.0402, Jupiter: 49.0425, Saturn: 344.4537, Uranus: 51.1704, Neptune: 358.1896, Pluto: 301.9675 },
  '2040-10-10T00:00Z': { Sun: 197.3013, Moon: 243.8178, Mercury: 217.5124, Venus: 231.7133, Mars: 217.1249, Jupiter: 193.3334, Saturn: 195.3342, Uranus: 127.5587, Neptune: 34.9209, Pluto: 324.9950 },
  '2100-12-15T00:00Z': { Sun: 263.0540, Moon: 64.2142, Mercury: 272.2746, Venus: 244.4788, Mars: 242.0120, Jupiter: 223.9230, Saturn: 215.5097, Uranus: 21.8398, Neptune: 169.5201, Pluto: 33.5258 },
};

// The Moon drifts in 2100 because Earth's future rotation is a forecast, and the two sources differ.
test('planets match JPL Horizons within 1 arcminute, 2 for the year 2100', () => {
  for (const [date, values] of Object.entries(JPL)) {
    for (const [name, expected] of Object.entries(values)) near(longitude(name, Date.parse(date)), expected, (date > '2050' ? 2 : 1) / 60, `${name} ${date}`);
  }
});

test('retrograde: Mercury on 2024-04-08, not on 2024-06-01', () => {
  assert.equal(position('Mercury', Date.parse('2024-04-08T12:00Z')).retrograde, true);
  assert.equal(position('Mercury', Date.parse('2024-06-01T12:00Z')).retrograde, false);
});

test('mean and true lunar nodes stay close together', () => {
  for (const d of ['1930-06-15T12:00Z', '2000-01-01T12:00Z', '2060-05-05T00:00Z']) {
    const n = nodes(Date.parse(d));
    near(n.mean, n.true, 2, d);
  }
  near(nodes(Date.parse('2000-01-01T12:00Z')).mean, 125.04, 0.01, 'mean node at J2000');
});

test('the ascendant sits on the eastern horizon and the midheaven on the meridian', () => {
  // At sunrise the Sun is near the ascendant; at local apparent noon it is near the midheaven.
  const day = Date.parse('2000-03-20T00:00Z');
  let rise = 0, noon = 0, top = -90;
  for (let m = 0; m < 1440; m++) {
    const now = horizontal('Sun', day + m * 60000, London).alt;
    if (horizontal('Sun', day + (m - 1) * 60000, London).alt < 0 && now >= 0) rise = day + m * 60000;
    if (now > top) { top = now; noon = day + m * 60000; }
  }
  near(angles(rise, London).asc, longitude('Sun', rise), 0.6, 'sunrise');
  near(angles(noon, London).mc, longitude('Sun', noon), 0.6, 'noon');
});

test('houses: order, whole sign, and Placidus limits', () => {
  const t = Date.parse('2000-01-01T12:00Z');
  for (const lat of [-60, -34, 0, 51.48, 65]) {
    const c = houses(t, { lat, lon: 10 }, 'placidus');
    near(c.reduce((s, x, i) => s + norm(c[(i + 1) % 12] - x), 0), 360, 1e-6, 'sum');
    assert.ok(c.every((x, i) => norm(c[(i + 1) % 12] - x) < 180));
    assert.equal(houseOf(c[4] + 0.01, c), 5);
  }
  assert.equal(houses(t, { lat: 70, lon: 25 }, 'placidus'), null);
  assert.equal(houses(t, { lat: 70, lon: 25 }, 'whole').length, 12);
});

test('aspects: orb and direction', () => {
  const [hit] = aspects([{ name: 'A', lon: 10, speed: 1 }, { name: 'B', lon: 102, speed: 0 }]);
  assert.deepEqual([hit.name, hit.orb.toFixed(1), hit.applying], ['Square', '2.0', true]);
  assert.equal(aspects([{ name: 'A', lon: 0 }, { name: 'B', lon: 40 }]).length, 0);
});

test('sign changes: the Sun enters Aries at the March 2024 equinox', () => {
  const [c] = signChanges((ms) => longitude('Sun', ms), Date.parse('2024-03-19T00:00Z'), Date.parse('2024-03-21T00:00Z'), 3600000);
  assert.ok(Math.abs(c.ms - Date.parse('2024-03-20T03:06Z')) < 2 * 60000);
  assert.equal(c.to, 0);
  assert.equal(degreeText(59.9999), '29°59′');
});

test('local time: history, gaps, repeats and skipped days', () => {
  const utc = (d, t, z) => new Date(resolveLocal(d, t, z).ms).toISOString().slice(0, 16);
  assert.equal(utc('2024-07-01', '12:00', 'Europe/London'), '2024-07-01T11:00');
  assert.equal(utc('1941-07-01', '12:00', 'Europe/London'), '1941-07-01T10:00'); // double summer time
  assert.equal(utc('1970-01-15', '12:00', 'Europe/London'), '1970-01-15T11:00'); // British Standard Time
  assert.equal(utc('2000-06-01', '12:00', 'Asia/Kolkata'), '2000-06-01T06:30');
  const gap = resolveLocal('2024-03-31', '01:30', 'Europe/London');
  assert.equal(gap.kind, 'missing');
  assert.equal(localParts(gap.ms, 'Europe/London').time, '02:30');
  const twice = resolveLocal('2024-11-03', '01:30', 'America/New_York');
  assert.equal(twice.kind, 'twice');
  assert.equal(twice.later - twice.ms, 3600000);
  assert.equal(resolveLocal('2011-12-30', '12:00', 'Pacific/Apia').kind, 'missing');
  assert.equal(resolveLocal('2024-04-07', '01:45', 'Australia/Lord_Howe').later - resolveLocal('2024-04-07', '01:45', 'Australia/Lord_Howe').ms, 1800000);
  assert.equal(offsetText(Date.parse('2024-01-01T00:00Z'), 'Asia/Kolkata'), 'UTC+5:30');
});

test('a time keeps its minute where the old offset had odd seconds', () => {
  const t = resolveLocal('1900-06-01', '12:00', 'Europe/Paris').ms; // UTC+0:09:21
  assert.equal(localParts(minuteStart(t, 'Europe/Paris'), 'Europe/Paris').time, '12:00');
  assert.equal(localParts(minuteStart(t + 59000, 'Europe/Paris'), 'Europe/Paris').time, '12:00');
});

test('labels never overlap, even in the February 1962 planet cluster', () => {
  const lons = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].map((n) => longitude(n, Date.parse('1962-02-05T00:00Z')));
  for (const set of [lons, lons.map(() => 359), lons.map((_, i) => i * 40)]) {
    const out = spread(set, set.map(() => 9)).sort((a, b) => a - b);
    out.forEach((a, i) => assert.ok(norm(out[(i + 1) % out.length] - a) >= 17.99, `${out}`));
  }
  const boxes = placeLabels(lons.map((_, i) => ({ x: 100 + i, y: 100, w: 60, h: 16 })), [], () => true);
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => assert.ok(a.x >= b.x + b.w || b.x >= a.x + a.w || a.y >= b.y + b.h || b.y >= a.y + a.h)));
});
