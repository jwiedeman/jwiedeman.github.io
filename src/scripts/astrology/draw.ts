// The three pictures. Each is drawn at the pixel size of its container, so text keeps its set size.
import { SIGNS, degreeText, norm, type AspectHit, type Position, type SkyPoint } from './ephemeris';
import { glyph } from './glyphs';
import { placeLabels, spread } from './layout';

const RAD = Math.PI / 180;
const n1 = (x: number) => x.toFixed(1);
const CHAR = 7.4; // advance of a 12px mono character
const line = (x1: number, y1: number, x2: number, y2: number, cls: string) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" class="${cls}"/>`;
const text = (x: number, y: number, s: string, cls = '', anchor = 'middle') => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" dominant-baseline="central" class="${cls}">${s}</text>`;
const open = (w: number, h: number, label: string) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">`;

export interface WheelData { points: Position[]; node: number; asc: number; mc: number; cusps: number[]; aspects: AspectHit[] }

export function wheel(size: number, d: WheelData): string {
  const c = size / 2, R = c - 1, big = size >= 480;
  const r = big
    ? { house: R - 24, sign: R - 64, tick: R - 74, glyph: R - 94, deg: R - 134, inner: R - 164 }
    : { house: R - 15, sign: R - 37, tick: R - 43, glyph: R - 54, deg: R - 75, inner: R - 89 };
  const g = big ? 22 : 16;
  const at = (lon: number, rad: number) => {
    const a = (180 + lon - d.asc) * RAD;
    return [c + rad * Math.cos(a), c - rad * Math.sin(a)] as const;
  };
  const ray = (lon: number, r1: number, r2: number, cls: string) => { const [a, b] = at(lon, r1), [x, y] = at(lon, r2); return line(a, b, x, y, cls); };
  const circle = (rad: number, cls = 'ac-rule') => `<circle cx="${c}" cy="${c}" r="${n1(rad)}" class="${cls}"/>`;
  let s = open(size, size, `Birth chart wheel. Ascendant ${degreeText(d.asc)} ${SIGNS[Math.floor(d.asc / 30)]}, midheaven ${degreeText(d.mc)} ${SIGNS[Math.floor(d.mc / 30)]}. The tables hold the same data.`);

  s += circle(R) + circle(r.house, 'ac-edge') + circle(r.sign, 'ac-edge') + circle(r.inner);
  for (let deg = 0; deg < 360; deg += big ? 5 : 10) s += ray(deg, r.sign, r.sign - (deg % 10 ? 3 : 5), 'ac-rule');
  SIGNS.forEach((name, i) => {
    s += ray(i * 30, r.house, r.sign, 'ac-edge');
    const [x, y] = at(i * 30 + 15, (r.house + r.sign) / 2);
    s += glyph(name, x, y, big ? 24 : 16);
  });
  d.cusps.forEach((cusp, i) => {
    s += ray(cusp, R, r.house, 'ac-edge') + ray(cusp, r.sign, r.inner, 'ac-rule');
    const width = norm(d.cusps[(i + 1) % 12] - cusp), rad = (R + r.house) / 2;
    if (width * RAD * rad > 18) { const [x, y] = at(cusp + width / 2, rad); s += text(x, y, String(i + 1), 'ac-dim'); }
  });
  for (const lon of [d.asc, d.mc, d.asc + 180, d.mc + 180]) s += ray(lon, r.sign, r.inner, 'ac-axis');

  const lonOf = new Map(d.points.map((p) => [p.name, p.lon]));
  for (const a of d.aspects) {
    const [x1, y1] = at(lonOf.get(a.a)!, r.inner), [x2, y2] = at(lonOf.get(a.b)!, r.inner);
    s += line(x1, y1, x2, y2, `ac-aspect ac-aspect--${a.tone}`);
  }

  const items = [
    ...d.points.map((p) => ({ name: p.name, lon: p.lon, retro: p.retrograde, word: '' })),
    { name: 'Node', lon: d.node, retro: false, word: '' },
    { name: '', lon: d.asc, retro: false, word: 'AC' },
    { name: '', lon: d.mc, retro: false, word: 'MC' },
  ].map((p) => ({ ...p, label: big ? degreeText(p.lon) + (p.retro ? 'R' : '') : p.retro ? degreeText(p.lon, false).replace('°', 'R') : degreeText(p.lon, false) }));
  const width = (label: string) => label.length * CHAR + (big ? 8 : 3);
  // Labels are wide but short, so they need less room at the sides of the wheel than at the top. Refine twice.
  let shown = items.map((p) => p.lon);
  for (let pass = 0; pass < 3; pass++) {
    shown = spread(items.map((p) => p.lon), items.map((p, i) => {
      const a = (180 + shown[i] - d.asc) * RAD;
      const across = (width(p.label) / 2) * Math.abs(Math.sin(a)) + 8 * Math.abs(Math.cos(a));
      return Math.max(across / r.deg, (g / 2 + 2) / r.glyph) / RAD;
    }));
  }
  items.forEach((p, i) => {
    const [tx, ty] = at(p.lon, r.sign), [ux, uy] = at(p.lon, r.tick + 2), [lx, ly] = at(shown[i], r.glyph + g / 2 + 1);
    s += line(tx, ty, ux, uy, 'ac-lead') + line(ux, uy, lx, ly, 'ac-lead');
  });
  items.forEach((p, i) => {
    const [gx, gy] = at(shown[i], r.glyph), [dx, dy] = at(shown[i], r.deg), w = width(p.label);
    s += `<rect class="ac-back" x="${n1(gx - g / 2)}" y="${n1(gy - g / 2)}" width="${g}" height="${g}"/><rect class="ac-back" x="${n1(dx - w / 2)}" y="${n1(dy - 7)}" width="${n1(w)}" height="14"/>`;
    s += (p.word ? text(gx, gy, p.word, 'ac-strong') : glyph(p.name, gx, gy, g)) + text(dx, dy, p.label);
  });
  return s + '</svg>';
}

