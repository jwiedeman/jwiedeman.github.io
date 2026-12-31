// Page controller: reads the inputs, computes, draws. Nothing here leaves the browser.
import {
  DAY, PLANETS, SIGNS, angles, appearance, aspects, degreeText, horizontal, houseOf, houses, longitude, nodes, positions,
  signChanges, signOf, skyEvents, transits, type HouseSystem,
} from './ephemeris';
import { dateText, localParts, minuteStart, offsetText, resolveLocal, timeText, zoneExists } from './time';
import { dayFraction, dayGraph, dome, wheel } from './draw';
import { inlineGlyph } from './glyphs';

interface Place { name: string; lat: number; lon: number; zone: string }
const MIN = Date.UTC(1899, 11, 31, 10), MAX = Date.UTC(2101, 0, 1, 12);
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(`ac-${id}`) as T;
const input = (id: string) => $<HTMLInputElement>(id);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const signName = (lon: number) => SIGNS[signOf(lon)];
const inYears = (ms: number, zone: string) => { const y = Number(localParts(ms, zone).date.slice(0, 4)); return ms > MIN && ms < MAX && y >= 1900 && y <= 2100; };
const RANGE = 'Choose a date from 1900 to 2100. Nothing has changed.';

let place: Place = { name: 'Greenwich, United Kingdom', lat: 51.477, lon: 0, zone: 'Europe/London' };
let ms = minuteStart(Date.now(), place.zone);
let transitMs = ms;
let live = true; // still showing the current moment, so changing city keeps the instant
// Start on something that is up, the Moon if possible.
let selected = ['Moon', ...PLANETS].find((name) => horizontal(name, ms, place).alt > 0) ?? 'Moon';
let below = horizontal(selected, ms, place).alt < 0;
let system: HouseSystem = 'placidus';
let dayRows: { ms: number; alt: number; az: number; sun: number }[] = [];
let wheelData: Parameters<typeof wheel>[1];
let sky: ReturnType<typeof horizontal>[] = [];

// ---- pictures -------------------------------------------------------------

const drawn = new Map<string, number>();
function draw(id: 'dome' | 'wheel' | 'day', width = Math.floor($(id).clientWidth)) {
  if (width < 40) return;
  drawn.set(id, width);
  if (id === 'wheel') $(id).innerHTML = wheel(width, wheelData);
  else if (id === 'dome') {
    $(id).innerHTML = dome(width, { sky, path: dayRows, selected, below });
    $('dome-note').textContent = `${below ? 'The half of the sky under your feet: straight down is the centre' : 'Looking up: straight overhead is the centre'}, the horizon is the rim, east is on the left. The dotted line is ${selected}’s next 24 hours.`;
  }
  else $(id).innerHTML = dayGraph(width, { name: selected, samples: dayRows, label: (f) => timeText(ms + f * DAY, place.zone) });
}

// ---- text and tables ------------------------------------------------------

function renderMoment() {
  const utc = new Date(ms).toISOString().slice(11, 16);
  const offset = offsetText(ms, place.zone);
  $('moment').innerHTML = `<strong>${dateText(ms, place.zone)}, ${timeText(ms, place.zone)}</strong> <span>${offset}${offset === 'UTC' ? '' : ` (${utc} UTC)`}</span> <span>${esc(place.name)}</span>`;
}

function renderInputs() {
  const local = localParts(ms, place.zone);
  input('date').value = local.date;
  input('time').value = local.time;
  input('city').value = place.name;
  input('lat').value = String(place.lat);
  input('lon').value = String(place.lon);
  input('zone').value = place.zone;
}

