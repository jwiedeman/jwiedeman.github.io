// Label placement shared by the chart wheel and the sky map.

/**
 * Spread points around a circle so neighbours keep a minimum gap, moving each as little as possible.
 * `angles` are degrees, `half` is half the angular width each label needs. Returns new angles in input order.
 */
export function spread(angles: number[], half: number[]): number[] {
  const n = angles.length;
  if (n < 2) return [...angles];
  const mod = (x: number) => ((x % 360) + 360) % 360;
  const need = half.reduce((s, h) => s + 2 * h, 0);
  const k = need > 356 ? 356 / need : 1;
  const order = angles.map((a, i) => ({ i, a: mod(a), h: half[i] * k })).sort((x, y) => x.a - y.a);
  // Cut the circle at the widest empty gap, then solve on a line.
  let cut = 0, widest = -1;
  order.forEach((p, j) => {
    const gap = mod(order[(j + 1) % n].a - p.a);
    if (gap > widest) { widest = gap; cut = (j + 1) % n; }
  });
  const line = order.slice(cut).concat(order.slice(0, cut));
  const base = line[0].a;
  // Pool neighbours that collide into blocks centred on their mean displacement.
  type Block = { items: { p: (typeof line)[0]; off: number }[]; start: number; width: number };
  const blocks: Block[] = [];
  const settle = (b: Block) => { b.start = b.items.reduce((s, x) => s + mod(x.p.a - base) - x.off, 0) / b.items.length; };
  for (const p of line) {
    let b: Block = { items: [{ p, off: p.h }], start: 0, width: 2 * p.h };
    settle(b);
    while (blocks.length && blocks[blocks.length - 1].start + blocks[blocks.length - 1].width > b.start) {
      const prev = blocks.pop()!;
      b = { items: prev.items.concat(b.items.map((x) => ({ ...x, off: x.off + prev.width }))), start: 0, width: prev.width + b.width };
      settle(b);
    }
    blocks.push(b);
  }
  // If the ends now meet across the cut, squeeze everything into one even ring.
  const first = blocks[0], last = blocks[blocks.length - 1];
  const out = new Array<number>(n);
  if (blocks.length > 1 && last.start + last.width - first.start > 360) {
    let at = first.start;
    const slack = (360 - need * k) / n;
    for (const p of line) { out[p.i] = mod(base + at + p.h); at += 2 * p.h + slack; }
    return out;
  }
  for (const b of blocks) for (const x of b.items) out[x.p.i] = mod(base + b.start + x.off);
  return out;
}

export interface Box { x: number; y: number; w: number; h: number }
const hit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Put a label box near each dot without touching other labels, other dots, or `blocked` boxes. */
export function placeLabels(dots: { x: number; y: number; w: number; h: number }[], blocked: Box[], fits: (b: Box) => boolean): Box[] {
  const dotBoxes = dots.map((d) => ({ x: d.x - 6, y: d.y - 6, w: 12, h: 12 }));
  const placed: Box[] = [];
  // In a cluster, start on the side facing away from the neighbours so leader lines fan out.
  const heading = dots.map((d) => {
    const close = dots.filter((o) => o !== d && Math.hypot(o.x - d.x, o.y - d.y) < 70);
    if (!close.length) return 0;
    return Math.atan2(d.y - close.reduce((s, o) => s + o.y, 0) / close.length, d.x - close.reduce((s, o) => s + o.x, 0) / close.length);
  });
  const pad = (b: Box) => ({ x: b.x - 2, y: b.y - 1, w: b.w + 4, h: b.h + 2 });
  dots.forEach((d, i) => {
    let best: Box | null = null;
    for (let gap = 14; gap < 160 && !best; gap += 7) {
      for (let k = 0; k < 24 && !best; k++) {
        const t = heading[i] + ((k % 2 ? 1 : -1) * Math.ceil(k / 2) * 15 * Math.PI) / 180;
        const cx = d.x + Math.cos(t) * (gap + d.w / 2), cy = d.y + Math.sin(t) * (gap + d.h / 2);
        const b = { x: cx - d.w / 2, y: cy - d.h / 2, w: d.w, h: d.h };
        if (fits(b) && ![...placed, ...blocked, ...dotBoxes].some((o) => hit(pad(b), o))) best = b;
      }
    }
    placed.push(best ?? { x: d.x + 9, y: d.y - d.h / 2, w: d.w, h: d.h });
  });
  return placed;
}