export interface DomeData { sky: SkyPoint[]; path: { alt: number; az: number }[]; selected: string; below: boolean }

export function dome(size: number, d: DomeData): string {
  const c = size / 2, R = c - 20, named = size >= 440;
  const project = (az: number, alt: number) => {
    const rad = (R * (90 - Math.abs(alt))) / 90;
    // Looking up with north at the top puts east on the left.
    return [c - rad * Math.sin(az * RAD), c - rad * Math.cos(az * RAD)] as const;
  };
  const side = d.below ? 'below' : 'above';
  const here = d.sky.filter((p) => p.alt < 0 === d.below);
  let s = open(size, size, `Sky map, ${side} the horizon. ${here.length ? here.map((p) => p.name).join(', ') : 'No bodies'} shown. The table holds the same data.`);
  for (const [alt, cls] of [[0, 'ac-edge'], [30, 'ac-rule'], [60, 'ac-rule']] as const) s += `<circle cx="${c}" cy="${c}" r="${n1((R * (90 - alt)) / 90)}" class="${cls}"/>`;
  s += line(c, c - R, c, c + R, 'ac-rule') + line(c - R, c, c + R, c, 'ac-rule');
  s += text(c, 9, 'N', 'ac-strong') + text(c, size - 8, 'S', 'ac-strong') + text(8, c, 'E', 'ac-strong') + text(size - 8, c, 'W', 'ac-strong');
  const blocked = [30, 60].map((alt) => {
    const y = c + (R * (90 - alt)) / 90;
    s += `<rect class="ac-back" x="${c - 14}" y="${n1(y - 8)}" width="28" height="16"/>` + text(c, y, `${d.below ? '−' : ''}${alt}°`, 'ac-dim');
    return { x: c - 14, y: y - 8, w: 28, h: 16 };
  });

  let pen = '';
  d.path.forEach((p, i) => {
    if (p.alt < 0 !== d.below) return;
    const [x, y] = project(p.az, p.alt);
    const joined = i > 0 && d.path[i - 1].alt < 0 === d.below;
    pen += `${joined ? 'L' : 'M'}${n1(x)} ${n1(y)}`;
  });
  s += `<path d="${pen}" class="ac-path"/>`;

  const dots = here.map((p) => { const [x, y] = project(p.az, p.alt); return { x, y, w: named ? 24 + p.name.length * CHAR : 20, h: 20 }; });
  const inside = (x: number, y: number) => Math.hypot(x - c, y - c) < R - 1;
  const boxes = placeLabels(dots, blocked, (b) => inside(b.x, b.y) && inside(b.x + b.w, b.y) && inside(b.x, b.y + b.h) && inside(b.x + b.w, b.y + b.h));
  here.forEach((p, i) => {
    const { x, y } = dots[i], b = boxes[i];
    s += line(x, y, Math.max(b.x, Math.min(b.x + b.w, x)), Math.max(b.y, Math.min(b.y + b.h, y)), 'ac-lead');
  });
  here.forEach((p, i) => {
    const { x, y } = dots[i], b = boxes[i], on = p.name === d.selected;
    s += `<g data-body="${p.name}" class="ac-body"><circle cx="${n1(x)}" cy="${n1(y)}" r="${p.name === 'Sun' || p.name === 'Moon' ? 5 : 3.5}" class="ac-dot"/>`;
    s += `<rect x="${n1(b.x)}" y="${n1(b.y)}" width="${n1(b.w)}" height="${b.h}" class="ac-back${on ? ' ac-back--on' : ''}"/>${glyph(p.name, b.x + 10, b.y + 10, 15)}`;
    if (named) s += text(b.x + 20, b.y + 10.5, p.name, '', 'start');
    s += '</g>';
  });
  if (!here.length) s += text(c, c - R / 6, 'Nothing here now', 'ac-dim');
  return s + '</svg>';
}