/** Say so when the clock shows this time twice, and let the reader pick. */
function repeatNotice(id: string, current: number, pick: (ms: number) => void) {
  const local = localParts(current, place.zone);
  const r = resolveLocal(local.date, local.time, place.zone);
  const box = $(id);
  box.textContent = '';
  if (r?.kind !== 'twice') return;
  box.append('Clocks went back, so this time happened twice. ');
  [r.ms, r.later].forEach((t, i) => {
    const b = button(`${i ? 'Second' : 'First'}, ${offsetText(t, place.zone)}`, () => pick(t));
    b.setAttribute('aria-pressed', String(t === current));
    box.append(b);
  });
}
function button(label: string, act: () => void) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'ac-btn';
  b.textContent = label;
  b.onclick = act;
  return b;
}

const rising = (t: number) => angles(t, place).asc;
function card(title: string, what: string, lon: number, fn: (t: number) => number, span: number, step: number) {
  const d = lon % 30, i = signOf(lon);
  const [next] = signChanges(fn, ms, ms + span, step);
  const near = d < 15 ? `${SIGNS[(i + 11) % 12]}, ${d.toFixed(1)}° away` : `${SIGNS[(i + 1) % 12]}, ${(30 - d).toFixed(1)}° away`;
  const when = next ? `Moves to ${SIGNS[next.to]} ${dateText(next.ms, place.zone)}, ${timeText(next.ms, place.zone)}` : '';
  return `<article><h2>${title}</h2><p class="ac-note">${what}</p><p class="ac-card__sign">${inlineGlyph(SIGNS[i])}${SIGNS[i]} <span>${degreeText(lon)}</span></p>
    <div class="ac-gauge" aria-hidden="true"><i style="left:${((d / 30) * 100).toFixed(1)}%"></i></div>
    <p>Nearest other sign: ${near}</p><p class="ac-note">${when}</p></article>`;
}

function renderCards() {
  const sun = (t: number) => longitude('Sun', t), moon = (t: number) => longitude('Moon', t);
  $('cards').innerHTML = card('Sun', 'Sign the Sun is in', sun(ms), sun, 33 * DAY, DAY) + card('Moon', 'Sign the Moon is in', moon(ms), moon, 3 * DAY, DAY / 8) + card('Rising', 'Sign coming up in the east', rising(ms), rising, DAY, 120000);
  renderRange();
}

function renderRange() {
  const m = Number($<HTMLSelectElement>('margin').value) * 60000;
  $('range').innerHTML = ([['Sun', (t: number) => longitude('Sun', t), 3600000], ['Moon', (t: number) => longitude('Moon', t), 3600000], ['Rising', rising, 60000]] as const).map(([name, fn, step]) => {
    const changes = signChanges(fn, ms - m, ms + m, Math.min(step, m));
    const a = fn(ms - m), b = fn(ms + m);
    const range = changes.length > 2 ? 'Most of the zodiac' : `${degreeText(a)} ${signName(a)} to ${degreeText(b)} ${signName(b)}`;
    const verdict = !changes.length ? `${signName(a)} either way` : changes.length > 2 ? 'Cannot be known' : changes.map((c) => `${SIGNS[c.to]} from ${timeText(c.ms, place.zone)}`).join(', ');
    return `<tr><th scope="row">${name}</th><td>${range}</td><td>${verdict}</td></tr>`;
  }).join('');
}

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const signed = (x: number, digits = 1) => `${x < 0 && Number(x.toFixed(digits)) !== 0 ? '−' : ''}${Math.abs(x).toFixed(digits)}`;

function renderSky() {
  sky = PLANETS.map((name) => horizontal(name, ms, place));
  const sun = sky[0].alt;
  const light = sun > -0.833 ? 'Daylight' : sun > -18 ? 'Twilight' : 'Dark';
  const up = sky.filter((p) => p.alt >= 0).length;
  $('sky-line').textContent = `${light === 'Dark' ? 'Night' : light}: the Sun is ${Math.abs(sun).toFixed(0)}° ${sun < 0 ? 'below' : 'above'} the horizon. ${up} of ${PLANETS.length} bodies are up.`;
  $('sky').innerHTML = sky.map((p) => {
    const state = p.alt < 0 ? 'Below' : p.name === 'Sun' ? 'Up' : appearance(p.name, ms).magnitude > 6 ? 'Faint' : light;
    return `<tr${p.alt < 0 ? ' class="is-low"' : ''}><th scope="row"><button type="button" data-body="${p.name}" aria-pressed="${p.name === selected}">${inlineGlyph(p.name)}${p.name}</button></th><td class="num">${signed(p.alt)}°</td><td class="num">${p.az.toFixed(0)}° ${COMPASS[Math.round(p.az / 45) % 8].padEnd(2, ' ')}</td><td>${state}</td></tr>`;
  }).join('');
}

function renderDay() {
  const step = DAY / 144;
  dayRows = Array.from({ length: 145 }, (_, i) => {
    const t = ms + i * step, h = horizontal(selected, t, place);
    return { ms: t, alt: h.alt, az: h.az, sun: selected === 'Sun' ? h.alt : horizontal('Sun', t, place).alt };
  });
  const e = skyEvents(selected, ms, place), look = appearance(selected, ms);
  const clock = (t: number) => timeText(t, place.zone);
  const events = ([['Rises', e.rise], ['Highest', e.high], ['Sets', e.set]] as [string, number | null][])
    .filter((x): x is [string, number] => x[1] !== null).sort((a, b) => a[1] - b[1])
    .map(([label, t]) => `${label} ${clock(t)}${label === 'Highest' ? ` at ${signed(e.highAlt, 0)}°` : ''}`);
  if (e.rise === null && e.set === null) events.push(dayRows[0].alt > 0 ? 'Does not set' : 'Does not rise');
  $('day-h').textContent = `${selected}, next 24 hours`;
  $('day-line').textContent = `${events.join('. ')}. ${selected === 'Sun' ? '' : `Magnitude ${signed(look.magnitude)}, ${(look.lit * 100).toFixed(0)}% lit.`}`;
  document.querySelectorAll<HTMLInputElement>('input[name="ac-half"]').forEach((r) => { r.checked = (r.value === 'below') === below; });
  document.querySelectorAll('#ac-sky button').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.body === selected)));
  draw('dome');
  draw('day');
}

const row = (name: string, icon: string, lon: number, house: number, extra = '') =>
  `<tr><th scope="row"><span class="ac-name">${icon}${name}</span></th><td>${degreeText(lon)} ${signName(lon)}${extra ? `<small>${extra}</small>` : ''}</td><td class="num">${house}</td></tr>`;

function renderChart() {
  const points = positions(ms), node = nodes(ms), { asc, mc } = angles(ms, place);
  const placidus = houses(ms, place, system);
  const cusps = placidus ?? houses(ms, place, 'whole')!;
  const found = aspects(points);
  wheelData = { points, node: node.true, asc, mc, cusps, aspects: found };
  $('chart-line').textContent = placidus
    ? `${signName(points[0].lon)} Sun, ${signName(points[1].lon)} Moon, ${signName(asc)} rising.`
    : `Placidus houses do not work at ${Math.abs(place.lat).toFixed(1)}° ${place.lat < 0 ? 'south' : 'north'}, where parts of the zodiac never rise or set. Whole sign houses are shown instead.`;
  $('points').innerHTML =
    points.map((p) => row(p.name, inlineGlyph(p.name), p.lon, houseOf(p.lon, cusps), p.retrograde ? 'retrograde' : '')).join('') +
    row('Ascendant', '<i>AC</i>', asc, houseOf(asc + 1e-7, cusps)) + row('Midheaven', '<i>MC</i>', mc, houseOf(mc + 1e-7, cusps)) +
    row('North node', inlineGlyph('Node'), node.true, houseOf(node.true, cusps), `mean ${degreeText(node.mean)} ${signName(node.mean)}`);
  $('aspect-n').textContent = `(${found.length})`;
  $('aspects').innerHTML = found.map((a) => `<tr><th scope="row">${a.a}, ${a.b}</th><td><span class="ac-key ac-key--${a.tone}">${a.name}</span> <small>${a.applying ? 'closing' : 'parting'}</small></td><td class="num">${a.orb.toFixed(1)}°</td></tr>`).join('') || '<tr><td colspan="3">None within the limits.</td></tr>';
  $('cusps').innerHTML = cusps.map((c, i) => `<tr><th scope="row">${i + 1}</th><td>${degreeText(c + 1e-9)} ${signName(c + 1e-9)}</td></tr>`).join('');
  draw('wheel');
}