export interface DayData { name: string; samples: { alt: number; sun: number }[]; label: (fraction: number) => string }

export function dayGraph(w: number, d: DayData): string {
  const h = 190, L = 36, T = 20, B = h - 24, count = d.samples.length - 1;
  const alts = d.samples.map((p) => p.alt);
  const lo = Math.min(-30, Math.floor(Math.min(...alts) / 30) * 30), hi = Math.max(30, Math.ceil(Math.max(...alts) / 30) * 30);
  const X = (i: number) => L + ((w - L - 1) * i) / count, Y = (a: number) => B - ((a - lo) / (hi - lo)) * (B - T);
  let s = open(w, h, `Altitude of ${d.name} over the next 24 hours, from ${Math.round(Math.min(...alts))} to ${Math.round(Math.max(...alts))} degrees.`);
  const kind = (sun: number) => (sun > -0.833 ? 'day' : sun > -18 ? 'dusk' : 'night');
  for (let i = 0; i < count; ) {
    let j = i;
    while (j < count && kind(d.samples[j].sun) === kind(d.samples[i].sun)) j++;
    const k = kind(d.samples[i].sun);
    s += `<rect x="${n1(X(i))}" y="${T}" width="${n1(X(j) - X(i))}" height="${B - T}" class="ac-sky--${k}"/>`;
    if (k !== 'dusk' && X(j) - X(i) > 48) s += text((X(i) + X(j)) / 2, 8, k === 'day' ? 'Day' : 'Night', 'ac-dim');
    i = j;
  }
  const step = hi - lo > 90 ? 60 : 30;
  for (let a = Math.ceil(lo / step) * step; a <= hi; a += step) s += line(L, Y(a), w, Y(a), a ? 'ac-rule' : 'ac-edge') + text(L - 6, Y(a), `${a < 0 ? '−' : ''}${Math.abs(a)}°`, 'ac-dim', 'end');
  s += `<path d="${alts.map((a, i) => `${i ? 'L' : 'M'}${n1(X(i))} ${n1(Y(a))}`).join('')}" class="ac-curve"/>`;
  const ticks = w < 420 ? 3 : 6;
  for (let k = 0; k <= ticks; k++) s += text(X((count * k) / ticks), h - 9, d.label(k / ticks), 'ac-dim', k === 0 ? 'start' : k === ticks ? 'end' : 'middle');
  return s + '</svg>';
}
/** Fraction of the day at a pixel position in dayGraph. */
export const dayFraction = (x: number, w: number) => Math.max(0, Math.min(1, (x - 36) / (w - 37)));