function renderTransits() {
  const local = localParts(transitMs, place.zone);
  input('tdate').value = local.date;
  input('ttime').value = local.time;
  repeatNotice('tnotice', transitMs, (t) => { transitMs = t; renderTransits(); });
  const same = transitMs === ms;
  $('transits').closest('table')!.hidden = $('transit-note').hidden = same;
  if (same) { $('tnotice').append('This is the same moment as the chart. Change either date to compare them.'); return; }
  const { asc, mc } = angles(ms, place);
  const fixed = [...positions(ms), { name: 'Ascendant', lon: asc }, { name: 'Midheaven', lon: mc }];
  $('transits').innerHTML = transits(positions(transitMs), fixed).map((a) => `<tr><th scope="row">${a.a}</th><td><span class="ac-key ac-key--${a.tone}">${a.name}</span> <small>${a.applying ? 'closing' : 'parting'}</small></td><td>${a.b}</td><td class="num">${a.orb.toFixed(1)}°</td></tr>`).join('') || '<tr><td colspan="4">No aspects within 2° at this moment.</td></tr>';
}

function render() {
  renderMoment();
  renderInputs();
  repeatNotice('notice', ms, (t) => { ms = t; live = false; render(); });
  renderCards();
  renderSky();
  renderDay();
  renderChart();
  renderTransits();
}

// ---- changing the time ----------------------------------------------------

function add(from: number, step: string, sign: number): number {
  const [count, unit] = step.split(' ');
  const n = Number(count) * sign;
  if (unit === 'minute') return from + n * 60000;
  // Calendar steps keep the clock time, and stay inside the month.
  const local = localParts(from, place.zone);
  const [y, m, d] = local.date.split('-').map(Number);
  let date: Date;
  if (unit === 'day') date = new Date(Date.UTC(y, m - 1, d + n));
  else {
    const months = (y * 12 + m - 1) + n * (unit === 'year' ? 12 : 1);
    const last = new Date(Date.UTC(Math.floor(months / 12), (months % 12) + 1, 0)).getUTCDate();
    date = new Date(Date.UTC(Math.floor(months / 12), months % 12, Math.min(d, last)));
  }
  return resolveLocal(date.toISOString().slice(0, 10), local.time, place.zone)!.ms;
}

function moveTo(t: number, isNow = false) {
  t = minuteStart(t, place.zone);
  if (!inYears(t, place.zone)) { $('notice').textContent = RANGE; return; }
  ms = t;
  live = isNow;
  render();
}

/** Read a date and time pair. Reports problems in `noticeId` and leaves the chart alone. */
function readClock(dateId: string, timeId: string, noticeId: string, apply: (ms: number) => void) {
  const date = input(dateId).value, time = input(timeId).value;
  if (!date || !time) return;
  const year = Number(date.slice(0, 4));
  if (year < 1900 || year > 2100) {
    // A year being typed passes through 0001 and 0019. Wait until the reader leaves the field.
    if (document.activeElement !== input(dateId)) $(noticeId).textContent = RANGE;
    return;
  }
  const r = resolveLocal(date, time, place.zone);
  if (!r) return;
  if (r.kind === 'missing') {
    const to = localParts(r.ms, place.zone);
    $(noticeId).textContent = 'Clocks skipped this time here, so it never happened. Nothing has changed. ';
    $(noticeId).append(button(`Use ${to.date === date ? '' : `${dateText(r.ms, place.zone)}, `}${to.time}`, () => apply(r.ms)));
    return;
  }
  apply(r.ms);
}

function clock(dateId: string, timeId: string, noticeId: string, current: () => number, apply: (ms: number) => void) {
  const read = () => {
    const now = localParts(current(), place.zone);
    if (input(dateId).value === now.date && input(timeId).value === now.time) return;
    readClock(dateId, timeId, noticeId, apply);
  };
  for (const id of [dateId, timeId]) {
    input(id).addEventListener('change', read);
    input(id).addEventListener('blur', read);
  }
}
clock('date', 'time', 'notice', () => ms, (t) => moveTo(t));
clock('tdate', 'ttime', 'tnotice', () => transitMs, (t) => { transitMs = t; renderTransits(); });

const stepBy = (sign: number) => moveTo(add(ms, $<HTMLSelectElement>('step').value, sign));
$('back').onclick = () => stepBy(-1);
$('next').onclick = () => stepBy(1);
$('now').onclick = () => moveTo(Date.now(), true);
const stepTransit = (sign: number) => {
  const t = add(transitMs, $<HTMLSelectElement>('tstep').value, sign);
  if (!inYears(t, place.zone)) { $('tnotice').textContent = RANGE; return; }
  transitMs = t;
  renderTransits();
};
$('tback').onclick = () => stepTransit(-1);
$('tnext').onclick = () => stepTransit(1);
$('tnow').onclick = () => { transitMs = minuteStart(Date.now(), place.zone); renderTransits(); };

$('margin').onchange = renderRange;
document.querySelectorAll<HTMLInputElement>('input[name="ac-half"]').forEach((r) => { r.onchange = () => { below = r.value === 'below'; draw('dome'); }; });
document.querySelectorAll<HTMLInputElement>('input[name="ac-houses"]').forEach((r) => { r.onchange = () => { system = r.value as HouseSystem; renderChart(); }; });
const choose = (e: Event) => {
  const name = (e.target as Element).closest<HTMLElement>('[data-body]')?.dataset.body;
  if (!name) return;
  selected = name;
  below = sky.find((p) => p.name === name)!.alt < 0;
  renderDay();
};
$('sky').addEventListener('click', choose);
$('dome').addEventListener('click', choose);
$('day').addEventListener('click', (e) => moveTo(ms + dayFraction(e.clientX - $('day').getBoundingClientRect().left, drawn.get('day')!) * DAY));

// ---- changing the place ---------------------------------------------------

function setPlace(next: Place) {
  const local = localParts(ms, place.zone), transit = localParts(transitMs, place.zone);
  const wasNow = Math.abs(transitMs - Date.now()) < 5 * 60000;
  place = next;
  // Keep the clock reading, unless the page is still showing the current moment.
  let skipped = false;
  if (!live) {
    const r = resolveLocal(local.date, local.time, place.zone)!;
    skipped = r.kind === 'missing';
    ms = r.ms;
  }
  if (!wasNow) transitMs = resolveLocal(transit.date, transit.time, place.zone)!.ms;
  render();
  if (skipped) $('notice').textContent = `Clocks skipped ${local.time} on that date in ${place.name}. Using ${timeText(ms, place.zone)}.`;
}

const LETTERS: Record<string, string> = { ł: 'l', ø: 'o', ı: 'i', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe', ə: 'a', ħ: 'h' };
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[łøıđßæœəħ]/g, (c) => LETTERS[c]).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
let cities: { key: string; place: Place }[] | null = null;
let loading: Promise<void> | null = null;
function loadCities() {
  loading ??= fetch('/data/places.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then((d: { zones: string[]; rows: string[] }) => {
    const countries = new Intl.DisplayNames('en', { type: 'region' });
    cities = d.rows.map((line) => {
      const [name, cc, state, lat, lon, z] = line.split('|');
      let country = cc;
      try { country = countries.of(cc) ?? cc; } catch { /* keep the code */ }
      const full = [name, state, country].filter(Boolean).join(', ');
      return { key: plain(full), place: { name: full, lat: Number(lat), lon: Number(lon), zone: d.zones[Number(z)] } };
    });
  }).catch(() => { loading = null; $('notice').textContent = 'The city list did not load. Try again, or enter coordinates.'; });
  return loading;
}

const list = $('cities'), city = input('city');
let matches: Place[] = [], active = -1;
function closeList() {
  list.hidden = true;
  matches = [];
  active = -1;
  city.setAttribute('aria-expanded', 'false');
  city.removeAttribute('aria-activedescendant');
}
function mark(i: number) {
  active = i;
  [...list.children].forEach((li, k) => li.setAttribute('aria-selected', String(k === i)));
  if (i >= 0) { city.setAttribute('aria-activedescendant', `ac-city-${i}`); list.children[i].scrollIntoView({ block: 'nearest' }); } else city.removeAttribute('aria-activedescendant');
}
async function suggest() {
  const q = plain(city.value);
  if (q.length < 2) { closeList(); $('count').textContent = ''; return; }
  await loadCities();
  if (!cities || plain(city.value) !== q || document.activeElement !== city) return;
  const starts = cities.filter((c) => c.key.startsWith(q));
  const inside = starts.length < 8 ? cities.filter((c) => !c.key.startsWith(q) && c.key.includes(` ${q}`)) : [];
  matches = [...starts, ...inside].slice(0, 8).map((c) => c.place);
  list.innerHTML = matches.map((p, i) => `<li role="option" id="ac-city-${i}" aria-selected="false">${esc(p.name)}<small>${p.lat.toFixed(1)}, ${p.lon.toFixed(1)}</small></li>`).join('') || '<li class="is-empty">No match. Try a larger city nearby, or enter coordinates.</li>';
  list.hidden = false;
  city.setAttribute('aria-expanded', 'true');
  mark(matches.length ? 0 : -1);
  $('count').textContent = matches.length ? `${matches.length} cities` : 'No match';
}
function pick(i: number) {
  const p = matches[i];
  if (!p) return;
  closeList();
  if (!zoneExists(p.zone)) { $('notice').textContent = `This browser does not know the time zone ${p.zone}.`; return; }
  setPlace(p);
}
city.addEventListener('focus', () => { city.select(); void loadCities(); });
city.addEventListener('input', () => void suggest());
city.addEventListener('blur', () => { closeList(); city.value = place.name; });
city.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeList(); city.value = place.name; return; }
  if (!matches.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark((active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length); }
  if (e.key === 'Enter') { e.preventDefault(); pick(active); }
});
list.addEventListener('pointerdown', (e) => e.preventDefault()); // keep focus in the box
list.addEventListener('click', (e) => { const li = (e.target as Element).closest('li'); if (li) pick([...list.children].indexOf(li)); });

$('use').onclick = () => {
  const lat = input('lat').valueAsNumber, lon = input('lon').valueAsNumber, zone = input('zone').value.trim();
  const problem = !(Math.abs(lat) <= 90) ? 'Latitude must be between −90 and 90.' : !(Math.abs(lon) <= 180) ? 'Longitude must be between −180 and 180.' : !zoneExists(zone) ? 'Choose a time zone from the list, such as Europe/Paris.' : '';
  if (problem) { $('notice').textContent = `${problem} Nothing has changed.`; return; }
  setPlace({ name: `${Math.abs(lat).toFixed(2)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'W' : 'E'}`, lat, lon, zone });
};
const zones: string[] = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf?.('timeZone') ?? [];
$('zones').innerHTML = ['UTC', ...zones].map((z) => `<option value="${z}"></option>`).join('');

render();
new ResizeObserver(() => {
  for (const id of ['dome', 'wheel', 'day'] as const) if (Math.floor($(id).clientWidth) !== drawn.get(id)) draw(id);
}).observe($('dome').closest('.ac')!);
